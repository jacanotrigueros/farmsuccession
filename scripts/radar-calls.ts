/**
 * The daily radar over the grants registers a machine can read: comments the new calls on one issue. It imports nothing
 * that needs installing. Without a token it prints what it would post (`npm run radar:calls`).
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { errorMessage } from "../src/errors.ts";
import { isEntryPoint, ROOT, runMain } from "../src/paths.ts";
import { type Candidate, newCalls, radarComments } from "../src/sources/bdns.ts";
import { type Found, france, germany, greece, netherlands, slovakia } from "../src/sources/europe.ts";
import { EUROPE, SCOPE } from "../src/sources/radar-scope.ts";
import { type Api, githubApi, type Issue } from "../src/sources/watch-issue.ts";

const LABEL = "call-radar";
/** Registrations can show up late, so each run looks back over the week before the last one. */
const OVERLAP_DAYS = 7;
const KEPT = 2000;

export type Memory = { until: string; seen: string[] };

export function memoryIn(body: string | null | undefined): Memory | null {
  const match = /<!-- radar (\d{4}-\d{2}-\d{2}) ([^ ]*) -->/u.exec(body ?? "");
  return match === null ? null : { until: match[1]!, seen: match[2]!.split(",").filter(Boolean) };
}

const bodyFor = ({ until, seen }: Memory): string =>
  `Radar of new calls in the grants registers of Spain, the Netherlands, Germany, Greece, Slovakia and, with its key, France. How it works: \`docs/review-month.md\`.\n\n<!-- radar ${until} ${seen.join(",")} -->`;

const daysBefore = (day: string, days: number): string => new Date(Date.parse(day) - days * 86_400_000).toISOString().slice(0, 10);

/** Calls a record already cites, by the number in their register address. */
export function citedCalls(texts: readonly string[]): Set<string> {
  return new Set(texts.flatMap((text) => [...text.matchAll(/infosubvenciones\.es\/[^"\s]*convocatorias?\/(\d+)/gu)].map((m) => m[1]!)));
}

type Register = { name: string; find: (since: string, known: ReadonlySet<string>, send: typeof fetch) => Promise<Found> };

export const REGISTERS: readonly Register[] = [
  { name: "BDNS (Spain)", find: async (since, known, send) => ({ calls: await newCalls(SCOPE, since, known, send), warnings: [] }) },
  { name: "RVO (Netherlands)", find: (since, known, send) => netherlands(EUROPE.netherlands, since, known, send) },
  { name: "Förderdatenbank (Germany)", find: (since, known, send) => germany(EUROPE.germany, since, known, send) },
  { name: "Diavgeia (Greece)", find: (since, known, send) => greece(EUROPE.greece, since, known, send) },
  { name: "ITMS21+ (Slovakia)", find: (since, known, send) => slovakia(EUROPE.slovakia, since, known, send) },
];

/** France is read only where its key is configured; a run without one says so. */
export function registersWith(key: string | undefined, log: (line: string) => void = console.warn): readonly Register[] {
  if (!key) {
    log("France was not read: AIDES_TERRITOIRES_KEY is not set (docs/review-month.md).");
    return REGISTERS;
  }
  return [
    ...REGISTERS,
    { name: "Aides-Territoires (France)", find: (since, known, send) => france(EUROPE.france, since, known, key, send) },
  ];
}

export async function radar(
  api: Api | null,
  today: string,
  cited: ReadonlySet<string>,
  send: typeof fetch = fetch,
  registers: readonly Register[] = REGISTERS,
): Promise<string[]> {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- the shape GitHub documents for this request
  const issues = api === null ? [] : ((await api("GET", `/issues?state=all&labels=${LABEL}&per_page=30`)) as Issue[]);
  const issue = issues.find((item) => item.user?.login === "github-actions[bot]") ?? null;
  const memory = memoryIn(issue?.body);
  const since = daysBefore(memory?.until ?? daysBefore(today, 23), OVERLAP_DAYS);
  const known = new Set([...cited, ...(memory?.seen ?? [])]);
  const calls: Candidate[] = [];
  const comments: string[] = [];
  const failures: string[] = [];
  for (const { name, find } of registers) {
    try {
      // oxlint-disable-next-line no-await-in-loop -- one register at a time
      const found = await find(since, known, send);
      calls.push(...found.calls);
      comments.push(...radarComments(found.calls, since, name));
      // A first run has nothing to have missed.
      if (memory !== null) for (const warning of found.warnings) console.warn(warning);
    } catch (error) {
      failures.push(`${name}: ${errorMessage(error)}`);
    }
  }
  // The other registers' candidates are still posted; the date stays put so the unread one is looked back over.
  const failed = () => {
    if (failures.length > 0) throw new Error(`not every register was read. ${failures.join("; ")}`);
  };
  if (api === null) {
    failed();
    return comments;
  }
  const until = failures.length === 0 ? today : (memory?.until ?? daysBefore(today, 23));
  const next: Memory = { until, seen: [...calls.map((call) => call.number), ...(memory?.seen ?? [])].slice(0, KEPT) };
  if (issue === null && comments.length === 0) {
    failed();
    return comments;
  }
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- the shape GitHub documents for this request
  const create = async (): Promise<Issue> => {
    const created = await api("POST", "/issues", { title: "New call radar", body: bodyFor({ until, seen: [] }), labels: [LABEL] });
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- the shape GitHub documents for this request
    return created as Issue;
  };
  const target = issue ?? (await create());
  for (const comment of comments) {
    // oxlint-disable-next-line no-await-in-loop -- preserve order
    await api("POST", `/issues/${target.number}/comments`, { body: comment });
  }
  // The memory moves only after every candidate is posted: a run that dies half way proposes them again.
  await api("PATCH", `/issues/${target.number}`, { body: bodyFor(next), ...(comments.length > 0 ? { state: "open" } : {}) });
  failed();
  return comments;
}

if (isEntryPoint(import.meta.url)) {
  runMain(async () => {
    const data = path.join(ROOT, "data");
    const files = readdirSync(data, { recursive: true, encoding: "utf8" }).filter((name) => name.endsWith(".json"));
    const cited = citedCalls(files.map((name) => readFileSync(path.join(data, name), "utf8")));
    const { GITHUB_TOKEN: token, GITHUB_REPOSITORY: repository } = process.env;
    const api = token && repository ? githubApi(repository, token) : null;
    const registers = registersWith(process.env["AIDES_TERRITOIRES_KEY"]);
    const comments = await radar(api, new Date().toISOString().slice(0, 10), cited, fetch, registers);
    console.log(comments.join("\n\n") || "no new call in the registers");
    return 0;
  });
}
