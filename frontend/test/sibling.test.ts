import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

const DIST = path.join(import.meta.dirname, "..", "dist");

test("every about page leads to the sibling project", () => {
  const about = readdirSync(DIST, { recursive: true, encoding: "utf8" })
    .filter((file) => path.basename(file) === "index.html")
    .map((file) => ({ file, html: readFileSync(path.join(DIST, file), "utf8") }))
    .filter(({ html }) => html.includes('id="why-succession"'));
  assert.ok(about.length > 0, "no about page was found in dist/: this check would pass without checking anything");
  const without = about.filter(({ html }) => !html.includes('href="https://fisheriessuccession.eu/"')).map(({ file }) => file);
  assert.deepEqual(without, [], "these about pages name no way to FisheriesSuccession");
});
