import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

const read = (file: string) => readFileSync(path.join(import.meta.dirname, "..", file), "utf8");

test("the site says where to report a security problem", () => {
  const text = read("dist/.well-known/security.txt");
  assert.match(text, /^Contact: https:\/\/github\.com\/jacanotrigueros\/farmsuccession\/security\/advisories\/new$/mu);
  assert.match(text, /^Canonical: https:\/\/farmsuccession\.eu\/\.well-known\/security\.txt$/mu);
  const [, expires] = /^Expires: (.+)$/mu.exec(text) ?? [];
  assert.ok(
    Date.parse(expires ?? "") > Date.now(),
    "security.txt has expired: check that the contact still works and give it a new date, at most a year ahead",
  );
});

test("the published artifact keeps the folder that holds it", () => {
  assert.match(
    read("../.github/workflows/publish.yml"),
    /include-hidden-files: true/u,
    "the upload action drops every folder whose name starts with a dot unless told otherwise",
  );
});
