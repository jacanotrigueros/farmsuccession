/**
 * Says which cited Eurostat figures have a newer year. It reaches the network, so it never gates a commit, and
 * it changes nothing. A query it could not read is UNCHECKED, not up to date.
 */
import { readFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { citedQueries, latestYear } from "../src/figure-years.ts";

const DATA = fileURLToPath(new URL("../data/", import.meta.url));
const names = (await readdir(DATA, { recursive: true })).filter((name) => name.endsWith(".json"));
const queries = citedQueries(await Promise.all(names.map((name) => readFile(`${DATA}${name}`, "utf8"))));

let unchecked = 0;
let newer = 0;
for (const { dataset, latestUrl, year } of queries) {
  // oxlint-disable-next-line no-await-in-loop -- one request at a time, to be gentle with the service
  const found = await fetch(latestUrl, { signal: AbortSignal.timeout(30_000) })
    .then(async (response) => (response.ok ? latestYear(await response.json()) : undefined))
    .catch(() => undefined);
  if (found === undefined) unchecked += 1;
  if (found !== undefined && found > year) newer += 1;
  const state = found === undefined ? "UNCHECKED" : found > year ? `NEWER ${found}` : "CURRENT";
  console.log(`${state}\t${dataset}\tcited ${year}\t${latestUrl}`);
}
console.log(`${queries.length} queries: ${newer} with a newer year, ${unchecked} unchecked`);
process.exitCode = queries.length === 0 || unchecked > 0 ? 1 : 0;
