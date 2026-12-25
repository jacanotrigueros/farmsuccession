/**
 * Adds to test/published-figures.json the readings the data holds and the ledger does not. It never removes a
 * line: a figure that is gone from the data makes test/figure-ledger.test.ts fail.
 */
import { readFile, writeFile } from "node:fs/promises";
import { LEDGER, dataFigures } from "../test/figure-ledger.ts";

// oxlint-disable-next-line typescript/no-unsafe-type-assertion -- the ledger is written by this script
const ledger = JSON.parse(await readFile(LEDGER, "utf8").catch(() => "{}")) as Record<string, string[]>;
let added = 0;
for (const [file, lines] of Object.entries(await dataFigures())) {
  const kept = ledger[file] ?? [];
  const fresh = lines.filter((line) => !kept.includes(line));
  if (fresh.length > 0) ledger[file] = kept.concat(fresh).toSorted();
  added += fresh.length;
}
const sorted = Object.fromEntries(Object.entries(ledger).toSorted(([a], [b]) => a.localeCompare(b)));
await writeFile(LEDGER, `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`${added} reading(s) added to the ledger`);
