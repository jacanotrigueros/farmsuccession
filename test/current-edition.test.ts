import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";

import {
  type CurrentEditionFacts,
  citedEdition,
  currentEditionProblems,
  currentEditionProblemsOfRepository,
  readArchivedEditions,
  readCurrentEdition,
} from "../src/current-edition.ts";

const facts = (overrides: Partial<CurrentEditionFacts> = {}): CurrentEditionFacts => ({
  declared: "2026",
  held: ["2026"],
  hasEuropeanFile: true,
  archived: [],
  cited: "2026",
  ...overrides,
});

const fileWith = (content: string): string => {
  const file = path.join(mkdtempSync(path.join(tmpdir(), "farmsuccession-current-")), "file.json");
  writeFileSync(file, content);
  return file;
};

test("this repository publishes an edition it holds, and every older one is kept readable", () => {
  assert.deepEqual(currentEditionProblemsOfRepository(), []);
});

test("an edition being prepared next to the current one changes nothing for a reader", () => {
  // The whole reason the current edition is declared: a first file of 2027 on develop must not become the site.
  assert.deepEqual(currentEditionProblems(facts({ held: ["2026", "2027"] })), []);
  assert.deepEqual(currentEditionProblems(facts({ held: ["2026", "2027", "2028"] })), []);
});

test("an edition with no file cannot be the one published", () => {
  const problems = currentEditionProblems(facts({ declared: "2027", held: ["2026"], archived: ["2026"] }));
  assert.equal(problems.length, 1, "nothing else is worth saying about an edition that is not there");
  assert.match(problems[0]!, /declares 2027 but data\/editions\/2027 holds no file/u);
});

test("an edition without its European file cannot be the one published", () => {
  const problems = currentEditionProblems(facts({ hasEuropeanFile: false }));
  assert.match(problems.join("\n"), /eu\.json is missing/u, "the home page is the European layer; without it the build stops");
});

test("moving the current edition forward requires the one it replaces to be archived first", () => {
  const moved = facts({ declared: "2027", held: ["2026", "2027"], cited: "2027" });
  assert.match(
    currentEditionProblems(moved).join("\n"),
    /2026 is older than the current edition 2027 and is not listed in frontend\/archives\.json/u,
    "decisions/038: the founder asked that the 2026 information stay available once 2027 replaces it",
  );
  assert.deepEqual(currentEditionProblems({ ...moved, archived: ["2026"] }), []);
});

test("an edition that is published, or still being prepared, is never frozen as an archive", () => {
  assert.match(currentEditionProblems(facts({ archived: ["2026"] })).join("\n"), /freezes 2026, which is not older/u);
  assert.match(
    currentEditionProblems(facts({ held: ["2026", "2027"], archived: ["2027"] })).join("\n"),
    /freezes 2027, which is not older/u,
  );
});

test("the declaration is read exactly, or refused", () => {
  assert.equal(readCurrentEdition(fileWith('{"edition":"2027"}')), "2027");
  for (const content of ['{"edition":2027}', '{"edition":"27"}', '{"year":"2027"}', "[]", "not json"]) {
    assert.throws(
      () => readCurrentEdition(fileWith(content)),
      /current-edition|cannot be read|must/u,
      `${content} must not yield an edition`,
    );
  }
});

test("the list of archives is read exactly, or refused", () => {
  assert.deepEqual(readArchivedEditions(fileWith('{"archives":[]}')), []);
  assert.deepEqual(readArchivedEditions(fileWith('{"archives":[{"edition":"2026","tag":"v2.16.0"}]}')), ["2026"]);
  assert.throws(() => readArchivedEditions(fileWith('{"archives":[{"tag":"v1.0.0"}]}')), /no edition/u);
  assert.throws(() => readArchivedEditions(fileWith("{}")), /"archives" list/u);
});

test("the citation page has to name the edition the site publishes", () => {
  // The day 2027 is published, a CITATION.md that still says 2026 would send readers to the old data.
  const problems = currentEditionProblems(facts({ declared: "2027", held: ["2026", "2027"], archived: ["2026"], cited: "2026" }));
  assert.equal(problems.length, 1);
  assert.match(problems[0] ?? "", /CITATION\.md.*2026.*publishes 2027/u);
  assert.equal(currentEditionProblems(facts({ cited: null })).length, 1);
  assert.deepEqual(currentEditionProblems(facts({ declared: "2027", held: ["2026", "2027"], archived: ["2026"], cited: "2027" })), []);
});

test("the edition to cite is read from the title of CITATION.md", () => {
  assert.equal(citedEdition("# Cite the 2027 edition\n\nbody"), "2027");
  assert.equal(citedEdition("# How to cite\n"), null);
  assert.equal(citedEdition("text\n## Cite the 2027 edition\n"), null);
});
