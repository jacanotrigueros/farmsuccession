import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";
import { LEDGER, dataFigures } from "./figure-ledger.ts";

const ledger = JSON.parse(await readFile(LEDGER, "utf8")) as Record<string, string[]>;
const held = await dataFigures();
const missing = (from: Record<string, string[]>, into: Record<string, string[]>): string[] =>
  Object.entries(from).flatMap(([file, lines]) => {
    const there = new Set(into[file]);
    return lines.filter((line) => !there.has(line)).map((line) => `${file}: ${line}`);
  });

describe("published figures are kept for audit, however a file was edited", () => {
  it("still holds every reading the ledger lists, as current or in its history", () => {
    assert.deepEqual(missing(ledger, held), [], "a reading is gone: move it to the history of its figure");
  });

  it("lists every reading the data holds", () => {
    assert.deepEqual(missing(held, ledger), [], "new readings: run npm run figures:record and commit the ledger");
  });
});
