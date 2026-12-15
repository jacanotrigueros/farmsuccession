/**
 * The one issue the weekly watch writes to: each report is a comment on it, and its body keeps what
 * the watch has to remember. Only this repository's own issues API is asked, with the run's own token.
 */
import { gzipSync, gunzipSync } from "node:zlib";

import { emptyState, type State, type Tick } from "./watch.ts";

export const LABEL = "source-watch";
export const TITLE = "Weekly source watch";
/** Who the run's token writes as. An issue opened by anybody else is not the watch's memory. */
const BOT = "github-actions[bot]";

export type Issue = { number: number; body: string | null; user: { login: string } | null };
type Comment = { id: number; body: string | null; user: { login: string } | null };

/** One request to `https://api.github.com/repos/<repository>`, answering parsed JSON. */
export type Api = (method: "GET" | "POST" | "PATCH", path: string, body?: object) => Promise<unknown>;

async function githubJson<T>(response: Promise<unknown>): Promise<T> {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- callers specify the GitHub response type for the endpoint
  return (await response) as T;
}

export function githubApi(repository: string, token: string, send: typeof fetch = fetch): Api {
  return async (method, path, body) => {
    const response = await send(`https://api.github.com/repos/${repository}${path}`, {
      method,
      signal: AbortSignal.timeout(30_000),
      headers: {
        accept: "application/vnd.github+json",
        authorization: `Bearer ${token}`,
        "content-type": "application/json",
        "x-github-api-version": "2022-11-28",
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    if (!response.ok) throw new Error(`GitHub answered ${response.status} to ${method} ${path}: ${await response.text()}`);
    return response.json();
  };
}

const LEGACY_STATE = /<!-- source-watch-state (\{.*\}) -->/u;
const PACKED_STATE = /<!-- source-watch-packed ([A-Za-z0-9+/=]+) -->/u;
const STATE_REFS = /<!-- source-watch-refs ([0-9,]+) -->/u;
const STATE_PART = /^<!-- source-watch-state-part ([A-Za-z0-9+/=]+) -->$/u;
const LAST_RUN = /<!-- source-watch-complete (\d+) -->/u;
const BODY_LIMIT = 60_000;
const PART_SIZE = 59_000;
const PREFIX = "Weekly report on the cited sources. Each report is a comment on this issue.\nHow it works: `docs/source-watch.md`.\n\n";

const pack = (state: State): string => gzipSync(JSON.stringify(state)).toString("base64");

function issueBody(marker: string, run?: string): string {
  const body = `${PREFIX}${marker}${run === undefined ? "" : `\n<!-- source-watch-complete ${run} -->`}`;
  if (body.length > BODY_LIMIT) throw new Error("Source watch state exceeds the issue body budget");
  return body;
}

const packedMarker = (packed: string): string => `<!-- source-watch-packed ${packed} -->`;

export function didPublish(issue: Issue | null, run: string | undefined): boolean {
  return run !== undefined && LAST_RUN.exec(issue?.body ?? "")?.[1] === run;
}

export async function stateIn(api: Api, issue: Issue | null): Promise<State> {
  const body = issue?.body ?? "";
  let packed = PACKED_STATE.exec(body)?.[1];
  const refs = STATE_REFS.exec(body)?.[1];
  if (issue !== null && refs !== undefined) {
    const parts: string[] = [];
    for (const id of refs.split(",")) {
      // oxlint-disable-next-line no-await-in-loop -- read bounded, ordered state parts from this issue
      const comment = await githubJson<Comment & { issue_url: string }>(api("GET", `/issues/comments/${id}`));
      const part = STATE_PART.exec(comment.body ?? "")?.[1];
      if (comment.user?.login !== BOT || part === undefined || !comment.issue_url.endsWith(`/issues/${issue.number}`)) {
        throw new Error(`Invalid source watch state comment ${id}`);
      }
      parts.push(part);
    }
    packed = parts.join("");
  }
  const json = packed === undefined ? LEGACY_STATE.exec(body)?.[1] : gunzipSync(Buffer.from(packed, "base64")).toString("utf8");
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- state was written by the watch
  return { ...emptyState(), ...(json === undefined ? {} : (JSON.parse(json) as Partial<State>)) };
}

export async function findIssue(api: Api): Promise<Issue | null> {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- the shape GitHub documents for this request
  const issues = (await api("GET", `/issues?state=all&labels=${LABEL}&sort=created&direction=desc&per_page=30`)) as Issue[];
  return issues.find((issue) => issue.user?.login === BOT) ?? null;
}

/** Recent comments, with edited checkboxes included and older pages of results followed. */
async function botComments(api: Api, issue: Issue, since: string): Promise<Comment[]> {
  const comments: Comment[] = [];
  for (let page = 1; ; page += 1) {
    // oxlint-disable-next-line no-await-in-loop -- GitHub comment pages are read in order
    const batch = await githubJson<Comment[]>(
      api("GET", `/issues/${issue.number}/comments?since=${encodeURIComponent(since)}&per_page=100&page=${page}`),
    );
    comments.push(...batch.filter((comment) => comment.user?.login === BOT));
    if (batch.length < 100) return comments;
  }
}

export async function tickedPages(api: Api, issue: Issue, since: string, run?: string): Promise<Tick[]> {
  const comments = await botComments(api, issue, since);
  return comments
    .filter((comment) => run === undefined || !comment.body?.startsWith(`<!-- source-watch-run ${run} `))
    .flatMap((comment) =>
      [...(comment.body ?? "").matchAll(/^- \[[xX]\] (https:\/\/\S+) <!-- watch-tick (\d{4}-\d{2}-\d{2}) ([a-f0-9]{12}) -->$/gmu)].flatMap(
        ([, url, day, print]) => (url && day && print ? [{ url, day, print }] : []),
      ),
    );
}

/** Post each report part once, then commit the state by replacing the issue body. */
export async function publish(
  api: Api,
  issue: Issue | null,
  state: State,
  comments: readonly string[],
  run?: { id: string; since: string },
): Promise<void> {
  if (issue === null && comments.length === 0) return;
  if (didPublish(issue, run?.id)) return;
  const lastRun = run?.id ?? LAST_RUN.exec(issue?.body ?? "")?.[1];
  const packed = pack(state);
  const inline = packed.length <= PART_SIZE;
  const partsCount = Math.ceil(packed.length / PART_SIZE);
  if (!inline) issueBody(`<!-- source-watch-refs ${"0".repeat(17 * partsCount)} -->`, lastRun);
  const target =
    issue ??
    (await githubJson<Issue>(api("POST", "/issues", { title: TITLE, body: issueBody(packedMarker(pack(emptyState()))), labels: [LABEL] })));
  const prior = issue !== null && run !== undefined ? await botComments(api, target, run.since) : [];
  for (const [index, comment] of comments.entries()) {
    const marker = run === undefined ? "" : `<!-- source-watch-run ${run.id} ${index + 1} -->\n\n`;
    if (marker && prior.some((item) => item.body?.startsWith(marker))) continue;
    // oxlint-disable-next-line no-await-in-loop -- preserve report order
    await api("POST", `/issues/${target.number}/comments`, { body: `${marker}${comment}` });
  }
  const refs: number[] = [];
  if (!inline) {
    for (let start = 0; start < packed.length; start += PART_SIZE) {
      const part = packed.slice(start, start + PART_SIZE);
      const body = `<!-- source-watch-state-part ${part} -->`;
      const old = prior.find((item) => item.body === body);
      // oxlint-disable-next-line no-await-in-loop -- collect GitHub comment IDs in state order
      const saved = old ?? (await githubJson<Comment>(api("POST", `/issues/${target.number}/comments`, { body })));
      refs.push(saved.id);
    }
  }
  const marker = inline ? packedMarker(packed) : `<!-- source-watch-refs ${refs.join(",")} -->`;
  await api("PATCH", `/issues/${target.number}`, { body: issueBody(marker, lastRun), ...(comments.length > 0 ? { state: "open" } : {}) });
}
