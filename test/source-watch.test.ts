import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import { baselineAfter, finishedEarlier } from "../scripts/watch-sources.ts";
import { evaluate, type PlannedCheck } from "../src/sources/check.ts";
import { normalizeHtml } from "../src/sources/document.ts";
import type { FetchedPage, Fetcher } from "../src/sources/fetch.ts";
import { blocksOf, fingerprint, nearestPassage, signalsOf } from "../src/sources/evidence.ts";
import { clearedIgnoringSpacing } from "../src/sources/second-route.ts";
import { isPressing, overduePeriods, type RecordFacts } from "../src/sources/records.ts";
import { officialCopyOf, type Renderer, secondRoute } from "../src/sources/second-route.ts";
import { type Api, findIssue, publish, stateIn, tickedPages } from "../src/sources/watch-issue.ts";
import {
  emptyState,
  isEarlierThisWeek,
  manualPrint,
  matchingFirst,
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
const check: PlannedCheck = { url: "https://example.org/page", quotes: [FIRST_QUOTE, SECOND_QUOTE], citedBy: ["eu.json#one"] };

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
  ref: "eu.json#one",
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
  const newFailure = reading("FAIL", check.url, [FIRST_QUOTE]);
  const another = judgeWeek({ ...monday("FAIL"), readings: [newFailure] }, [newFailure], week.state, tuesday);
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
  const ticked = judgeWeek(null, [reading("UNCHECKED")], week.state, {
    today: "2026-12-22",
    ticked: [{ url: check.url, day: "2026-12-22", print: manualPrint(reading("UNCHECKED")) }],
  });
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

test("a long report is cut between blocks", () => {
  const pages = paginate(["a".repeat(40), "b".repeat(40), "c".repeat(40)], 90);
  assert.deepEqual(
    pages.map((text) => text.length),
    [82, 40],
  );
});

test("the watch can still read legacy issue state", async () => {
  const state = { ...emptyState(), seen: { "https://example.org/page": ["0123456789ab"] } };
  const api = recorder([]).api;
  assert.deepEqual(await stateIn(api, { number: 4, body: `<!-- source-watch-state ${JSON.stringify(state)} -->`, user: null }), state);
  assert.deepEqual(await stateIn(api, null), emptyState());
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
    { body: `- [x] ${check.url} <!-- watch-tick 2026-12-15 0123456789ab -->\n- [ ] https://example.org/other`, user: own.user },
    { body: "- [x] https://example.org/forged <!-- watch-tick 2026-12-15 0123456789ab -->", user: stranger.user },
  ];
  assert.deepEqual(await tickedPages(recorder(comments).api, own, "2026-12-01"), [
    { url: check.url, day: "2026-12-15", print: "0123456789ab" },
  ]);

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

test("only each shared missing quote is confirmed and a 404 never confirms quote absence", () => {
  const mixed = judgeWeek(monday("FAIL"), [reading("FAIL", check.url, [FIRST_QUOTE, SECOND_QUOTE])], emptyState(), tuesday);
  assert.deepEqual(mixed.changed[0]?.missing, [SECOND_QUOTE]);
  assert.deepEqual(mixed.unconfirmed[0]?.missing, [FIRST_QUOTE]);
  assert.equal(mixed.total, 1);
  const disjoint = judgeWeek(monday("FAIL"), [reading("FAIL", check.url, [FIRST_QUOTE])], emptyState(), tuesday);
  assert.equal(disjoint.changed.length, 0);

  const readings = readingsOf([check], [evaluate(check, page(404, ""))]);
  const unavailable = { ...monday("FAIL"), readings };
  assert.equal(judgeWeek(unavailable, [reading("FAIL")], emptyState(), tuesday).changed.length, 0);
  const again = judgeWeek(unavailable, readings, emptyState(), tuesday);
  assert.equal(again.changed[0]?.pageFailure, "404");
  assert.deepEqual(again.changed[0]?.missing, []);
});

test("a rendered soft 404 supplies no quote matches", async () => {
  const unread = evaluate(check, page(null, ""));
  const result = await secondRoute(check, unread, noFetch, () => Promise.resolve("<title>Page not found</title>"));
  assert.deepEqual(result, unread);
});

test("access failures and a readable 202 holding page are unchecked", () => {
  for (const status of [401, 405, 451]) assert.equal(evaluate(check, page(status, "")).status, "UNCHECKED");
  for (const body of [PADDING, `${FIRST_QUOTE} ${SECOND_QUOTE}`]) {
    const holding = { ...page(202, ""), document: normalizeHtml(html(body)) };
    assert.equal(evaluate(check, holding).status, "UNCHECKED");
  }
});

test("a saved pass applies only to the same week's current quote set", () => {
  const source = evaluate(check, page(200, `${FIRST_QUOTE} ${SECOND_QUOTE}`));
  const first = { day: "2026-12-14", readings: readingsOf([check], [source]) };
  const revised = { ...check, quotes: [...check.quotes, "The new quotation."] };
  assert.deepEqual(matchingFirst(first, [revised], tuesday.today)?.readings, []);
  const moved = { ...check, quotes: check.quotes.toReversed(), citedBy: ["moved"] };
  assert.deepEqual(matchingFirst(first, [moved], tuesday.today)?.readings[0]?.citedBy, ["moved"]);
  assert.equal(matchingFirst({ ...first, day: "2026-12-11" }, [check], tuesday.today), null);
});

test("a Tuesday-only lead stays eligible to be confirmed in a later week", () => {
  const news = "Applications for 2027 close on 18 December.";
  const prior = { [check.url]: [fingerprint("A previous line")] };
  const candidate = reading("PASS", check.url, [], { news: [news] });
  const entry = {
    phase: "report",
    day: tuesday.today,
    url: check.url,
    report: evaluate(check, page(200, `${FIRST_QUOTE} ${SECOND_QUOTE}`)),
    reading: candidate,
    prints: [fingerprint(news)],
  };
  assert.deepEqual(judgeWeek(null, [candidate], emptyState(), tuesday).news, []);
  assert.deepEqual(baselineAfter(prior, [entry], monday("PASS")), prior);
  const both = monday("PASS", { news: [news] });
  assert.equal(judgeWeek(both, [candidate], emptyState(), tuesday).news.length, 1);
  assert.ok(baselineAfter(prior, [entry], both)[check.url]?.includes(fingerprint(news)));
});

test("a checkbox keeps its evidence and report date", () => {
  const initial = reading("UNCHECKED");
  const tick = { url: check.url, day: "2026-12-14", print: manualPrint(initial) };
  const acknowledged = judgeWeek(null, [initial], emptyState(), { ...tuesday, ticked: [tick] });
  assert.equal(acknowledged.state.handled[check.url]?.day, tick.day);
  const changed = reading("UNCHECKED", check.url, [FIRST_QUOTE]);
  const later = { today: "2026-12-22", ticked: [tick] };
  assert.equal(judgeWeek(null, [changed], acknowledged.state, later).manual.length, 1);
  assert.equal(judgeWeek(null, [initial], acknowledged.state, later).state.handled[check.url]?.day, tick.day);
});

test("oversized issue state round-trips through bounded comments and a small issue body", async () => {
  const bot = { login: "github-actions[bot]" };
  const issue = { number: 7, body: "", user: bot };
  const saved = new Map<number, object>();
  const api: Api = (method, path, body) => {
    const payload = body as { body: string } | undefined;
    if (payload) assert.ok(payload.body.length <= 60_000, "GitHub must accept the request body");
    if (method === "PATCH" && payload) issue.body = payload.body;
    if (method === "POST") {
      const id = saved.size + 1;
      saved.set(id, { id, body: payload?.body, user: bot, issue_url: "https://api.github.com/repos/example/example/issues/7" });
      return Promise.resolve({ id });
    }
    const id = Number(path.split("/").at(-1));
    return Promise.resolve(method === "GET" ? saved.get(id) : issue);
  };
  const seen = Object.fromEntries(
    Array.from({ length: 10_000 }, (_, i) => [`https://example.org/${fingerprint(String(i))}`, [fingerprint(`quote ${i}`)]]),
  );
  const state = { ...emptyState(), seen };
  await publish(api, issue, state, ["report"]);
  assert.match(issue.body, /source-watch-refs/u);
  assert.ok(saved.size > 2);
  assert.deepEqual(await stateIn(api, issue), state);
});

test("publication retries skip posted parts and commit the memory only after the last part", async () => {
  const bot = { login: "github-actions[bot]" };
  const issue = { number: 7, body: "", user: bot };
  const saved: { body: string; user: typeof bot }[] = [];
  let interrupted = false;
  const api: Api = (method, _, body) => {
    const payload = body as { body: string } | undefined;
    if (method === "GET") return Promise.resolve(saved);
    assert.ok(payload);
    if (method === "PATCH") {
      issue.body = payload.body;
    } else {
      if (saved.length === 1 && !interrupted) {
        interrupted = true;
        return Promise.reject(new Error("GitHub timed out"));
      }
      saved.push({ body: payload.body, user: bot });
    }
    return Promise.resolve(issue);
  };
  const run = { id: "123", since: "2026-12-15T00:00:00Z" };
  const state = { ...emptyState(), unread: { [check.url]: "2026-12-15" } };
  await assert.rejects(publish(api, issue, state, ["one", "two"], run), /timed out/u);
  assert.deepEqual(await stateIn(api, issue), emptyState());
  await publish(api, issue, state, ["one", "two"], run);
  await publish(api, issue, state, ["one", "two"], run);
  assert.deepEqual(
    saved.map(({ body }) => body.split("\n").at(-1)),
    ["one", "two"],
  );
  assert.deepEqual(await stateIn(api, issue), state);
});

test("an unread page whose records publish no call and no figure only has to be shown to exist", () => {
  const unread = reading("UNCHECKED");
  const facts = new Map(unread.citedBy.map((ref) => [ref, { ref, name: ref, status: "ACTIVE", periods: [], figures: false }]));
  const text = reportBlocks(judgeWeek(null, [unread], emptyState(), tuesday), { ...context, facts }).join("\n\n");
  assert.match(text, /To check by hand: existence only \(1\)/u);
  assert.doesNotMatch(text, /To check by hand: calls or figures/u);
});

test("a page ticked as existing comes back when one of its records gains a figure", () => {
  const unread = reading("UNCHECKED");
  const asExisting = judgeWeek(null, [unread], emptyState(), { today: "2026-12-15", existenceOnly: () => true });
  const print = manualPrint(asExisting.manual[0] ?? unread);
  const ticked = [{ url: check.url, day: "2026-12-16", print }];
  assert.equal(judgeWeek(null, [unread], emptyState(), { today: "2026-12-22", ticked, existenceOnly: () => true }).handled.length, 1);
  assert.equal(judgeWeek(null, [unread], emptyState(), { today: "2026-12-22", ticked }).manual.length, 1);
});

test("a dead link stays failed whatever another copy of the text says", async () => {
  const gone = evaluate(check, page(404, ""));
  const second = await secondRoute(check, gone, noFetch, renders(`${FIRST_QUOTE} ${SECOND_QUOTE}`));
  assert.equal(second.status, "FAIL");
});

test("what cannot wait is set apart from what can wait for a review month", () => {
  const changed = reading("FAIL");
  const report = (facts: ReadonlyMap<string, RecordFacts>): string =>
    reportBlocks(judgeWeek(monday("FAIL"), [changed], emptyState(), tuesday), { ...context, facts }).join("\n\n");
  assert.match(report(context.facts), /### Act now: changed or gone \(1\)/u);
  const existence = new Map([[record.ref, { ...record, periods: [], figures: false }]]);
  assert.match(report(existence), /### Can wait for the review month: reworded, no call or figure \(1\)/u);
  assert.doesNotMatch(report(existence), /Act now/u);
});

test("a word broken at the end of a PDF line is found, and another word is not", () => {
  const document = { title: null, text: "tous finan - cements confondus, dit- porteur", raw: "" };
  assert.equal(clearedIgnoringSpacing(failing("tous financements confondus"), document).status, "PASS");
  assert.equal(clearedIgnoringSpacing(failing("dit-porteur"), document).status, "PASS");
  assert.equal(clearedIgnoringSpacing(failing("tous engagements confondus"), document).status, "FAIL");
});
