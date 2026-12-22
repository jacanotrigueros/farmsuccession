import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";

import { identityFromPath, loadComparisons, type EvidenceRef, type ExitCell, type ExitComparison } from "../src/comparisons.ts";
import { compileSchema } from "../src/schema.ts";
import type { SourceTerms } from "../src/types/source-terms.ts";
import { checkComparison } from "../src/validate-comparison.ts";
import { validateEditions } from "../src/validate.ts";
import { FAKE_COUNTRY_FILE, fakeCountryEdition } from "./fixtures.ts";

/**
 * A comparison is a reading of official texts placed side by side, and the worst thing it can do is say
 * something the texts do not. Each rule below is one way that could happen, with the case that must fail.
 */

const TODAY = "2026-12-23";
const COMPARISON_FILE = "2026/xa.json";
const PAGE = "https://example.test/law/farm-code";
const NO_TERMS: SourceTerms = { purpose: "test register", sources: [] };
const snapshots = [{ file: FAKE_COUNTRY_FILE, data: fakeCountryEdition() }];

const verified = (...statementIds: string[]): ExitCell => ({
  evidenceState: "VERIFIED",
  statementIds: statementIds as [string, ...string[]],
});
const gap: ExitCell = { evidenceState: "GAP" };

const KEYS = ["TRANSFER_OBJECT", "RECIPIENT", "TIMING", "FORMALITIES", "PUBLIC_SUPPORT", "TAX_ORIENTATION", "RISKS"] as const;

/** The smallest comparison that satisfies every rule: one statement per column, the rest honest gaps. */
function fakeComparison(overrides: Record<string, unknown> = {}): ExitComparison {
  const evidence = (n: number): [EvidenceRef, ...EvidenceRef[]] => [
    {
      source: "farm-code",
      locator: `article ${n}`,
      url: `${PAGE}#a${n}`,
      quote: `The holding may be transferred freely under article ${n} of the code.`,
    },
  ];
  return {
    schemaId: "exit-comparison",
    schemaVersion: "1.0.0",
    edition: "2026",
    country: "XA",
    language: "en",
    reviewState: "DRAFT",
    limits: [
      { id: "L1", text: "Terra Nostra has a separate regime in its northern territory, which is not covered here.", evidence: evidence(9) },
    ],
    sources: [
      {
        id: "farm-code",
        title: "Farm Code of Terra Nostra",
        publisher: "Ministry of Agriculture",
        url: PAGE,
        kind: "CONSOLIDATED_LEGISLATION",
        consultedOn: "2026-12-22",
        updatedOn: "2026-01-15",
      },
    ],
    statements: [
      {
        id: "S1",
        kind: "DISTINCTION",
        text: "The owner may transfer the holding by sale to any adult buyer.",
        appliesTo: "The seller",
        regime: "Common regime of Terra Nostra",
        evidence: evidence(1),
      },
      {
        id: "C1",
        kind: "LIMITATION",
        text: "A planned handover to a successor is recorded by a public deed.",
        appliesTo: "The owner and the successor",
        regime: "Common regime of Terra Nostra",
        condition: "The successor must farm the holding.",
        evidence: evidence(2),
      },
    ],
    rows: KEYS.map((key) => ({
      key,
      cells: key === "TRANSFER_OBJECT" ? { SELL: verified("S1"), CONTINUITY: verified("C1") } : { SELL: gap, CONTINUITY: gap },
    })) as ExitComparison["rows"],
    ...overrides,
  };
}

/** Takes any shape, because the point of most tests is a file the types would not allow. */
const errorsOf = (data: unknown, options: { terms?: SourceTerms; file?: string; snaps?: typeof snapshots } = {}): string =>
  checkComparison(
    { file: options.file ?? COMPARISON_FILE, data: data as ExitComparison },
    { snapshots: options.snaps ?? snapshots, terms: options.terms ?? NO_TERMS, today: TODAY },
  )
    .map((finding) => finding.message)
    .join(" | ");

const schema = compileSchema<ExitComparison>("schema/exit-comparison.schema.json");
const schemaErrors = (data: unknown): string => schema.errors(data).join(" | ");

test("the fixture is a clean comparison, so every failure below is the one it names", () => {
  assert.equal(schema.accepts(fakeComparison()), true, schemaErrors(fakeComparison()));
  assert.equal(errorsOf(fakeComparison()), "");
});

test("a file has to sit at <edition>/<iso>.json and say the same thing", () => {
  assert.deepEqual(identityFromPath("2026/xa.json"), { edition: "2026", country: "XA" });
  assert.equal(identityFromPath("2026/regions/xa.json"), null);
  assert.equal(identityFromPath("xa.json"), null);
  assert.match(errorsOf(fakeComparison({ country: "XB" })), /path and the file must name the same edition and country/);
  assert.match(errorsOf(fakeComparison({ edition: "2027" })), /path and the file must name the same edition and country/);
});

test("a comparison describes a country that has a national edition, in that edition's language", () => {
  assert.match(errorsOf(fakeComparison(), { snaps: [] }), /has no national edition file in 2026/);
  assert.match(errorsOf(fakeComparison({ language: "es" })), /is written in "es" but the XA edition is written in "en"/);
});

test("DRAFT and REVIEWED differ by a date, and a person is the only one who sets it", () => {
  assert.equal(schema.accepts(fakeComparison({ reviewState: "REVIEWED" })), false, "REVIEWED without the day somebody read it");
  assert.equal(schema.accepts(fakeComparison({ reviewState: "REVIEWED", reviewedOn: "2026-12-23" })), true);
  assert.equal(schema.accepts(fakeComparison({ reviewState: "DRAFT", reviewedOn: "2026-12-23" })), false, "a draft nobody has reviewed");
  assert.match(errorsOf(fakeComparison({ reviewState: "REVIEWED", reviewedOn: "2027-01-05" })), /reviewedOn 2027-01-05 is in the future/);
});

test("a cell is verified exactly when it lists statements", () => {
  const rows = fakeComparison().rows;
  const withCell = (cell: unknown): unknown => ({
    ...fakeComparison(),
    rows: [{ ...rows[0], cells: { SELL: cell, CONTINUITY: verified("C1") } }, ...rows.slice(1)],
  });
  assert.match(
    errorsOf(withCell({ evidenceState: "VERIFIED" })),
    /TRANSFER_OBJECT\/SELL is VERIFIED but lists no statement/,
    "a verified cell with nothing to show",
  );
  assert.match(
    errorsOf(withCell({ evidenceState: "GAP", statementIds: ["S1"] })),
    /is GAP but lists statements/,
    "a gap that still claims something",
  );
  assert.match(errorsOf(withCell({ evidenceState: "STALE", statementIds: ["S1"] })), /is STALE but lists statements/);
  assert.equal(schema.accepts(withCell({ evidenceState: "NOT_OPENED" })), true);
  assert.equal(schema.accepts(withCell({ evidenceState: "MAYBE" })), false, "a state the schema does not know");
});

test("a statement has evidence, and a quote is never empty or a stub", () => {
  const base = fakeComparison();
  const [first, ...rest] = base.statements;
  assert.ok(first);
  assert.equal(schema.accepts({ ...base, statements: [{ ...first, evidence: [] }, ...rest] }), false);
  const stub = [{ ...first.evidence[0], quote: "short" }];
  assert.equal(schema.accepts({ ...base, statements: [{ ...first, evidence: stub }, ...rest] }), false);
  assert.equal(
    schema.accepts({ ...base, sources: [{ ...base.sources[0], url: "http://example.test/law" }] }),
    false,
    "a source that is not https",
  );
});

test("the seven dimensions come once each, in the order a reader meets them", () => {
  const base = fakeComparison();
  const swapped = [base.rows[1], base.rows[0], ...base.rows.slice(2)] as ExitComparison["rows"];
  assert.match(errorsOf({ ...base, rows: swapped }), /they must be TRANSFER_OBJECT, RECIPIENT, TIMING/);
  const doubled = [base.rows[0], base.rows[0], ...base.rows.slice(2)] as ExitComparison["rows"];
  assert.match(errorsOf({ ...base, rows: doubled }), /once each and in that order/);
});

test("every reference resolves", () => {
  const base = fakeComparison();
  const [first, second] = base.statements;
  assert.ok(first && second);
  const unknownSource = { ...first, evidence: [{ ...first.evidence[0], source: "elsewhere" }] };
  assert.match(errorsOf({ ...base, statements: [unknownSource, second] }), /cites the source "elsewhere", which `sources` does not list/);

  const cells = { SELL: verified("S1", "S9"), CONTINUITY: verified("C1") };
  const unknownStatement = { ...base, rows: [{ ...base.rows[0], cells }, ...base.rows.slice(1)] } as ExitComparison;
  assert.match(errorsOf(unknownStatement), /lists the statement "S9", which `statements` does not define/);
});

test("a quote's address is a part of the page its source names", () => {
  const base = fakeComparison();
  const [first, second] = base.statements;
  assert.ok(first && second);
  const elsewhere = { ...first, evidence: [{ ...first.evidence[0], url: "https://example.test/other-law#a1" }] };
  assert.match(errorsOf({ ...base, statements: [elsewhere, second] }), /which is not a part of https:\/\/example.test\/law\/farm-code/);
  const prefixOnly = { ...first, evidence: [{ ...first.evidence[0], url: `${PAGE}-bis#a1` }] };
  assert.match(
    errorsOf({ ...base, statements: [prefixOnly, second] }),
    /is not a part of/,
    "a longer address that merely starts the same way",
  );
  const withAnchor = { ...first, evidence: [{ ...first.evidence[0], url: PAGE }] };
  assert.equal(errorsOf({ ...base, statements: [withAnchor, second] }), "", "the plain page without an anchor is fine");
});

test("nothing is listed that nothing cites, and nothing is written that no cell shows", () => {
  const base = fakeComparison();
  const extraSource = { ...base.sources[0], id: "unused", url: "https://example.test/unused" };
  assert.match(errorsOf({ ...base, sources: [...base.sources, extraSource] }), /source "unused" is listed but nothing cites it/);
  const orphan = { ...base.statements[0], id: "S2" };
  assert.match(errorsOf({ ...base, statements: [...base.statements, orphan] }), /statement "S2" is defined but no cell shows it/);
});

test("ids are unique across the file", () => {
  const base = fakeComparison();
  const clash = { ...base.limits[0], id: "S1" };
  assert.match(errorsOf({ ...base, limits: [clash] }), /limit "S1" repeats the id of a statement/);
});

test("both columns have verified content, or there is nothing to compare", () => {
  const base = fakeComparison();
  const onlySell = {
    ...base,
    rows: [{ ...base.rows[0], cells: { SELL: verified("S1"), CONTINUITY: gap } }, ...base.rows.slice(1)],
  };
  assert.match(errorsOf(onlySell), /no CONTINUITY cell is VERIFIED/);
});

test("dates cannot be in the future or out of order", () => {
  const base = fakeComparison();
  const later = { ...base, sources: [{ ...base.sources[0], consultedOn: "2026-12-24" }] };
  assert.match(errorsOf(later), /consulted on 2026-12-24, which is in the future/);
  const updatedAfter = { ...base, sources: [{ ...base.sources[0], updatedOn: "2026-12-23" }] };
  assert.match(errorsOf(updatedAfter), /was updated on 2026-12-23, after it was consulted on 2026-12-22/);
});

test("the same words from one page count once, from two pages they are two pieces of evidence", () => {
  const base = fakeComparison();
  const [first, second] = base.statements;
  assert.ok(first && second);
  const twice = { ...first, evidence: [first.evidence[0], { ...first.evidence[0], locator: "article 1 again" }] };
  assert.match(errorsOf({ ...base, statements: [twice, second] }), /quotes the same passage of the same page twice/);

  const manual = { ...base.sources[0], id: "manual", url: "https://example.test/manual", kind: "OFFICIAL_GUIDANCE" as const };
  const repeated = {
    ...first,
    evidence: [first.evidence[0], { ...first.evidence[0], source: "manual", url: "https://example.test/manual" }],
  };
  assert.equal(errorsOf({ ...base, sources: [...base.sources, manual], statements: [repeated, second] }), "");
});

test("a source this project may not quote cannot back a statement", () => {
  const refusing: SourceTerms = {
    purpose: "test register",
    sources: [
      {
        host: "example.test",
        ground: "NO_PERMISSION",
        readOn: "2026-12-01",
        finding: "The operator asked not to be quoted in any record.",
        uses: { quote: "NOT_PERMITTED", link: "NOT_PERMITTED", extract: "NOT_PERMITTED" },
      },
    ],
  };
  assert.match(errorsOf(fakeComparison(), { terms: refusing }), /records that example.test does not permit this use/);
});

test("prose is written in the country's language and a quote may not be", () => {
  const base = fakeComparison();
  const [first, second] = base.statements;
  assert.ok(first && second);
  const spanish = { ...first, text: "El propietario puede transmitir la explotación por compraventa a cualquier comprador mayor de edad." };
  assert.match(errorsOf({ ...base, statements: [spanish, second] }), /reads as Spanish/);
  const quoted = {
    ...first,
    evidence: [{ ...first.evidence[0], quote: "El propietario podrá transmitir libremente la explotación agraria." }],
  };
  assert.equal(errorsOf({ ...base, statements: [quoted, second] }), "", "a quote keeps the language of its page");
});

test("a comparison that cannot be read is reported with its file, never skipped", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "comparisons-"));
  mkdirSync(path.join(dir, "2026"));
  writeFileSync(path.join(dir, "2026", "xa.json"), JSON.stringify(fakeComparison()));
  writeFileSync(path.join(dir, "2026", "xb.json"), "{ not json");
  writeFileSync(path.join(dir, "2026", "stray.json"), "{}");
  writeFileSync(path.join(dir, "2026", "xc.json"), JSON.stringify({ ...fakeComparison(), rows: [] }));
  const { comparisons, problems } = loadComparisons({ dir });
  assert.deepEqual(
    comparisons.map(({ file }) => file),
    ["2026/xa.json"],
  );
  const byFile = new Map(problems.map(({ file, message }) => [file, message]));
  assert.match(byFile.get("2026/xb.json") ?? "", /not readable JSON/);
  assert.match(byFile.get("2026/stray.json") ?? "", /only place a comparison can live/);
  assert.ok([...byFile.keys()].includes("2026/xc.json"), "a file that fails the schema is named");
});

test("a repository with no comparison directory has none to check", () => {
  const { comparisons, problems } = loadComparisons({ dir: path.join(tmpdir(), "no-such-comparisons-dir-xyz") });
  assert.deepEqual({ comparisons, problems }, { comparisons: [], problems: [] });
});

test("every comparison in the repository loads and satisfies the gate", () => {
  const { comparisons, problems } = loadComparisons();
  assert.deepEqual(problems, []);
  assert.ok(comparisons.length > 0, "a check over no files proves nothing");
  const result = validateEditions({ edition: "2026" });
  assert.equal(result.comparisons, comparisons.filter(({ data }) => data.edition === "2026").length);
  assert.deepEqual(
    result.errors.filter(({ file }) => file.startsWith("data/comparisons/")),
    [],
  );
});

test("the Spain comparison is complete: both columns reach every dimension or say why not", () => {
  const spain = loadComparisons().comparisons.find(({ file }) => file === "2026/es.json")?.data;
  assert.ok(spain, "the Spanish comparison is the first one the site shows");
  assert.deepEqual(
    spain.rows.map(({ key }) => key),
    [...KEYS],
  );
  for (const { key, cells } of spain.rows) {
    for (const column of ["SELL", "CONTINUITY"] as const) {
      const cell = cells[column];
      assert.ok(["VERIFIED", "GAP"].includes(cell.evidenceState), `${key}/${column} must be verified or an honest gap, not a lead`);
    }
  }
  // The CAP transfer rules name the sale itself, so selling is verified in the public-support row: it is no gap.
  const support = spain.rows.find(({ key }) => key === "PUBLIC_SUPPORT");
  assert.equal(support?.cells.SELL.evidenceState, "VERIFIED");
  assert.equal(support?.cells.CONTINUITY.evidenceState, "VERIFIED");
});
