/**
 * `npm run watch:sources -- first|report`: the weekly watch, run by `.github/workflows/sources.yml`.
 *
 * `first` reads every cited page and keeps the result. `report`, a day later, reads again whatever did
 * not pass or carries something new, and writes the week's report. Without `GITHUB_TOKEN` it writes the
 * report to `reports/watch/report.md` and posts nothing. `docs/source-watch.md` says how to read it.
 */
import { appendFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { loadSnapshots } from "../src/editions.ts";
import { isEntryPoint, ROOT, runMain } from "../src/paths.ts";
import { chromeRenderer } from "../src/sources/browser.ts";
import { type CheckReport, type PlannedCheck, runChecks, summarize } from "../src/sources/check.ts";
import { collectSourceChecks } from "../src/sources/collect.ts";
import { looksLikeBotChallenge, normalizeHtml, type NormalizedDocument } from "../src/sources/document.ts";
import { blocksOf, fingerprint, nearestPassage, signalsOf } from "../src/sources/evidence.ts";
import { DEFAULT_USER_AGENT, fetchPage } from "../src/sources/fetch.ts";
import { recordRun } from "../src/sources/ledger.ts";
import { factsOf, isPressing, liveSnapshots, overduePeriods } from "../src/sources/records.ts";
import { renderReport, REPORTS_DIR } from "../src/sources/report.ts";
import { clearedIgnoringSpacing, type Renderer, secondRoute } from "../src/sources/second-route.ts";
import { installIntermediates } from "../src/sources/tls.ts";
import { findIssue, githubApi, publish, stateIn, tickedPages } from "../src/sources/watch-issue.ts";
import {
  isEarlierThisWeek,
  judgeWeek,
  needsAttention,
  paginate,
  provisionalBlocks,
  type Reading,
  readingsOf,
  reportBlocks,
  type WeekReading,
} from "../src/sources/watch.ts";

const WATCH_DIR = path.join(REPORTS_DIR, "watch");
const FIRST = path.join(WATCH_DIR, "first.json");
/** For each page, the fingerprints of the dated or priced lines it has carried. */
const BASELINE = path.join(WATCH_DIR, "baseline.json");
/** Pages already read in this run, for a retry after a crash. */
const PARTIAL = path.join(WATCH_DIR, "partial.jsonl");

type Baseline = Record<string, string[]>;

const readJson = (file: string): unknown => (existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : null);

/** Gazettes are large and slow, so the watch waits longer than a check somebody is waiting for. */
const fetcher = (url: string, language?: string) =>
  fetchPage(url, {
    maxBytes: 80 * 1024 * 1024,
    timeoutMs: 90_000,
    ...(language === undefined ? {} : { acceptLanguage: language, userAgent: DEFAULT_USER_AGENT }),
  });

/** A document worth comparing: one that was read, and is not a shell or a holding page. */
const usable = (url: string, document: NormalizedDocument | null): document is NormalizedDocument =>
  document !== null && document.text.length >= 200 && !looksLikeBotChallenge(url, document);

/**
 * Reads the pages and hands each one over as soon as its reading is final, so that a run that dies
 * halfway has lost only the pages it had not finished.
 */
async function read(
  planned: readonly PlannedCheck[],
  render: Renderer,
  done: (report: CheckReport, document: NormalizedDocument | undefined) => void,
): Promise<void> {
  const documents = new Map<string, NormalizedDocument>();
  const finish = (report: CheckReport): void => {
    done(report, documents.get(report.url));
    documents.delete(report.url);
  };
  const plain = await runChecks(
    planned,
    async (url) => {
      const page = await fetcher(url);
      // A holding page is served from where the request was redirected to, so that is what is judged.
      if (page.httpStatus === 200 && usable(page.finalUrl, page.document)) documents.set(url, page.document);
      return page;
    },
    {
      onReport: (report) => {
        console.log(renderReport(report));
        if (report.status === "PASS") finish(report);
      },
    },
  );
  for (const [index, report] of plain.entries()) {
    const check = planned[index];
    if (check === undefined || report.status === "PASS") continue;
    const spaced = documents.get(report.url);
    const unspaced = spaced === undefined ? report : clearedIgnoringSpacing(report, spaced);
    if (unspaced.status === "PASS") {
      console.log(`spacing only: ${renderReport(unspaced)}`);
      finish(unspaced);
      continue;
    }
    // One at a time: a second route is slower and politer than it needs to be.
    // oxlint-disable-next-line no-await-in-loop
    const second = await secondRoute(check, unspaced, fetcher, async (url) => {
      const html = await render(url);
      if (html !== null) {
        const document = normalizeHtml(html);
        if (usable(url, document)) documents.set(url, document);
      }
      return html;
    });
    if (second !== report) console.log(`second route: ${renderReport(second)}`);
    finish(second);
  }
}

/** A page whose reading is final, kept on disk until the run ends so that a retry does not read it again. */
type Finished = { phase: string; day: string; url: string; report: CheckReport; reading: Reading; prints: string[] | null };

export function finishedEarlier(file: string, phase: string, day: string): Map<string, Finished> {
  const found = new Map<string, Finished>();
  if (!existsSync(file)) return found;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    if (line.trim() === "") continue;
    try {
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- a line this script wrote itself
      const entry = JSON.parse(line) as Finished;
      if (entry.phase === phase && entry.day === day) found.set(entry.url, entry);
    } catch {
      // A line cut off by the crash: that page is read again.
    }
  }
  return found;
}

/** Adds what a page says now to its reading: the passage behind each missing quote, and what is new. */
function described(reading: Reading, document: NormalizedDocument | undefined, baseline: Baseline | null): Reading {
  if (document === undefined) return reading;
  const blocks = blocksOf(document);
  const passages = Object.fromEntries(
    reading.missing.flatMap((quote) => {
      const passage = nearestPassage(quote, blocks);
      return passage === null ? [] : [[quote, passage]];
    }),
  );
  const before = baseline?.[reading.url];
  const news = before === undefined ? [] : signalsOf(document).filter((line) => !before.includes(fingerprint(line)));
  return { ...reading, passages, news: news.slice(0, 20) };
}

export async function watch(phase: "first" | "report"): Promise<void> {
  for (const intermediate of installIntermediates()) console.log(`trusting intermediate "${intermediate.subject}"`);
  const { snapshots, problems } = loadSnapshots({});
  // A file that does not load would drop its pages from the watch without saying so.
  if (problems.length > 0) throw new Error(problems.map(({ file, message }) => `${file}: ${message}`).join("\n"));
  const archived = readJson(path.join(ROOT, "frontend", "archives.json"));
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- the file the site's archive build reads
  const retired = ((archived as { archives: { edition: string }[] } | null)?.archives ?? []).map(({ edition }) => edition);
  const live = liveSnapshots(snapshots, retired);
  const planned = collectSourceChecks(live);
  const facts = factsOf(live);
  const today = new Date().toISOString().slice(0, 10);

  let rendered = 0;
  let broken = 0;
  const program = process.env.CHROME_PATH;
  const chrome =
    program === undefined
      ? null
      : chromeRenderer(program, (url, message) => {
          broken += 1;
          console.log(`could not render ${url}: ${message}`);
        });
  const render: Renderer = async (url) => {
    if (chrome === null) return null;
    rendered += 1;
    return chrome(url);
  };

  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- a file this script wrote itself
  const saved = readJson(FIRST) as WeekReading | null;
  const first = phase === "report" && saved !== null && isEarlierThisWeek(saved, today) ? saved : null;
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- a file this script wrote itself
  const baseline = readJson(BASELINE) as Baseline | null;
  // With an earlier reading, only what did not pass or had something new is asked for again.
  const settled = new Set(
    first?.readings.filter((reading) => reading.status === "PASS" && reading.news.length === 0).map((reading) => reading.url),
  );
  const toRead = planned.filter((check) => !settled.has(check.url));
  mkdirSync(WATCH_DIR, { recursive: true });
  const finished = finishedEarlier(PARTIAL, phase, today);
  const remaining = toRead.filter((check) => !finished.has(check.url));
  console.log(
    `${phase}: reading ${remaining.length} of ${planned.length} cited page(s)${finished.size > 0 ? `, ${finished.size} already read by an earlier attempt` : ""}`,
  );
  const byUrl = new Map(toRead.map((check) => [check.url, check]));
  await read(remaining, render, (report, document) => {
    const check = byUrl.get(report.url);
    if (check === undefined) return;
    const [plainReading] = readingsOf([check], [report]);
    if (plainReading === undefined) return;
    const entry: Finished = {
      phase,
      day: today,
      url: report.url,
      report,
      reading: described(plainReading, document, baseline),
      prints: document === undefined ? null : signalsOf(document).map(fingerprint),
    };
    finished.set(report.url, entry);
    appendFileSync(PARTIAL, `${JSON.stringify(entry)}\n`);
  });
  const entries = toRead.flatMap((check) => finished.get(check.url) ?? []);
  const reports = entries.map((entry) => entry.report);
  recordRun({ edition: "", scope: "watch", totals: summarize(reports), reports });
  const readings = entries.map((entry) => entry.reading);

  // A page seen for the first time has nothing to be compared with: what it carries becomes its reference.
  const nextBaseline: Baseline = { ...baseline };
  for (const { url, prints } of entries) {
    if (prints !== null && (phase === "report" || baseline?.[url] === undefined)) {
      nextBaseline[url] = [...new Set([...prints, ...(baseline?.[url] ?? [])])].slice(0, 600);
    }
  }
  writeFileSync(BASELINE, `${JSON.stringify(nextBaseline)}\n`);
  // Everything is in its final place: what an attempt kept for a retry is no longer needed.
  rmSync(PARTIAL, { force: true });

  if (phase === "first") {
    writeFileSync(FIRST, `${JSON.stringify({ day: today, readings } satisfies WeekReading)}\n`);
    const early = provisionalBlocks(readings, (reading) => reading.citedBy.some((ref) => isPressing(facts.get(ref), today)), today);
    const { GITHUB_TOKEN: firstToken, GITHUB_REPOSITORY: firstRepository, GITHUB_REPOSITORY_OWNER: firstOwner } = process.env;
    if (early.length > 0) writeFileSync(path.join(WATCH_DIR, "provisional.md"), `${early.join("\n\n")}\n`);
    if (early.length > 0 && firstToken && firstRepository) {
      const firstApi = githubApi(firstRepository, firstToken);
      const firstIssue = await findIssue(firstApi);
      // The state is handed back as it was: a provisional notice remembers nothing.
      await publish(firstApi, firstIssue, stateIn(firstIssue?.body ?? null), [
        [...(firstOwner ? [`@${firstOwner}`] : []), ...early].join("\n\n"),
      ]);
    }
    return;
  }

  const current = new Set(planned.map((check) => check.url));
  const kept = (first?.readings ?? []).filter((reading) => settled.has(reading.url) && current.has(reading.url));
  const { GITHUB_TOKEN: token, GITHUB_REPOSITORY: repository, GITHUB_REPOSITORY_OWNER: owner } = process.env;
  const api = token && repository ? githubApi(repository, token) : null;
  const issue = api === null ? null : await findIssue(api);
  const since = new Date(Date.now() - 10 * 86_400_000).toISOString();
  const ticked = api === null || issue === null ? [] : await tickedPages(api, issue, since);
  const week = judgeWeek(first, [...kept, ...readings], stateIn(issue?.body ?? null), {
    today,
    ticked,
    pressing: (reading) => reading.citedBy.some((ref) => isPressing(facts.get(ref), today)),
  });
  const overdue = overduePeriods(facts, today);
  const warnings = [
    ...(rendered > 0 && broken === rendered ? [`The browser did not start (${broken} attempts): more pages will go unread today.`] : []),
    ...(baseline === null ? ["There was no earlier reading to compare with: new content is not looked for this week."] : []),
  ];
  const blocks = reportBlocks(week, { day: today, confirmed: first !== null, facts, overdue, warnings });
  writeFileSync(path.join(WATCH_DIR, "report.md"), `${blocks.join("\n\n")}\n`);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${blocks.slice(0, 2).join("\n\n")}\n`);
  if (api !== null) {
    const mention = owner ? [`@${owner}`] : [];
    await publish(api, issue, week.state, needsAttention(week, overdue) ? paginate([...mention, ...blocks]) : []);
  }
  console.log(blocks.slice(0, 2).join("\n"));
}

if (isEntryPoint(import.meta.url)) {
  runMain(async () => {
    const phase = process.argv[2];
    if (phase !== "first" && phase !== "report") throw new Error("say which reading of the week this is: first or report");
    await watch(phase);
    return 0;
  });
}
