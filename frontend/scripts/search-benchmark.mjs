/** Reproducible relevance sample against the built Pagefind bundles, not a CI quality gate. */
import { readFile } from "node:fs/promises";
import { readdirSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import path from "node:path";

// Expected records were selected from the published inventory. Other relevant records may exist;
// a miss of these specific records is a review item, not proof that all three results are irrelevant.
const option = process.argv.indexOf("--cases");
const casesPath = option < 0 ? new URL("../test/search-sample.json", import.meta.url) : process.argv[option + 1];
if (!casesPath) throw new Error("--cases needs a JSON file");
const cases = JSON.parse(await readFile(casesPath, "utf8"));
if (!Array.isArray(cases) || cases.length === 0) throw new Error("No search cases");
const distPath = path.resolve("dist");
const directories = new Set(
  readdirSync(distPath, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name),
);
// A deliberately retained expectation may refer to a lead held back for permissions. Verify that
// status in research; a typo or an unaccounted-for deletion must still fail the sample.
const pending = new Set(
  cases.flatMap((item) => (Array.isArray(item.allowWithheld) ? item.allowWithheld : [])).filter((id) => !directories.has(id)),
);
const withheld = new Set();
if (pending.size) {
  const research = path.resolve("../research");
  for (const entry of readdirSync(research, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".json")) continue;
    const brief = JSON.parse(readFileSync(path.join(entry.parentPath, entry.name), "utf8"));
    for (const lead of brief.leads ?? []) {
      if (lead.status === "NOT_PUBLISHABLE" && pending.has(lead.id)) withheld.add(lead.id);
    }
  }
}
for (const item of cases) {
  if (typeof item.query !== "string" || !item.query || (!item.expectNoResults && (!Array.isArray(item.expected) || !item.expected.length)))
    throw new Error("Each case needs a query and expected record IDs");
  if (
    item.allowWithheld !== undefined &&
    (!Array.isArray(item.allowWithheld) || item.allowWithheld.some((id) => !item.expected?.includes(id)))
  )
    throw new Error("allowWithheld must name only expected records");
  for (const id of item.expected ?? [])
    if (!directories.has(id) && !(item.allowWithheld?.includes(id) && withheld.has(id))) throw new Error(`Unknown record ID: ${id}`);
  for (const id of item.forbidden ?? []) if (!directories.has(id)) throw new Error(`Unknown record ID: ${id}`);
}
const dist = pathToFileURL(distPath + "/");
const nativeFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const url = new URL(input instanceof Request ? input.url : input);
  return url.protocol === "file:"
    ? new Response(await readFile(url), {
        headers: { "Content-Type": url.pathname.endsWith(".wasm") ? "application/wasm" : "application/octet-stream" },
      })
    : nativeFetch(input, init);
};
const manifest = JSON.parse(await readFile(new URL("pagefind/index.json", dist), "utf8"));
const { createEngine } = await import(new URL("search-engine.js", dist).href);
const engine = await createEngine({ bundles: new URL("pagefind/", dist).href, languages: Object.keys(manifest.languages) });
let found = 0;
for (const item of cases) {
  const result = await engine.query(item.query, {}, []);
  const top = await Promise.all(result.results.slice(0, 3).map((hit) => hit.data()));
  const urls = top.map((hit) => hit.raw_url);
  const expectedFound = (item.expected ?? []).some((id) => urls.some((url) => url.endsWith(`/${id}/`)));
  const forbidden = (item.forbidden ?? []).filter((id) => urls.some((url) => url.endsWith(`/${id}/`)));
  if (!item.expectNoResults && expectedFound) found++;
  console.log(
    JSON.stringify({
      query: item.query,
      expected: item.expected ?? [],
      expectNoResults: item.expectNoResults ?? false,
      total: result.results.length,
      top: urls,
      expectedFound,
      withheldExpected: (item.expected ?? []).filter((id) => !directories.has(id) && withheld.has(id)),
      forbidden,
    }),
  );
}
const negative = await engine.query("zz-no-such-instrument-72xq", {}, []);
console.log(
  JSON.stringify({
    cases: cases.filter((item) => !item.expectNoResults).length,
    expectedInTopThree: found,
    negativeResults: negative.results.length,
  }),
);
