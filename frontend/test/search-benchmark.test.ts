import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

test("a documented withheld expectation remains a miss, while an unknown ID fails", () => {
  const directory = mkdtempSync(path.join(tmpdir(), "search-benchmark-"));
  try {
    const cases = path.join(directory, "cases.json");
    const script = fileURLToPath(new URL("../scripts/search-benchmark.mjs", import.meta.url));
    const cwd = path.resolve(import.meta.dirname, "..");
    const run = (id: string) => {
      writeFileSync(cases, JSON.stringify([{ query: "zz-withheld-test-72xq", expected: [id], allowWithheld: [id] }]));
      return spawnSync(process.execPath, [script, "--cases", cases], { cwd, encoding: "utf8", maxBuffer: 10_000_000 });
    };
    const withheld = run("bb-niederlassungsbeihilfe");
    assert.equal(withheld.status, 0, withheld.stderr);
    const lines = withheld.stdout
      .trim()
      .split("\n")
      .map((line) => JSON.parse(line));
    assert.deepEqual(lines[0].withheldExpected, ["bb-niederlassungsbeihilfe"]);
    assert.equal(lines[0].expectedFound, false);
    assert.equal(lines.at(-1).cases, 1);
    assert.equal(lines.at(-1).expectedInTopThree, 0);
    const unknown = run("not-a-record-72xq");
    assert.notEqual(unknown.status, 0);
    assert.match(unknown.stderr, /Unknown record ID/);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
