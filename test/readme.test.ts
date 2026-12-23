import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { ROOT } from "../src/paths.ts";

const readme = readFileSync(path.join(ROOT, "README.md"), "utf8");
const countries = path.join(ROOT, "data/editions/2026/countries");

test("the README claims the countries the edition holds", () => {
  const files = readdirSync(countries).filter((file) => file.endsWith(".json"));
  assert.match(
    readme,
    new RegExp(`\\b${files.length} (?:EU )?member states`, "u"),
    "search engines show this page above the site: keep its coverage true",
  );
});

test("the README counts no records", () => {
  assert.doesNotMatch(
    readme,
    /\b\d+ (?:records|resources|entries)\b/iu,
    "a count is out of date at the next release and stays in search results for months",
  );
});

test("every country the README links to is in the edition", () => {
  for (const [, code] of readme.matchAll(/\.eu\/([a-z]{2})\/\)/gu))
    assert.ok(existsSync(path.join(countries, `${code}.json`)), `README links to /${code}/, which has no edition file`);
});
