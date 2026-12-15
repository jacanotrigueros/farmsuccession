import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import { finishedEarlier } from "../scripts/watch-sources.ts";
import { evaluate, type PlannedCheck } from "../src/sources/check.ts";
import { normalizeHtml } from "../src/sources/document.ts";
import type { FetchedPage, Fetcher } from "../src/sources/fetch.ts";
import { blocksOf, nearestPassage, signalsOf } from "../src/sources/evidence.ts";
import { clearedIgnoringSpacing } from "../src/sources/second-route.ts";
import { isPressing, liveSnapshots, overduePeriods, type RecordFacts } from "../src/sources/records.ts";
import { officialCopyOf, type Renderer, secondRoute } from "../src/sources/second-route.ts";
import { type Api, bodyWith, findIssue, publish, stateIn, tickedPages } from "../src/sources/watch-issue.ts";
import {
  emptyState,
  isEarlierThisWeek,
  judgeWeek,
  needsAttention,
  paginate,
  provisionalBlocks,
  type Reading,
  readingsOf,
  reportBlocks,
} from "../src/sources/watch.ts";

const FIRST_QUOTE = "The land bank lists plots offered for rent.";
const SECOND_QUOTE = "Applications close at the end of the month.";
const PADDING = "Owners register land they are not working, and the office answers requests in order of arrival. ".repeat(3);
const check: PlannedCheck = { url: "https://example.org/page", quotes: [FIRST_QUOTE, SECOND_QUOTE], citedBy: ["2026/eu.json#one"] };

const html = (text: string): string => `<title>A page</title><p>${text} ${PADDING}</p>`;
const page = (status: number | null, text: string): FetchedPage => ({
  httpStatus: status,
  finalUrl: check.url,
  contentType: "text/html",
  document: status === 200 ? normalizeHtml(html(text)) : null,
  error: status === null ? "timeout" : null,
  elapsedMs: 1,
});

const noFetch: Fetcher = () => Promise.reject(new Error("not expected"));
const renders =
  (text: string, calls: string[] = []): Renderer =>
  (url) => {
    calls.push(url);
    return Promise.resolve(html(text));
  };

test("a rendered page can clear a failure", async () => {
  const report = evaluate(check, page(200, FIRST_QUOTE));
  const second = await secondRoute(check, report, noFetch, renders(`${FIRST_QUOTE} ${SECOND_QUOTE}`));
  assert.equal(second.status, "PASS");
});

test("a second route never condemns a page", async () => {
  const unread = evaluate(check, page(null, ""));
  const second = await secondRoute(check, unread, noFetch, renders("Something else entirely."));
  assert.equal(second.status, "UNCHECKED");
  const partly = await secondRoute(check, unread, noFetch, renders(FIRST_QUOTE));
  assert.equal(partly.status, "UNCHECKED");
  assert.deepEqual(readingsOf([check], [partly])[0]?.missing, [SECOND_QUOTE]);
});

test("a host that refused is not asked again another way", async () => {
  for (const status of [202, 403, 429, 404]) {
    const calls: string[] = [];
    // oxlint-disable-next-line no-await-in-loop -- one case at a time, so a failure names its status
    await secondRoute(check, evaluate(check, page(status, "")), noFetch, renders(FIRST_QUOTE, calls));
    assert.deepEqual(calls, [], `HTTP ${status} was rendered`);
  }
  const challenged = { ...evaluate(check, page(200, "")), notes: ["host answered with a bot challenge (example.org) instead of the page"] };
  const calls: string[] = [];
  await secondRoute(check, challenged, noFetch, renders(FIRST_QUOTE, calls));
  assert.deepEqual(calls, []);
});

test("an act on EUR-Lex is read from the Publications Office, in the language it was cited in", async () => {
  const url = "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32021R1139";
  assert.deepEqual(officialCopyOf(url), { url: "https://publications.europa.eu/resource/celex/32021R1139", language: "spa" });
  assert.equal(officialCopyOf("https://eur-lex.europa.eu/oj/direct-access.html"), null);
  const act = { ...check, url };
  const report = evaluate(act, { ...page(202, ""), finalUrl: url });
  const second = await secondRoute(act, report, () => Promise.resolve(page(200, `${FIRST_QUOTE} ${SECOND_QUOTE}`)), renders(""));
  assert.equal(second.status, "PASS");
});

const reading = (status: Reading["status"], url = check.url, missing = [SECOND_QUOTE], more: Partial<Reading> = {}): Reading => ({
  url,
  status,
  note: status === "PASS" ? "" : "1 of 2 quote(s) not found on the page",
  missing: status === "PASS" ? [] : missing,
  citedBy: check.citedBy,
  passages: {},
  news: [],
  ...more,
});
const monday = (status: Reading["status"], more: Partial<Reading> = {}) => ({
  day: "2026-12-14",
  readings: [reading(status, check.url, [SECOND_QUOTE], more)],
});
const tuesday = { today: "2026-12-15" };
const record: RecordFacts = {
  ref: "2026/eu.json#one",
  name: "An aid",
  status: "ACTIVE",
  periods: [{ state: "OPEN", closes: "2026-12-01", name: "2026" }],
};
const context = { day: "2026-12-15", confirmed: true, facts: new Map([[record.ref, record]]), overdue: [] };

test("a change is reported when it shows on two days, and only once", () => {
  assert.equal(judgeWeek(null, [reading("FAIL")], emptyState(), tuesday).unconfirmed.length, 1);
  assert.equal(judgeWeek(monday("UNCHECKED"), [reading("FAIL")], emptyState(), tuesday).unconfirmed.length, 1);
  const week = judgeWeek(monday("FAIL"), [reading("FAIL")], emptyState(), tuesday);
  assert.equal(week.changed.length, 1);
  const next = judgeWeek(monday("FAIL"), [reading("FAIL")], week.state, tuesday);
  assert.equal(next.changed.length, 0);
  assert.equal(next.known.length, 1);
  assert.equal(needsAttention(next, []), false);
  const another = judgeWeek(monday("FAIL"), [reading("FAIL", check.url, [FIRST_QUOTE])], week.state, tuesday);
  assert.equal(another.changed.length, 1, "a different quote going missing is news");
  const moved = reading("FAIL", check.url, [SECOND_QUOTE], { passages: { [SECOND_QUOTE]: "Applications close on 31 May." } });
  assert.equal(judgeWeek(monday("FAIL"), [moved], week.state, tuesday).changed.length, 1, "new figures in its place are news");
});

test("an unread page is listed to read by hand, never counted as passed, and rests for a while once ticked", () => {
  const seen = judgeWeek(monday("FAIL"), [reading("FAIL")], emptyState(), tuesday).state;
  const week = judgeWeek(monday("UNCHECKED"), [reading("UNCHECKED")], seen, tuesday);
  assert.equal(week.manual.length, 1);
  assert.equal(week.passed, 0);
  assert.deepEqual(week.state.seen, seen.seen);
  const ticked = judgeWeek(null, [reading("UNCHECKED")], week.state, { today: "2026-12-22", ticked: [check.url] });
  assert.equal(ticked.handled.length, 1);
  assert.equal(ticked.state.unread[check.url], "2026-12-15");
  assert.equal(judgeWeek(null, [reading("UNCHECKED")], ticked.state, { today: "2027-01-05" }).handled.length, 1);
  assert.equal(judgeWeek(null, [reading("UNCHECKED")], ticked.state, { today: "2027-01-26" }).manual.length, 1);
  const urgent = judgeWeek(null, [reading("UNCHECKED")], ticked.state, { today: "2026-12-29", pressing: () => true });
  assert.equal(urgent.manual.length, 1, "a period close by brings it back");
  assert.deepEqual(judgeWeek(monday("FAIL"), [reading("PASS")], seen, tuesday).state.seen, {});
});

test("new lines count when they were on the page on both days", () => {
  const news = ["Applications for 2027 close on 18 December.", "Today is 15/12/2026, have a good day."];
  const week = judgeWeek(monday("PASS", { news: [news[0] ?? ""] }), [reading("PASS", check.url, [], { news })], emptyState(), tuesday);
  assert.deepEqual(week.news[0]?.news, [news[0]]);
  assert.equal(needsAttention(week, []), true);
});

test("only an earlier day of the same week confirms", () => {
  const first = monday("FAIL");
  assert.equal(isEarlierThisWeek(first, "2026-12-14"), false);
  assert.equal(isEarlierThisWeek(first, "2026-12-15"), true);
  assert.equal(isEarlierThisWeek(first, "2026-12-22"), false);
});

test("the passage standing where a quote was is found, and an unrelated one is not offered", () => {
  const blocks = blocksOf(
    normalizeHtml("<nav>Applications close</nav><p>Apply before 12.00 noon on Friday 18 December 2026.</p><p>Our offices are in town.</p>"),
  );
  assert.equal(
    nearestPassage("Apply before 12.00 noon on Monday 1 December 2025.", blocks),
    "Apply before 12.00 noon on Friday 18 December 2026.",
  );
  assert.equal(nearestPassage("The land bank lists plots offered for rent.", blocks), null);
});

test("dated lines, amounts and documents are what is compared, not navigation", () => {
  const document = normalizeHtml(
    '<header>Season 2027 is here, read all about it</header><p>The licence fee is €94 for each vessel.</p><p>We are glad to welcome you to our website.</p><a href="/forms/2027.pdf">Form</a>',
  );
  assert.deepEqual(signalsOf(document), ["The licence fee is €94 for each vessel.", "documento: /forms/2027.pdf"]);
});

test("a period the calendar has closed is reported without reading any page", () => {
  const facts = new Map([[record.ref, record]]);
  assert.equal(overduePeriods(facts, "2026-12-15").length, 1);
  assert.equal(overduePeriods(facts, "2026-11-30").length, 0);
  assert.equal(isPressing(record, "2026-12-15"), true);
  assert.equal(isPressing({ ...record, periods: [] }, "2026-12-15"), false);
});

test("the report says what to do, with the quote, the text there now and the record", () => {
  const changed = reading("FAIL", check.url, [SECOND_QUOTE], { passages: { [SECOND_QUOTE]: "Applications close on 31 May." } });
  const text = reportBlocks(judgeWeek(monday("FAIL"), [changed], emptyState(), tuesday), context).join("\n\n");
  assert.ok(text.includes(SECOND_QUOTE) && text.includes("Applications close on 31 May."));
  assert.match(text, /OPEN until 2026-12-01/u);
  const manual = reportBlocks(judgeWeek(null, [reading("UNCHECKED")], emptyState(), tuesday), context).join("\n\n");
  assert.match(manual, /- \[ \] https:\/\/example\.org\/page/u);
  assert.ok(manual.includes("Ctrl+F"));
});

const failing = (quote: string): Parameters<typeof clearedIgnoringSpacing>[0] =>
  ({ url: "https://x.test/a.pdf", status: "FAIL", quotes: [{ quote, foundIn: null }], notes: [] }) as unknown as Parameters<
    typeof clearedIgnoringSpacing
  >[0];

test("a quote that differs only in its spaces is found, a changed figure is not", () => {
  const document = { title: null, text: "Aide au profi t de 12 000 euros", raw: "" };
  assert.equal(clearedIgnoringSpacing(failing("Aide au profit de 12 000 euros"), document).status, "PASS");
  assert.equal(clearedIgnoringSpacing(failing("Aide au profit de 15 000 euros"), document).status, "FAIL");
  assert.equal(
    clearedIgnoringSpacing(failing("Les services de l'État"), { title: null, text: "Les services de l’État", raw: "" }).status,
    "PASS",
  );
});

test("a provisional notice names only pages behind a near period", () => {
  const readings = [
    reading("FAIL", "https://x.test/1"),
    reading("PASS", "https://x.test/2"),
    reading("PASS", "https://x.test/3", [], { news: ["12 €"] }),
  ];
  const text = provisionalBlocks(readings, (item) => item.url !== "https://x.test/3", "2026-12-14").join("\n");
  assert.match(text, /x\.test\/1/u);
  assert.doesNotMatch(text, /x\.test\/2|x\.test\/3/u);
  assert.deepEqual(
    provisionalBlocks(readings, () => false, "2026-12-14"),
    [],
  );
});

const savedLine = (url: string, day: string, phase = "first"): string =>
  JSON.stringify({ phase, day, url, report: {}, reading: {}, prints: null });

test("a retry takes up the pages an earlier attempt finished, and ignores what is cut off or from another day", () => {
  const dir = mkdtempSync(join(tmpdir(), "watch-partial-"));
  const file = join(dir, "partial.jsonl");
  writeFileSync(
    file,
    `${savedLine("https://x.test/1", "2026-12-14")}\n${savedLine("https://x.test/2", "2026-12-13")}\n${savedLine("https://x.test/3", "2026-12-14", "report")}\n{"phase":"first","day":"2026-12-1`,
  );
  try {
    assert.deepEqual([...finishedEarlier(file, "first", "2026-12-14").keys()], ["https://x.test/1"]);
    assert.equal(finishedEarlier(join(dir, "none.jsonl"), "first", "2026-12-14").size, 0);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("an edition that has been retired is not watched", () => {
  const snapshots = [{ file: "2026/eu.json" }, { file: "2027/eu.json" }] as unknown as Parameters<typeof liveSnapshots>[0];
  assert.deepEqual(
    liveSnapshots(snapshots, ["2026"]).map(({ file }) => file),
    ["2027/eu.json"],
  );
  assert.equal(liveSnapshots(snapshots, []).length, 2);
});

test("a long report is cut between blocks", () => {
  const pages = paginate(["a".repeat(40), "b".repeat(40), "c".repeat(40)], 90);
  assert.deepEqual(
    pages.map((text) => text.length),
    [82, 40],
  );
});

test("the memory survives the issue body", () => {
  const state = { ...emptyState(), seen: { "https://example.org/--><b>": ["0123456789ab"] } };
  assert.deepEqual(stateIn(bodyWith(state)), state);
  assert.deepEqual(stateIn(null), emptyState());
});

function recorder(answer: unknown): { api: Api; calls: string[] } {
  const calls: string[] = [];
  return {
    calls,
    api: (method, path) => {
      calls.push(`${method} ${path.split("?")[0]}`);
      return Promise.resolve(method === "GET" ? answer : { number: 7 });
    },
  };
}

test("there is one issue: it is reused, reopened by a report, and never taken from a stranger", async () => {
  const stranger = { number: 3, body: "", user: { login: "somebody" } };
  const own = { number: 4, body: "", user: { login: "github-actions[bot]" } };
  assert.equal(await findIssue(recorder([stranger]).api), null);
  assert.equal((await findIssue(recorder([stranger, own]).api))?.number, 4);
  const comments = [
    { body: `- [x] ${check.url}\n- [ ] https://example.org/other`, user: own.user },
    { body: "- [x] https://example.org/forged", user: stranger.user },
  ];
  assert.deepEqual(await tickedPages(recorder(comments).api, own, "2026-12-01"), [check.url]);

  const quiet = recorder([]);
  await publish(quiet.api, null, emptyState(), []);
  assert.deepEqual(quiet.calls, []);
  const fresh = recorder([]);
  await publish(fresh.api, null, emptyState(), ["report"]);
  assert.deepEqual(fresh.calls, ["POST /issues", "POST /issues/7/comments", "PATCH /issues/7"]);
  const reused = recorder([]);
  await publish(reused.api, own, emptyState(), ["report"]);
  assert.deepEqual(reused.calls, ["POST /issues/4/comments", "PATCH /issues/4"]);
});
