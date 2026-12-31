import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { mock, test } from "node:test";

import { decodeHTML } from "entities";

import { applyKey, rankedPeriods } from "../public/apply.js";
import { effectiveFilters, scopeFromPath, stateFromQuery } from "../public/search-scope.js";

const dist = new URL("../dist/", import.meta.url);
const fetchNetwork = globalThis.fetch;
mock.method(globalThis, "fetch", async (input: URL | Request | string, init?: RequestInit) => {
  const url = new URL(input instanceof Request ? input.url : input);
  if (url.protocol !== "file:") return fetchNetwork(input, init);
  const type = url.pathname.endsWith(".wasm") ? "application/wasm" : "application/octet-stream";
  return new Response(await readFile(url), { headers: { "Content-Type": type } });
});

const moduleUrl = new URL("search-engine.js", dist);
const { createEngine } = await import(moduleUrl.href);
const engine = await createEngine({ bundles: new URL("pagefind/", dist).href, languages: ["en", "de", "es", "fr", "it", "nl", "pt"] });

type Fragment = { raw_url: string; meta: Record<string, string>; filters: { documentaryLayer: string[] } };
type Hit = { data(): Promise<Fragment> };

test("the search index gives a result each period's dated source and the record's own answer", async () => {
  const { results } = await engine.query("", { territory: ["ES/aragon"], kind: ["FINANCIAL_SUPPORT"] }, []);
  const fragments = (await Promise.all(results.map((hit: Hit) => hit.data()))) as Fragment[];
  const aragon = fragments.find(({ raw_url }) => raw_url.endsWith("/aragon-establecimiento-jovenes-agricultores/"));
  assert.ok(aragon?.meta.periods, "an operating grant card needs the call that determines whether a reader can apply");
  const periods = JSON.parse(aragon.meta.periods) as Parameters<typeof rankedPeriods>[0];
  assert.equal(periods.length, 1, "a card must carry each documented call once");
  assert.equal(periods[0]?.checked, "2026-11-25", "a call must retain its own source's reading date");
  assert.equal(periods[0]?.call.name, "Convocatoria 2026", "a named call must stay identifiable on the result card");
  assert.equal(
    rankedPeriods(periods, "2026-11-26")[0]?.key,
    "closed",
    "the card must answer about the call rather than the grant's operating status",
  );

  const closes = { name: "A documented call", state: "OPEN", closes: "2026-11-26" };
  for (const day of ["2026-11-26", "2026-11-27"]) {
    assert.equal(
      rankedPeriods([{ call: closes, checked: "2026-11-25" }], day)[0]?.key,
      applyKey(closes, "ACTIVE", day),
      "result cards and detail pages must give the same answer on both sides of a closing date",
    );
  }
});

test("everyday inheritance and succession terms find relevant documented resources", async () => {
  for (const [query, expected] of [
    ["heredar explotación agrícola", ["es-arrendamiento-rustico-fallecimiento", "es-derechos-pac-herencia"]],
    ["Hof ohne Nachfolger", ["nordrhein-westfalen-ausserfamiliaere-hofnachfolge", "de-hof-gesucht-gefunden"]],
    ["dejar el campo", ["cataluna-escola-pastors-guia-traspaso"]],
  ] as const) {
    const result = await engine.query(query, {}, []);
    const top = await Promise.all(result.results.slice(0, 3).map((hit: Hit) => hit.data()));
    assert.ok(
      top.some((item: Fragment) => expected.some((id) => item.raw_url.endsWith(`/${id}/`))),
      query,
    );
  }
  const exit = await engine.query("dejar el campo", {}, []);
  const exitTop = await Promise.all(exit.results.slice(0, 3).map((hit: Hit) => hit.data()));
  assert.ok(
    exitTop.some(
      (item: Fragment) => item.raw_url.endsWith("/es-baja-autonomo-agrario/") || item.raw_url.endsWith("/es-cese-actividad-agrario/"),
    ),
  );
  const unrelated = await engine.query("zz-no-such-instrument-72xq", {}, []);
  assert.equal(unrelated.results.length, 0);
});

test("Swedish succession and land searches find relevant resources", async () => {
  const swedish = await createEngine({ bundles: new URL("pagefind/", dist).href, languages: ["sv"] });
  const result = await swedish.query("jordbruksmark generationsskifte", {}, []);
  const top = await Promise.all(result.results.slice(0, 3).map((hit: Hit) => hit.data()));
  assert.ok(
    top.some(
      (item: Fragment) =>
        item.raw_url.endsWith("/se-transfer-agricultural-support-commitments/") ||
        item.raw_url.endsWith("/se-bondmatch-farm-succession-matching/"),
    ),
  );
});

test("a no-text territory selection puts native and inherited scopes in order of proximity", async () => {
  const { results } = await engine.query("", { territory: ["ES/gran-canaria"] }, ["territory"]);
  const fragments = (await Promise.all(results.map((hit: Hit) => hit.data()))) as Fragment[];
  const layers = [...new Set(fragments.flatMap(({ filters }) => filters.documentaryLayer))];
  assert.deepEqual(
    layers,
    ["REGION", "HUB", "COUNTRY", "EU"],
    "a reader who chose an island needs island and grouping records before wider records",
  );
  const unscoped = await engine.query("", {}, []);
  assert.match((await unscoped.results[0].data()).raw_url, /^\/resources\//u, "the European default must still open with the EU layer");
});

test("an unknown word with matches only on untyped initials has no results or facet counts", async () => {
  const unknown = await engine.query("zzfarmnoresultzz", {}, []);
  assert.deepEqual(
    unknown,
    { results: [], counts: {} },
    "an initial that the reader did not type must not create results or invite filtering",
  );
  const valid = await engine.query("AGRI Install Bretagne", {}, []);
  assert.match(
    (await valid.results[0].data()).raw_url,
    /\/bretagne-agri-install\/$/u,
    "valid queries must keep Pagefind's matching and ranking",
  );
});

test("Niederlassungsprämie retains the Austrian grant and discards hits matching only an untyped initial", async () => {
  const { results } = await engine.query("Niederlassungsprämie", {}, []);
  const fragments = (await Promise.all(results.map((hit: Hit) => hit.data()))) as Fragment[];
  const urls = fragments.map(({ raw_url }) => raw_url);
  assert.ok(
    urls.includes("/at/angebote/at-niederlassung-junglandwirte/"),
    "a match through the grant's indexed search name must survive the check",
  );
  assert.ok(
    !urls.includes("/it/risorse/puglia-banca-terra-quadro-normativo/"),
    "a genuine hit elsewhere must not let a separate record matched only by 'n.' surface",
  );
});

test("an unknown word that only shares its first letters with real ones has no results", async () => {
  for (const term of ["Denqqq", "Gerxyzq"]) {
    const { results } = await engine.query(term, {}, []);
    assert.equal(results.length, 0, `"${term}" is not a word, so showing records for it would pass guesses off as matches`);
  }
});

test("filtered results keep the engine's scores and order and count only the remaining matches", async () => {
  const hit = (id: string, score: number, raw_content: string, country: string) => ({
    id,
    score,
    words: [0],
    data: async () => ({ raw_content, filters: { country: [country, country] } }),
  });
  const initial = hit("untyped", 10, "N.", "IT");
  const ordinary = hit("word", 5, "Niederlassungsprämie.", "AT");
  const stem = hit("stem", 5, "Niederlassung", "DE");
  const mockEngine = await createEngine({
    bundles: "/pagefind/",
    languages: ["de"],
    importModule: async () => ({
      options() {},
      init() {},
      filters() {},
      search: () => ({ results: [initial, ordinary, stem], filters: { country: { IT: 1, AT: 1, DE: 1 } } }),
    }),
  });
  assert.deepEqual(
    await mockEngine.query("Niederlassungsprämie", {}, []),
    { results: [ordinary, stem], counts: { country: { AT: 1, DE: 1 } } },
    "rejecting an incidental initial must preserve tied scores and omit that hit from the facet totals",
  );
  assert.deepEqual(
    (await mockEngine.query("N. Niederlassungsprämie", {}, [])).results,
    [initial, ordinary, stem],
    "an initial explicitly typed as a word must remain eligible",
  );
});

test("complete written matches precede partial hits without changing scores or dropping results", async () => {
  const hit = (id: string, score: number, raw_content: string) => ({
    id,
    score,
    words: [0],
    data: async () => ({ raw_content, filters: {} }),
  });
  const partial = hit("partial", 10, "Bretagne");
  const complete = hit("complete", 5, "SAFER, Brétagne");
  const another = hit("another", 5, "Bretagne SAFER");
  const prefix = hit("prefix", 4, "Bretagne SAFERs");
  const mockEngine = await createEngine({
    bundles: "/pagefind/",
    languages: ["fr"],
    importModule: async () => ({
      options() {},
      init() {},
      filters() {},
      search: () => ({ results: [partial, complete, another, prefix], filters: {} }),
    }),
  });
  assert.deepEqual(
    (await mockEngine.query("safer bretagne", {}, [])).results,
    [complete, another, partial, prefix],
    "all written words must come first; keep Pagefind's order, scores and partial hits within their groups",
  );
  assert.deepEqual(
    (await mockEngine.query("bretagne", {}, [])).results,
    [partial, complete, another, prefix],
    "a single written word must keep the existing Pagefind order",
  );
});

test("the dated open filter uses the record answer and drops an elapsed window without rebuilding the index", async () => {
  const candidates = [
    { id: "dated", state: "OPEN", closes: "2026-11-27", country: "ES" },
    { id: "opening", state: "UPCOMING", opens: "2026-11-27", closes: "2026-11-27", country: "FR" },
    { id: "withdrawn", state: "CLOSED", closes: "2026-11-27", country: "ES" },
    { id: "undated", state: "OPEN", country: "ES" },
    { id: "missing", country: "ES" },
  ];
  const calls = new Map(
    candidates.map(({ id, country, ...call }) => [id, call.state ? [{ call: { name: id, ...call }, checked: "2026-11-26" }] : []]),
  );
  const hits = candidates.map(({ id, country }) => ({
    id,
    score: 1,
    words: [0],
    data: async () => ({
      raw_content: "grant",
      meta: { periods: JSON.stringify(calls.get(id)) },
      filters: { country: [country] },
    }),
  }));
  const mockEngine = await createEngine({
    bundles: "/pagefind/",
    languages: ["es"],
    importModule: async () => ({
      options() {},
      init() {},
      filters() {},
      search: (_term: string | null, options: { filters: Record<string, { any: string[] }> }) => {
        assert.deepEqual(options.filters.datedCall?.any, ["YES"]);
        assert.equal(options.filters.openCalls, undefined);
        return { results: hits, filters: { country: { ES: 4, FR: 1 } } };
      },
    }),
  });
  for (const [day, ids, counts] of [
    ["2026-11-26", ["dated"], { country: { ES: 1 } }],
    ["2026-11-27", ["dated", "opening"], { country: { ES: 1, FR: 1 } }],
    ["2026-11-28", [], {}],
  ] as const) {
    const found = await mockEngine.query("", { openCalls: ["OPEN"] }, ["openCalls"], day);
    assert.deepEqual(
      found.results.map((hit: { id: string }) => hit.id),
      ids,
      day,
    );
    assert.deepEqual(found.counts, counts);
  }
  const text = await mockEngine.query("grant", { openCalls: ["OPEN"] }, ["openCalls"], "2026-11-27");
  assert.equal(text.results.length, 2, "the date filter composes with the text query");
});

test("the built index finds dated windows but excludes an active resource with a closed call", async () => {
  const filters = { country: ["ES"], openCalls: ["OPEN"] };
  const result = await engine.query("", filters, ["openCalls"], "2026-11-26");
  const fragments = (await Promise.all(result.results.map((hit: Hit) => hit.data()))) as Fragment[];
  assert.ok(fragments.length > 0, "the index must carry date candidates from published periods");
  assert.ok(
    fragments.every(({ meta }) => rankedPeriods(JSON.parse(meta.periods ?? "[]"), "2026-11-26").some(({ key }) => key === "openByDates")),
  );
  assert.ok(!fragments.some(({ raw_url }) => raw_url.endsWith("/aragon-establecimiento-jovenes-agricultores/")));
});

/**
 * Whether the link shows and what its search finds are worked out apart: one from the dates on the page,
 * the other by the index. They are compared on every day either of them can change, not only today.
 */
test("the link to open calls shows exactly on the days its search has a result", async () => {
  const pages = (await readdir(dist, { recursive: true })).filter((file) => file.endsWith("index.html"));
  const links = new Map<string, { page: string; calls: { state: string; opens?: string; closes?: string }[] }>();
  for (const page of pages) {
    const html = await readFile(new URL(page.replaceAll("\\", "/"), dist), "utf8");
    const [tag] = /<a\b[^>]*\sdata-open-calls=[^>]*>/u.exec(html) ?? [];
    if (!tag) continue;
    const href = decodeHTML(/\shref="([^"]+)"/u.exec(tag)?.[1] ?? "");
    links.set(href, { page, calls: JSON.parse(decodeHTML(/\sdata-open-calls="([^"]+)"/u.exec(tag)?.[1] ?? "[]")) });
  }
  assert.ok(links.size > 0, "no page offers its open calls");

  const shifted = (day: string, by: number): string => new Date(Date.parse(day) + by * 86_400_000).toISOString().slice(0, 10);
  const wrong: string[] = [];
  for (const [href, { page, calls }] of links) {
    const { pathname, search } = new URL(href, "https://example.org");
    const country = scopeFromPath("/", pathname)?.country ?? null;
    const { selected } = stateFromQuery(search, country);
    const filters = effectiveFilters(selected, country, ["EU"]);
    const days = new Set(
      calls.flatMap(({ opens, closes }) => [
        ...(opens ? [shifted(opens, -1), opens] : []),
        ...(closes ? [closes, shifted(closes, 1)] : []),
      ]),
    );
    for (const day of days) {
      const shown = calls.some((call) => applyKey(call, "", day) === "openByDates");
      const { results } = await engine.query("", filters, [], day);
      if (shown !== results.length > 0) wrong.push(`${page} on ${day}: link ${shown ? "shown" : "hidden"}, ${results.length} results`);
    }
  }
  assert.deepEqual(wrong, []);
});
