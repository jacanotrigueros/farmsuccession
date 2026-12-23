import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { decodeHTML } from "entities";

import { loadComparisons } from "../../src/comparisons.ts";
import { readCurrentEdition } from "../../src/current-edition.ts";
import { exitWords, hostOf, publishersOf, ROUTES, shownRows } from "../src/lib/exit-comparison.ts";

/**
 * What a reader of the comparison is promised, kept as assertions: nothing unreviewed reaches a build, every
 * quote on a page is the data's quote to the character, and a cell the texts do not cover claims nothing.
 */
const DIST = path.join(import.meta.dirname, "..", "dist");
const edition = readCurrentEdition();
const { comparisons, problems } = loadComparisons({ edition });

test("the comparisons of the current edition load, so the rest of this file checks something", () => {
  assert.deepEqual(problems, []);
  assert.ok(comparisons.length > 0, "an edition with no comparison proves nothing about the section");
});

const pageOf = (country: string): string | null => {
  const file = path.join(DIST, country.toLowerCase(), "index.html");
  return existsSync(file) ? readFileSync(file, "utf8") : null;
};

test("a draft never reaches a build, and a reviewed comparison always does", () => {
  for (const { data } of comparisons) {
    const html = pageOf(data.country);
    assert.ok(html, `/${data.country.toLowerCase()}/ must be built before this can be judged: run npm run build`);
    const shown = html.includes("data-exit-comparison");
    if (data.reviewState === "DRAFT") {
      assert.equal(shown, false, `${data.country}: a comparison nobody has reviewed is on a built page`);
      assert.ok(!html.includes(exitWords(data.language).title), `${data.country}: the title of an unreviewed comparison is in the build`);
    } else {
      assert.equal(shown, true, `${data.country}: a reviewed comparison is missing from its page`);
    }
  }
});

test("a reviewed comparison's page carries every quote word for word and no schema code", () => {
  for (const { data } of comparisons.filter(({ data: comparison }) => comparison.reviewState === "REVIEWED")) {
    const html = decodeHTML(pageOf(data.country) ?? "");
    const references = [...data.statements.flatMap(({ evidence }) => evidence), ...data.limits.flatMap(({ evidence }) => evidence)];
    for (const { quote } of references)
      assert.ok(html.includes(quote), `${data.country}: the quote "${quote.slice(0, 60)}…" is not on the page as the data has it`);
    const visible = html.replace(/<[^>]+>/gu, " ");
    for (const code of ["TRANSFER_OBJECT", "TAX_ORIENTATION", "CONTINUITY", "NOT_OPENED", "CONSOLIDATED_LEGISLATION"]) {
      assert.ok(!visible.includes(code), `${data.country}: the code ${code} shows on the page`);
    }
  }
});

for (const { data } of comparisons) {
  const words = exitWords(data.language);
  const rows = shownRows(data);

  test(`${data.country}: every statement the data defines is shown once, with each quote exactly as the data has it`, () => {
    const shown = rows.flatMap(({ cells }) => ROUTES.flatMap((route) => cells[route].statements));
    assert.deepEqual(shown.map(({ id }) => id).toSorted(), data.statements.map(({ id }) => id).toSorted());
    for (const statement of shown) {
      const original = data.statements.find(({ id }) => id === statement.id);
      assert.deepEqual(
        statement.sources.map(({ quote }) => quote),
        original?.evidence.map(({ quote }) => quote),
        `${statement.id}: a quote changed between the data and the page`,
      );
      for (const evidence of statement.sources) {
        assert.ok(evidence.url.startsWith(evidence.source.url), `${statement.id}: ${evidence.url} is not part of ${evidence.source.url}`);
      }
    }
  });

  test(`${data.country}: a cell that is not verified claims nothing and says so in words`, () => {
    for (const { key, cells } of rows) {
      for (const route of ROUTES) {
        const cell = cells[route];
        if (cell.state === "VERIFIED") {
          assert.ok(cell.statements.length > 0, `${key}/${route}: a verified cell with nothing in it`);
        } else {
          assert.deepEqual(cell.statements, []);
          assert.ok(words.states[cell.state].length > 0, `${key}/${route}: no words for the state ${cell.state}`);
        }
      }
    }
    // The lowest label is a last resort, never the answer to a question the texts do answer.
    const gaps = rows.flatMap(({ cells }) => ROUTES.filter((route) => cells[route].state === "GAP"));
    assert.ok(
      gaps.length <= 2,
      `${data.country}: ${gaps.length} gaps; the label "${words.states.GAP}" is for the few cases nothing official answers`,
    );
  });

  test(`${data.country}: the credit lines the sources' terms ask for are all there`, () => {
    const publishers = publishersOf(data);
    assert.ok(publishers.length > 0);
    for (const { name, home } of publishers) {
      assert.ok(name.length > 0 && home.startsWith("https://"), `${name}: a credit needs the body's name and a link to its site`);
    }
    assert.ok(words.basedOn.length > 0 && words.notOfficial.length > 0, "the credit and the not-official sentence are written");
    if (data.sources.some(({ kind }) => kind === "CONSOLIDATED_LEGISLATION")) {
      assert.match(
        words.informational,
        INFORMATIONAL[data.language] ?? /$^/u,
        `${data.language}: a consolidated text must be marked as informational, in words the test knows for that language`,
      );
    }
    for (const { id, url, updatedOn } of data.sources.filter(({ kind }) => kind === "CONSOLIDATED_LEGISLATION")) {
      if (NO_DATE_ON_PAGE.has(hostOf(url))) continue;
      if (data.reviewState === "DRAFT" && DATE_NOT_YET_READ.has(hostOf(url))) continue;
      assert.ok(updatedOn, `${id}: a consolidated law keeps the date its text was last updated, which its terms of reuse require`);
    }
  });
}

/** How each language's words say that a consolidated text is informational and not the official publication. */
const INFORMATIONAL: Record<string, RegExp> = {
  es: /informativo/u,
  de: /nur der Information/u,
  it: /non autentico/u,
  nl: /authentiek/u,
  en: /administrative consolidation/iu,
  sv: /bara är till upplysning/u,
  lv: /tikai informācijai/u,
  fr: /purement informative/u,
  pt: /meramente informativo/u,
  pl: /wyłącznie informacyjny/u,
  cs: /pouze informativní/u,
  sk: /iba informatívny/u,
  hu: /kizárólag tájékoztató/u,
  ro: /pur informativ/u,
  bg: /само информативен/u,
  el: /μόνο ενημερωτικό/u,
  hr: /isključivo je informativan/u,
  sl: /zgolj informativno/u,
  da: /kun til orientering/u,
  fi: /vain tiedoksi/u,
  et: /üksnes teavitamiseks/u,
  lt: /tik informacinio pobūdžio/u,
};

/**
 * Hosts whose single-norm pages show no date of last update and whose notice asks for none (the federal
 * legislation portal dates a whole law by its latest amending act, not each section), so a source there
 * has no `updatedOn` to keep. A host whose terms ask for the date is never listed here.
 */
const NO_DATE_ON_PAGE = new Set(["gesetze-im-internet.de", "gazzettaufficiale.it", "riksdagen.se", "data.riksdagen.se", "likumi.lv"]);

/**
 * Hosts whose text was read for a first draft before anybody read whether the page dates it, or whether its
 * terms ask for that date. A draft may wait for it; a comparison somebody marks as reviewed may not, so
 * this list never lets one through.
 */
const DATE_NOT_YET_READ = new Set([
  "codex.vlaanderen.be",
  "diariodarepublica.pt",
  "e-sbirka.gov.cz",
  "justice.government.bg",
  "legifrance.gouv.fr",
  "legislatie.just.ro",
  "njt.jog.gov.hu",
  "pgdlisboa.pt",
]);

test("a language with no words for the section is refused, never shown in another", () => {
  assert.throws(() => exitWords("xx"), /has no words in "xx"/u);
});
