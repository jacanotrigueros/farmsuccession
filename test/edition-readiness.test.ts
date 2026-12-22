import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";

import { earlierEdition, latestReadings, readiness, renderReadiness } from "../scripts/edition-readiness.ts";
import type { LedgerRun } from "../src/sources/ledger.ts";
import type { Resource } from "../src/types/edition.ts";
import { FAKE_COUNTRY_FILE, FAKE_EDITION_FILE, fakeCountryEdition, fakeEdition, fakeResource, fakeSource } from "./fixtures.ts";

const TODAY = "2027-01-12";
const page = (name: string): string => `https://example.test/${name}`;

/** A record that answers every question of a land bank, so only what the test changes can move it between piles. */
const complete = (id: string, source: string, overrides: Partial<Resource> = {}): Resource =>
  fakeResource({
    id,
    name: id,
    accessUrl: page(source),
    sources: [fakeSource({ url: page(source) })],
    whoCanUseIt: "Anyone who wants to let or rent land on North Isle.",
    howToAccess: "Register on the website.",
    assetTypes: ["PLOTS"],
    contactPoints: [{ channel: "EMAIL", label: "Land bank", value: "land@example.test", sourceUrl: page(source) }],
    ...overrides,
  });

const run = (checkedAt: string, results: Array<[string, "PASS" | "FAIL" | "UNCHECKED"]>): LedgerRun => ({
  checkedAt,
  edition: checkedAt.slice(0, 4),
  scope: "all",
  totals: { pass: 0, fail: 0, unchecked: 0 },
  results: results.map(([url, status]) => ({
    url,
    status,
    httpStatus: status === "UNCHECKED" ? 403 : 200,
    territories: ["xa/north-isle"],
  })),
});

function write(dir: string, file: string, content: unknown): void {
  mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
  writeFileSync(path.join(dir, file), JSON.stringify(content));
}

function repository(): { editionsDir: string; checksDir: string } {
  const root = mkdtempSync(path.join(tmpdir(), "farmsuccession-readiness-"));
  const editionsDir = path.join(root, "editions");
  const checksDir = path.join(root, "checks");

  const dated = complete("dated", "dated", {
    metrics: [
      {
        measure: "AID_PER_BENEFICIARY_MAX",
        label: "Premium",
        value: 40000,
        unit: "EUR",
        asOf: "2026-09-01",
        sourceUrl: page("dated"),
      },
    ],
  });
  const pressing = complete("pressing", "pressing", {
    calls: [{ name: "2026 call", state: "OPEN", opens: "2026-12-01", closes: "2027-02-01", sourceUrl: page("pressing") }],
  });
  write(editionsDir, FAKE_COUNTRY_FILE, fakeCountryEdition());
  write(
    editionsDir,
    FAKE_EDITION_FILE,
    fakeEdition({
      resources: [
        complete("quick", "quick"),
        dated,
        complete("by-hand", "by-hand"),
        complete("unread", "unread"),
        complete("done", "done"),
        pressing,
      ],
    }),
  );
  // 2027 holds one record that was in 2026 and one that is new and answers nothing.
  write(
    editionsDir,
    "2027/regions/xa/north-isle.json",
    fakeEdition({ edition: "2027", published: "2027-01-10", resources: [complete("done", "done"), fakeResource({ id: "brand-new" })] }),
  );

  write(
    checksDir,
    "20261201T000000000Z--all.json",
    run("2026-12-01T00:00:00.000Z", [
      [page("unread"), "PASS"],
      [page("by-hand"), "PASS"],
    ]),
  );
  write(
    checksDir,
    "20270105T000000000Z--all.json",
    run("2027-01-05T00:00:00.000Z", [
      [page("quick"), "PASS"],
      [page("dated"), "PASS"],
      [page("pressing"), "PASS"],
      [page("by-hand"), "UNCHECKED"],
    ]),
  );
  return { editionsDir, checksDir };
}

test("a record with nothing that dates, every page read this year and every question answered is quick", () => {
  const { rows } = readiness({ to: "2027", today: TODAY, ...repository() });
  const row = rows.find(({ territory }) => territory === "xa/north-isle");
  assert.ok(row, "the region of the fictional repository has a row");
  assert.equal(row.before, 6);
  assert.equal(row.done, 1, "a record whose id the new edition already holds is done, in no pile");
  assert.equal(row.quick, 1, "only `quick` has no call, figure or news and was read in 2027");
  assert.equal(row.full, 3, "a figure, a call, and a page no reading of 2027 has reached (a 2026 reading does not count)");
  assert.equal(row.byHand, 1, "a page no route could read needs a person in a browser");
  assert.equal(row.pressing, 1, "a call open until 1 February is what a reader acts on first");
  assert.equal(row.openQuestions, 4, "a new record of a land bank that answers nothing leaves its four questions open");
});

test("territories with calls to act on come first", () => {
  const { rows } = readiness({ to: "2027", today: TODAY, ...repository() });
  assert.deepEqual(
    rows.map(({ territory }) => territory),
    ["xa/north-isle", "xa"],
  );
});

test("news about a record makes it a full pass, whatever else is true", () => {
  const { editionsDir, checksDir } = repository();
  const file = path.join(editionsDir, FAKE_EDITION_FILE);
  const withNews = fakeEdition({
    resources: [complete("quick", "quick")],
    news: [
      {
        id: "quick-news",
        date: "2026-11-02",
        type: "CHANGE",
        headline: "The land bank changed its form",
        summary: "The land bank now asks for a form.",
        resourceIds: ["quick"],
        sources: [fakeSource({ url: page("quick") })],
      },
    ],
  });
  writeFileSync(file, JSON.stringify(withNews));
  const row = readiness({ to: "2027", today: TODAY, editionsDir, checksDir }).rows.find(({ territory }) => territory === "xa/north-isle");
  assert.equal(row?.quick, 0);
  assert.equal(row?.full, 1);
});

test("with no reading of the new year nothing is quick, and the report says why", () => {
  const { editionsDir } = repository();
  const empty = path.join(mkdtempSync(path.join(tmpdir(), "farmsuccession-readiness-")), "checks");
  const result = readiness({ to: "2027", today: TODAY, editionsDir, checksDir: empty });
  assert.equal(result.runs, 0);
  assert.equal(
    result.rows.reduce((total, { quick }) => total + quick, 0),
    0,
  );
  assert.match(renderReadiness(result), /No reading of the series is dated 2027 or later/u);
});

test("the report is a table of every territory and a total", () => {
  const text = renderReadiness(readiness({ to: "2027", today: TODAY, ...repository() }));
  assert.match(text, /^Edition 2027, read against 2026: \d+ records, 1 done\./u);
  assert.match(text, /\nxa\/north-isle +6 +1 +1 +3 +1 +1 +4\n/u);
  assert.match(text, /\nall +/u);
});

test("the edition being re-read is the latest one before the new edition", () => {
  assert.equal(earlierEdition(["2025", "2026", "2027"], "2027"), "2026");
  assert.equal(earlierEdition(["2026"], "2026"), undefined, "an edition is not a re-reading of itself");
  assert.throws(() => readiness({ to: "2026", today: TODAY, ...repository() }), /no edition earlier than 2026/u);
});

test("the latest reading of a page wins, and a reading from before the year does not count", () => {
  const readings = latestReadings(
    [
      run("2026-12-30T00:00:00.000Z", [[page("a"), "PASS"]]),
      run("2027-01-05T00:00:00.000Z", [[page("b"), "FAIL"]]),
      run("2027-01-06T00:00:00.000Z", [[page("b"), "PASS"]]),
    ],
    "2027-01-01",
  );
  assert.equal(readings.get(page("a")), undefined);
  assert.equal(readings.get(page("b")), "PASS");
});
