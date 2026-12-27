/**
 * What the weekly watch tells the maintainer.
 *
 * The week has two readings on two days, because one reading cannot say a page changed
 * (`decisions/025`). A change is reported when a page failed on both, and new content when it was on
 * the page both days. What neither reading could check is listed to be read by hand, and is never
 * counted as verified (`decisions/007`).
 */
import type { CheckReport, CheckStatus, PlannedCheck } from "./check.ts";
import { fingerprint } from "./evidence.ts";
import { needsFullReading, isPressing, type Overdue, type RecordFacts } from "./records.ts";

export type Reading = {
  /** No record on the page publishes a call or a figure. */
  existenceOnly?: boolean;
  url: string;
  status: CheckStatus;
  note: string;
  missing: string[];
  /** A page-level failure cannot confirm the absence of an individual quote. */
  pageFailure?: string;
  quotePrint?: string;
  observedDay?: string;
  citedBy: string[];
  /** For a missing quote, the passage of the page that looks most like it. */
  passages: Record<string, string>;
  /** Dated or priced lines that were not on the page at the last report. */
  news: string[];
};

/** A full reading of the corpus, kept from the first day of the week until the second. */
export type WeekReading = { day: string; readings: Reading[] };

export type Tick = { url: string; day: string; print: string };

export type State = {
  /** Changes already reported: page address to the fingerprints of what was wrong. */
  seen: Record<string, string[]>;
  /** Pages ticked as read by hand: when, and what was being looked for. */
  handled: Record<string, { day: string; print: string }>;
  /** Pages nothing could read: since when. */
  unread: Record<string, string>;
};

export const emptyState = (): State => ({ seen: {}, handled: {}, unread: {} });

export function readingsOf(planned: readonly PlannedCheck[], reports: readonly CheckReport[]): Reading[] {
  const checks = new Map(planned.map((check) => [check.url, check]));
  return reports.map((report) => ({
    url: report.url,
    status: report.status,
    note: report.status === "PASS" ? "" : (report.notes.at(-1) ?? ""),
    quotePrint: quotePrint(checks.get(report.url)?.quotes ?? []),
    ...(report.status === "FAIL" && report.quotes.length === 0
      ? { pageFailure: report.httpStatus === 404 || report.httpStatus === 410 ? String(report.httpStatus) : "soft-not-found" }
      : {}),
    // An unread page can still need every quote checked by hand.
    missing:
      report.status === "PASS"
        ? []
        : report.quotes.length > 0
          ? report.quotes.filter((match) => match.foundIn === null).map((match) => match.quote)
          : report.status === "UNCHECKED"
            ? (checks.get(report.url)?.quotes ?? [])
            : [],
    citedBy: report.citedBy,
    passages: {},
    news: [],
  }));
}

const daysBetween = (from: string, to: string): number => (Date.parse(to) - Date.parse(from)) / 86_400_000;

/** The first day's reading still counts for the second one only if it is from an earlier day of this week. */
export function isEarlierThisWeek(first: WeekReading, today: string): boolean {
  const age = daysBetween(first.day, today);
  const daysSinceMonday = (new Date(today).getUTCDay() + 6) % 7;
  return age >= 1 && age <= daysSinceMonday;
}

const quotePrint = (quotes: readonly string[]): string => fingerprint(JSON.stringify([...new Set(quotes)].toSorted()));

export function matchingFirst(first: WeekReading | null, planned: readonly PlannedCheck[], today: string): WeekReading | null {
  if (first === null || !isEarlierThisWeek(first, today)) return null;
  const checks = new Map(planned.map((check) => [check.url, check]));
  return {
    ...first,
    readings: first.readings.flatMap((reading) => {
      const check = checks.get(reading.url);
      return check !== undefined && reading.quotePrint === quotePrint(check.quotes) ? [{ ...reading, citedBy: check.citedBy }] : [];
    }),
  };
}

// The depth is part of the mark: a page ticked as existing comes back when a record on it gains a figure.
export const manualPrint = (reading: Reading): string =>
  fingerprint(JSON.stringify([reading.quotePrint, quotePrint(reading.missing), ...(reading.existenceOnly === true ? ["existence"] : [])]));

export const repeatedNews = (earlier: Reading | undefined, current: Reading): string[] =>
  current.news.filter(
    (line) => earlier?.news.includes(line) && (earlier.observedDay === undefined || earlier.observedDay !== current.observedDay),
  );

/** A change is the same one while the same quote is missing and the figures standing in its place are the same. */
const fingerprints = (reading: Reading): string[] =>
  (reading.missing.length > 0 ? reading.missing : [reading.note]).map((what) =>
    fingerprint(`${what}|${(reading.passages[what]?.match(/\d+/gu) ?? []).join(",")}`),
  );

/** How long a page read by hand is left alone, unless a record has a period close. */
export const HANDLED_DAYS = 28;

export type Week = {
  /** Failed on two days, and not reported before. */
  changed: Reading[];
  /** Failed on two days, and already reported. */
  known: Reading[];
  /** Failed once, so nothing can be said yet. */
  unconfirmed: Reading[];
  /** Could not be checked by any route. */
  manual: Reading[];
  /** Could not be checked, and was read by hand recently. */
  handled: Reading[];
  /** Pages carrying dated or priced lines that are new. */
  news: Reading[];
  passed: number;
  total: number;
  state: State;
};

export function judgeWeek(
  first: WeekReading | null,
  second: readonly Reading[],
  state: State,
  options: {
    today: string;
    ticked?: readonly Tick[];
    pressing?: (reading: Reading) => boolean;
    existenceOnly?: (reading: Reading) => boolean;
  },
): Week {
  const { today, ticked = [], pressing = () => false, existenceOnly = () => false } = options;
  const before = new Map((first?.readings ?? []).map((reading) => [reading.url, reading]));
  const week: Week = {
    changed: [],
    known: [],
    unconfirmed: [],
    manual: [],
    handled: [],
    news: [],
    passed: 0,
    total: second.length,
    state: emptyState(),
  };
  for (const reading of second) {
    const saved = before.get(reading.url);
    const earlier = saved?.observedDay !== undefined && saved.observedDay === reading.observedDay ? undefined : saved;
    const reported = state.seen[reading.url] ?? [];
    // New content counts when it was there on both days: a rotating banner is not.
    const news = repeatedNews(earlier, reading);
    if (news.length > 0) week.news.push({ ...reading, news });

    if (reading.status === "PASS") {
      week.passed += 1;
    } else if (reading.status === "UNCHECKED") {
      // Unread is not repaired: what was reported stays reported.
      if (reported.length > 0) week.state.seen[reading.url] = reported;
      week.state.unread[reading.url] = state.unread[reading.url] ?? today;
      const held = existenceOnly(reading) ? { ...reading, existenceOnly: true } : reading;
      const print = manualPrint(held);
      const tick = [state.handled[reading.url], ...ticked.filter((item) => item.url === reading.url)]
        .filter((item) => item?.print === print && daysBetween(item.day, today) >= 0)
        .toSorted((a, b) => (b?.day ?? "").localeCompare(a?.day ?? ""))[0];
      const still = tick !== undefined && daysBetween(tick.day, today) < HANDLED_DAYS;
      if (still) week.state.handled[reading.url] = tick;
      (still && !pressing(reading) ? week.handled : week.manual).push(held);
    } else {
      const shared =
        earlier?.status === "FAIL" && earlier.pageFailure === undefined && reading.pageFailure === undefined
          ? reading.missing.filter((quote) => earlier.missing.includes(quote))
          : [];
      const repeatedPageFailure = reading.pageFailure !== undefined && reading.pageFailure === earlier?.pageFailure;
      const stillReported = reported.filter((print) => fingerprints(reading).includes(print));
      if (shared.length > 0 || repeatedPageFailure) {
        const confirmed = { ...reading, missing: shared };
        const prints = fingerprints(confirmed);
        (prints.every((print) => reported.includes(print)) ? week.known : week.changed).push(confirmed);
        week.state.seen[reading.url] = [...new Set([...stillReported, ...prints])];
      } else if (stillReported.length > 0) {
        week.state.seen[reading.url] = stillReported;
      }
      const onlyNow = reading.missing.filter((quote) => !shared.includes(quote));
      if (!repeatedPageFailure && (shared.length === 0 || onlyNow.length > 0)) {
        week.unconfirmed.push({ ...reading, missing: onlyNow });
      }
    }
  }
  return week;
}

/** Text from a source, shown as code so that nothing in it becomes a link or a mention. */
const code = (text: string): string => `\`${text.replaceAll("`", "'").replaceAll(/\s+/gu, " ").trim()}\``;

export type ReportContext = {
  day: string;
  confirmed: boolean;
  facts: ReadonlyMap<string, RecordFacts>;
  overdue: readonly Overdue[];
  warnings?: readonly string[];
};

function recordLine(ref: string, facts: ReadonlyMap<string, RecordFacts>): string {
  const record = facts.get(ref);
  if (record === undefined) return code(ref);
  const periods = record.periods.map((period) => `${period.state}${period.closes === undefined ? "" : ` until ${period.closes}`}`);
  return `${code(ref)} (${record.status}${periods.length > 0 ? `; calls: ${periods.join(", ")}` : ""})`;
}

function changedItem(reading: Reading, context: ReportContext): string {
  return [
    `- [ ] ${reading.url}`,
    "",
    ...reading.citedBy.map((ref) => `  Record: ${recordLine(ref, context.facts)}`),
    "",
    ...reading.missing.slice(0, 8).flatMap((quote) => {
      const now = reading.passages[quote];
      return [`  - Was: ${code(quote)}`, `    Now: ${now === undefined ? "no comparable passage" : code(now)}`];
    }),
    reading.missing.length === 0 ? `  Reason: ${code(reading.note)}` : "",
  ].join("\n");
}

function manualItem(reading: Reading, context: ReportContext, since: string): string {
  return [
    `- [ ] ${reading.url} <!-- watch-tick ${context.day} ${manualPrint(reading)} -->`,
    `  <details><summary>${reading.missing.length} quote(s) to look for · unread since ${since}</summary>`,
    "",
    `  Reason: ${code(reading.note)}`,
    ...reading.missing.map((quote) => `  - ${code(quote)}`),
    "",
    ...reading.citedBy.map((ref) => `  Record: ${recordLine(ref, context.facts)}`),
    "  </details>",
  ].join("\n");
}

const newsItem = (reading: Reading, context: ReportContext): string =>
  [
    `- ${reading.url}`,
    ...reading.news.slice(0, 6).map((line) => `  - ${code(line.replace(/^documento: /u, "Document: "))}`),
    ...(reading.news.length > 6 ? [`  - … and ${reading.news.length - 6} more`] : []),
    `  - Records: ${reading.citedBy.map((ref) => recordLine(ref, context.facts)).join(", ")}`,
  ].join("\n");

/** Records with a period close come first; then by address, so the order is the same every week. */
const ordered = (readings: readonly Reading[], context: ReportContext): Reading[] => {
  const rank = (reading: Reading): number => (reading.citedBy.some((ref) => isPressing(context.facts.get(ref), context.day)) ? 0 : 1);
  return readings.toSorted((a, b) => rank(a) - rank(b) || a.url.localeCompare(b.url));
};

/** More than this and the list is a sign that the filter is wrong, not that the world changed. */
const MAX_NEWS = 60;

/** The report as blocks, so it can be cut between pages when it is longer than one comment. */
/**
 * What cannot wait for Tuesday: on the first day, a page behind a record with an open or close period
 * near that failed, could not be read, or carries new lines. Provisional: nothing here is confirmed, and
 * the full report on the second day says what held. Empty when nothing is near.
 */
export function provisionalBlocks(readings: readonly Reading[], pressing: (reading: Reading) => boolean, day: string): string[] {
  const urgent = readings.filter((reading) => pressing(reading) && (reading.status !== "PASS" || reading.news.length > 0));
  if (urgent.length === 0) return [];
  const items = urgent.slice(0, 30).map((reading) => {
    const seen =
      reading.status === "PASS"
        ? `new lines with dates or amounts (${reading.news.length})`
        : reading.status === "UNCHECKED"
          ? "no machine could read it"
          : `${reading.missing.length} quote(s) not found`;
    return `- ${reading.url}\n  Fichas: ${reading.citedBy.map((ref) => code(ref)).join(", ")}\n  Visto hoy: ${seen}.`;
  });
  return [
    `## Provisional notice, Monday ${day}`,
    "> ⚠️ One reading only: nothing here is confirmed. These pages sit behind records with an open or near period; if Tuesday finds the same, the week's report will say so.",
    ...items,
  ];
}

export function reportBlocks(week: Week, context: ReportContext): string[] {
  const blocks = [
    `## Sources, week of ${context.day}`,
    `${week.total} pages: **${week.passed} verified**, **${week.changed.length} new changes**, ${week.known.length} already reported, ${week.unconfirmed.length} unconfirmed, **${week.manual.length} to check by hand** and ${week.handled.length} recently checked. ${context.overdue.length} period(s) past due in records, ${week.news.length} page(s) with new content.`,
    ...(context.warnings ?? []).map((warning) => `> ⚠️ ${warning}`),
  ];
  if (!context.confirmed) blocks.push("> ⚠️ There is only one reading this week: no change is confirmed.");
  const section = (title: string, intro: string, items: readonly string[]): void => {
    if (items.length > 0) blocks.push(`### ${title} (${items.length})`, intro, ...items);
  };
  const full = (reading: Reading): boolean => reading.citedBy.some((ref) => needsFullReading(context.facts.get(ref)));
  // A gone page misleads whatever its record holds; a reworded one only where a call or a figure rests on it.
  const urgent = (reading: Reading): boolean => reading.pageFailure !== undefined || full(reading);
  const near = (reading: Reading): boolean => reading.citedBy.some((ref) => isPressing(context.facts.get(ref), context.day));
  const changes = (title: string, readings: readonly Reading[]): void => {
    section(
      title,
      "The same quote was missing or the same page failure was seen on two different days. To correct one, give an assistant the item and ask it to open the source and update only what the page says: quotes, status, periods, amounts and consultation date.",
      ordered(readings, context).map((reading) => changedItem(reading, context)),
    );
  };
  const leads = (title: string, readings: readonly Reading[]): void => {
    section(
      title,
      "The quotes may still be there, but lines with dates, amounts or documents have appeared. Look for a new call, extension or fee. A lead, not a confirmed change.",
      ordered(readings, context)
        .slice(0, MAX_NEWS)
        .map((reading) => newsItem(reading, context)),
    );
  };
  changes("Act now: changed or gone", week.changed.filter(urgent));
  section(
    "Act now: periods past due, by the records' own dates",
    "This needs no page to be read: look for an extension or a new call.",
    context.overdue.map((entry) => `- [ ] ${recordLine(entry.ref, context.facts)}: ${code(entry.name)} ${entry.says}.`),
  );
  leads("Act now: new content near a period", week.news.filter(near));
  changes(
    "Can wait for the review month: reworded, no call or figure",
    week.changed.filter((reading) => !urgent(reading)),
  );
  leads(
    "Can wait for the review month: new content",
    week.news.filter((reading) => !near(reading)),
  );
  const byHand = (title: string, intro: string, readings: readonly Reading[]): void => {
    section(
      title,
      intro,
      ordered(readings, context).map((reading) => manualItem(reading, context, week.state.unread[reading.url] ?? context.day)),
    );
  };
  byHand(
    "To check by hand: calls or figures",
    [
      "No machine could read these. **They do not count as verified.** Those with periods come first. For each one:",
      "",
      "1. Open the link in your browser and answer whatever it asks.",
      "2. Search each quote with Ctrl+F.",
      "3. If **you could open it and every quote is there**, tick the box: it will not come back for four weeks unless a record has a period close or the quotes to look for change. If you could not open it, leave it unticked. If something is missing or says otherwise, open a session and ask for the records to be corrected.",
      "",
      "The box is for your own follow-up: it changes no data.",
    ].join("\n"),
    week.manual.filter((reading) => full(reading)),
  );
  byHand(
    "To check by hand: existence only",
    "No machine could read these either. Their records publish no call and no figure: open the link and, if it is still the same programme, service or land bank, tick the box. **They do not count as verified** until then.",
    week.manual.filter((reading) => !full(reading)),
  );
  section(
    "Failed only once",
    "These findings still need a second reading. The pages are read again next week.",
    ordered(week.unconfirmed, context).map((reading) =>
      [
        `- ${reading.url}`,
        ...(reading.missing.length > 0 ? reading.missing.map((quote) => `  - ${code(quote)}`) : [`  - ${code(reading.note)}`]),
      ].join("\n"),
    ),
  );
  section(
    "Already reported and unchanged",
    "Still waiting to be corrected.",
    ordered(week.known, context).map((reading) => `- ${reading.url}`),
  );
  return blocks;
}

/** Whether there is anything for the maintainer to do. Nothing to do is not announced. */
export const needsAttention = (week: Week, overdue: readonly Overdue[]): boolean =>
  week.changed.length + week.manual.length + week.unconfirmed.length + week.news.length + overdue.length > 0;

/** Joins blocks into as few texts as fit under `limit`, never splitting one that fits by itself. */
export function paginate(blocks: readonly string[], limit = 60_000): string[] {
  const pages: string[] = [];
  let page = "";
  for (const block of blocks) {
    const piece = block.length > limit ? `${block.slice(0, limit - 1)}…` : block;
    if (page !== "" && page.length + piece.length + 2 > limit) {
      pages.push(page);
      page = "";
    }
    page = page === "" ? piece : `${page}\n\n${piece}`;
  }
  if (page !== "") pages.push(page);
  return pages;
}
