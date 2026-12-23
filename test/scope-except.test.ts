import { test } from "node:test";
import assert from "node:assert/strict";
import { excludedFrom } from "../src/layers.ts";

test("a record leaves out only the territory its source leaves out", () => {
  assert.equal(excludedFrom(["aland"], { level: "REGION", country: "FI", region: "aland" }), true);
  assert.equal(excludedFrom(["aland"], { level: "COUNTRY", country: "FI" }), false);
  assert.equal(excludedFrom(["LU"], { level: "COUNTRY", country: "LU" }), true);
  assert.equal(excludedFrom(["LU"], { level: "EU" }), false);
  assert.equal(excludedFrom(undefined, { level: "COUNTRY", country: "LU" }), false);
});
