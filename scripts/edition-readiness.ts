/**
 * How far the next edition is, and what each record of the last one needs: `npm run readiness -- <year>`.
 *
 * A new edition is a re-reading of every record (`decisions/016`), and most of the cost is deciding where
 * to spend attention. This sorts the records of the most recent earlier edition into three piles and
 * counts, per territory, how many the new edition already holds. It reads files and writes nothing; it
 * researches nothing and changes no record.
 *
 *   QUICK    no call, no figure and no news; every source page was read since the new edition began and
 *            its quotes were found; and every reader question is answered. A fast re-read is enough.
 *   FULL     anything else: a call, a figure or news that dates; a page whose quotes were not found or
 *            that no reading has reached yet; a reader question still open.
 *   BY_HAND  a source page that no route could read. A person has to open it in a browser.
 *
 * A record whose id the new edition already holds is done and sits in no pile. The readings are the
 * series in `reports/checks/` (`docs/source-watch.md` says how a watch run joins it).
 */
import { EDITIONS_DIR, loadSnapshots, type LoadedSnapshot } from "../src/editions.ts";
import { isEntryPoint, runMain } from "../src/paths.ts";
import { questionsOf } from "../src/reader-questions.ts";
import type { CheckStatus } from "../src/sources/check.ts";
import { CHECKS_DIR, readRuns, territoryOf, type LedgerRun } from "../src/sources/ledger.ts";
import { factsOf, isPressing } from "../src/sources/records.ts";
import type { Resource } from "../src/types/edition.ts";

export type Pile = "QUICK" | "FULL" | "BY_HAND";

/** One territory: how many records the last edition had, how many are done, and where the rest fall. */
export type Row = {
  territory: string;
  before: number;
  done: number;
  quick: number;
  full: number;
  byHand: number;
  /** Records still to do that have a call open, upcoming or closing within two months. */
  pressing: number;
  /** Reader questions the records already written for the new edition still leave open. */
  openQuestions: number;
};

export type Readiness = {
  from: string;
  to: string;
  rows: Row[];
  /** Runs of the series dated on or after 1 January of the new edition, and the distinct pages they read. */
  runs: number;
  pages: number;
  /** News items of the earlier edition. They do not carry over: news is what the year's pages reported. */
  newsBefore: number;
};

/** The latest status each page had in a reading taken on or after `since`. A page never read is absent. */
export function latestReadings(runs: readonly LedgerRun[], since: string): Map<string, CheckStatus> {
  const readings = new Map<string, CheckStatus>();
  for (const run of runs.toSorted((a, b) => a.checkedAt.localeCompare(b.checkedAt))) {
    if (run.checkedAt < since) continue;
    for (const result of run.results) readings.set(result.url, result.status);
  }
  return readings;
}

/** How many records of the edition say they apply each record: a reader question of the applied one. */
const appliedByOf = (snapshots: readonly LoadedSnapshot[]): Map<string, number> => {
  const counts = new Map<string, number>();
  for (const { data } of snapshots) {
    for (const resource of data.resources) {
      for (const { resourceId } of resource.implements ?? []) counts.set(resourceId, (counts.get(resourceId) ?? 0) + 1);
    }
  }
  return counts;
};

export function pileOf(resource: Resource, hasNews: boolean, readings: ReadonlyMap<string, CheckStatus>, appliedBy: number): Pile {
  const states = resource.sources.map(({ url }) => readings.get(url));
  if (states.includes("UNCHECKED")) return "BY_HAND";
  const dates = (resource.calls?.length ?? 0) > 0 || (resource.metrics?.length ?? 0) > 0 || hasNews;
  const notConfirmed = states.some((state) => state !== "PASS");
  const open = questionsOf(resource, appliedBy).open.length > 0;
  return dates || notConfirmed || open ? "FULL" : "QUICK";
}

/** The most recent edition held before `to`, which is the one the new edition is a re-reading of. */
export function earlierEdition(held: readonly string[], to: string): string | undefined {
  return held
    .filter((year) => year < to)
    .toSorted()
    .at(-1);
}

export function readiness(options: { to: string; today: string; editionsDir?: string; checksDir?: string }): Readiness {
  const { to, today, editionsDir = EDITIONS_DIR, checksDir = CHECKS_DIR } = options;
  const all = loadSnapshots({ editionsDir });
  if (all.problems.length > 0) {
    throw new Error(
      `the editions do not load, so nothing can be sorted: ${all.problems.map(({ file, message }) => `${file} ${message}`).join("; ")}`,
    );
  }
  const held = [...new Set(all.snapshots.map(({ file }) => file.slice(0, 4)))];
  const from = earlierEdition(held, to);
  if (from === undefined) throw new Error(`no edition earlier than ${to} is held, so there is nothing to re-read`);

  const before = all.snapshots.filter(({ file }) => file.startsWith(`${from}/`));
  const after = all.snapshots.filter(({ file }) => file.startsWith(`${to}/`));
  const written = new Set(after.flatMap(({ data }) => data.resources.map(({ id }) => id)));
  const since = `${to}-01-01`;
  const runs = readRuns(checksDir).filter((run) => run.checkedAt >= since);
  const readings = latestReadings(runs, since);
  const appliedBefore = appliedByOf(before);
  const appliedAfter = appliedByOf(after);
  const withNews = new Set(before.flatMap(({ data }) => data.news.flatMap((item) => item.resourceIds ?? [])));
  const facts = factsOf(before);

  const rows = new Map<string, Row>();
  const rowOf = (file: string): Row => {
    const territory = territoryOf(file) ?? file;
    const row = rows.get(territory) ?? { territory, before: 0, done: 0, quick: 0, full: 0, byHand: 0, pressing: 0, openQuestions: 0 };
    rows.set(territory, row);
    return row;
  };

  for (const { file, data } of before) {
    for (const resource of data.resources) {
      const row = rowOf(file);
      row.before += 1;
      if (written.has(resource.id)) {
        row.done += 1;
        continue;
      }
      const pile = pileOf(resource, withNews.has(resource.id), readings, appliedBefore.get(resource.id) ?? 0);
      if (pile === "QUICK") row.quick += 1;
      else if (pile === "FULL") row.full += 1;
      else row.byHand += 1;
      if (isPressing(facts.get(`${file}#${resource.id}`), today)) row.pressing += 1;
    }
  }
  for (const { file, data } of after) {
    const row = rowOf(file);
    for (const resource of data.resources) row.openQuestions += questionsOf(resource, appliedAfter.get(resource.id) ?? 0).open.length;
  }

  return {
    from,
    to,
    // Calls open or about to open first, because those are the pages that change under a reader; then by name.
    rows: [...rows.values()].toSorted((a, b) => b.pressing - a.pressing || a.territory.localeCompare(b.territory)),
    runs: runs.length,
    pages: readings.size,
    newsBefore: before.reduce((total, { data }) => total + data.news.length, 0),
  };
}

const COLUMNS: Array<[string, (row: Row) => number]> = [
  [`before`, (row) => row.before],
  [`done`, (row) => row.done],
  [`quick`, (row) => row.quick],
  [`full`, (row) => row.full],
  [`by hand`, (row) => row.byHand],
  [`pressing`, (row) => row.pressing],
  [`open q.`, (row) => row.openQuestions],
];

export function renderReadiness(result: Readiness): string {
  const total: Row = {
    territory: "all",
    before: 0,
    done: 0,
    quick: 0,
    full: 0,
    byHand: 0,
    pressing: 0,
    openQuestions: 0,
  };
  for (const row of result.rows) {
    for (const key of ["before", "done", "quick", "full", "byHand", "pressing", "openQuestions"] as const) total[key] += row[key];
  }
  const width = Math.max("territory".length, ...result.rows.map(({ territory }) => territory.length));
  const line = (name: string, cells: readonly (string | number)[]): string =>
    `${name.padEnd(width)}  ${cells.map((cell, index) => String(cell).padStart(Math.max(COLUMNS[index]![0].length, 4))).join("  ")}`;
  const lines = [
    `Edition ${result.to}, read against ${result.from}: ${total.before} records, ${total.done} done.`,
    result.runs === 0
      ? `No reading of the series is dated ${result.to} or later, so no page counts as read and no record is quick. ` +
        `Put the readings of a source watch run in reports/checks/ first (docs/source-watch.md).`
      : `${result.runs} reading(s) dated ${result.to} or later, covering ${result.pages} pages.`,
    "",
    line(
      "territory",
      COLUMNS.map(([name]) => name),
    ),
    ...result.rows.map((row) =>
      line(
        row.territory,
        COLUMNS.map(([, count]) => count(row)),
      ),
    ),
    line(
      "all",
      COLUMNS.map(([, count]) => count(total)),
    ),
    "",
    "quick    no call, figure or news; every source read and its quotes found this year; every reader question answered",
    "full     a call, figure or news; a page whose quotes were not found or not read yet; a reader question open",
    "by hand  a source no route could read: open it in a browser",
    "pressing records still to do with a call open, upcoming or closing within two months (a subset of the piles)",
    "open q.  reader questions the records already written for the new edition leave open",
    `${result.newsBefore} news items of ${result.from} do not carry over: news is what the pages of the year reported.`,
  ];
  return `${lines.join("\n")}\n`;
}

if (isEntryPoint(import.meta.url)) {
  runMain(() => {
    const [to, ...rest] = process.argv.slice(2);
    const day = rest.find((argument) => argument.startsWith("--today="))?.slice("--today=".length);
    if (
      to === undefined ||
      !/^[0-9]{4}$/u.test(to) ||
      rest.some((argument) => !argument.startsWith("--today=")) ||
      (day !== undefined && !/^\d{4}-\d{2}-\d{2}$/u.test(day))
    ) {
      console.error("usage: npm run readiness -- <year> [--today=YYYY-MM-DD]");
      return 2;
    }
    process.stdout.write(renderReadiness(readiness({ to, today: day ?? new Date().toISOString().slice(0, 10) })));
    return 0;
  });
}
