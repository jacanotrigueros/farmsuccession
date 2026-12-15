/**
 * The one issue the weekly watch writes to: each report is a comment on it, and its body keeps what
 * the watch has to remember. Only this repository's own issues API is asked, with the run's own token.
 */
import { emptyState, type State } from "./watch.ts";

export const LABEL = "source-watch";
export const TITLE = "Weekly source watch";
/** Who the run's token writes as. An issue opened by anybody else is not the watch's memory. */
const BOT = "github-actions[bot]";

export type Issue = { number: number; body: string | null; user: { login: string } | null };
type Comment = { body: string | null; user: { login: string } | null };

/** One request to `https://api.github.com/repos/<repository>`, answering parsed JSON. */
export type Api = (method: "GET" | "POST" | "PATCH", path: string, body?: object) => Promise<unknown>;

export function githubApi(repository: string, token: string, send: typeof fetch = fetch): Api {
  return async (method, path, body) => {
    const response = await send(`https://api.github.com/repos/${repository}${path}`, {
      method,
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

const STATE = /<!-- source-watch-state (\{.*\}) -->/u;

export const bodyWith = (state: State): string =>
  [
    "Informe semanal de las fuentes citadas. Cada informe es un comentario de este issue.",
    "Cómo funciona: `docs/source-watch.md`.",
    "",
    `<!-- source-watch-state ${JSON.stringify(state).replaceAll("<", "\\u003c").replaceAll(">", "\\u003e")} -->`,
  ].join("\n");

export function stateIn(body: string | null): State {
  const found = STATE.exec(body ?? "")?.[1];
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- written by bodyWith, on an issue only the run can label
  return { ...emptyState(), ...(found === undefined ? {} : (JSON.parse(found) as Partial<State>)) };
}

export async function findIssue(api: Api): Promise<Issue | null> {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- the shape GitHub documents for this request
  const issues = (await api("GET", `/issues?state=all&labels=${LABEL}&sort=created&direction=desc&per_page=30`)) as Issue[];
  return issues.find((issue) => issue.user?.login === BOT) ?? null;
}

/** The pages ticked in the reports of the last days. A tick in anybody else's comment counts for nothing. */
export async function tickedPages(api: Api, issue: Issue, since: string): Promise<string[]> {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- the shape GitHub documents for this request
  const comments = (await api("GET", `/issues/${issue.number}/comments?since=${since}&per_page=100`)) as Comment[];
  return comments
    .filter((comment) => comment.user?.login === BOT)
    .flatMap((comment) => [...(comment.body ?? "").matchAll(/^- \[[xX]\] (https:\/\/\S+)/gmu)].map((match) => match[1] ?? ""));
}

/** Keeps the memory, and posts `comments` when there are any, reopening the issue for them. */
export async function publish(api: Api, issue: Issue | null, state: State, comments: readonly string[]): Promise<void> {
  if (issue === null && comments.length === 0) return;
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- the shape GitHub documents for this request
  const target = issue ?? ((await api("POST", "/issues", { title: TITLE, body: bodyWith(state), labels: [LABEL] })) as Issue);
  for (const comment of comments) {
    // In order, so that the parts of a long report read from top to bottom.
    // oxlint-disable-next-line no-await-in-loop
    await api("POST", `/issues/${target.number}/comments`, { body: comment });
  }
  // Last: a report that could not be posted must be reported again.
  await api("PATCH", `/issues/${target.number}`, { body: bodyWith(state), ...(comments.length > 0 ? { state: "open" } : {}) });
}
