import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

import type { Resource } from "../../src/types/snapshot.ts";
import { EXPORTED_FIELDS, exportRecord, WITHHELD_FIELDS, type ExportedRecord } from "../src/lib/open-data-record.ts";
import { published } from "./public-corpus.ts";

/**
 * What a machine is told about a record must be what the page says, because a file that disagrees with its
 * page is a second source of truth, and the one the project exists not to have. These read `dist/`, so
 * `npm run check` builds before it tests.
 */
const DIST = path.join(import.meta.dirname, "..", "dist");
const SITE = "https://farmsuccession.eu";
const SCHEMA = path.join(import.meta.dirname, "..", "..", "schema", "snapshot.schema.json");

type DataFile = { schemaVersion: number; note: string; records: ExportedRecord[] };
const manifest = JSON.parse(readFileSync(path.join(DIST, "data", "manifest.json"), "utf8")) as {
  schemaVersion: number;
  note: string;
  files: { url: string; records: number }[];
};
const files = manifest.files.map(({ url, records }) => ({
  url,
  records,
  data: JSON.parse(readFileSync(path.join(DIST, url.replace(`${SITE}/`, "")), "utf8")) as DataFile,
}));
const exported = files.flatMap(({ data }) => data.records);
const corpus = new Map(published.flatMap(({ data }) => data.resources.map((resource) => [resource.id, resource] as const)));

const ldOf = (html: string): Record<string, unknown>[] =>
  [...html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/gu)].map(([, json]) => JSON.parse(json!));
const pageOf = (url: string): string => readFileSync(path.join(DIST, url.replace(SITE, ""), "index.html"), "utf8");
const withoutScripts = (html: string): string => html.replaceAll(/<script[\s\S]*?<\/script>/gu, " ");
const lastmods = new Map(
  [...readFileSync(path.join(DIST, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/gu)].map(
    ([, loc, lastmod]) => [loc!, lastmod],
  ),
);

test("every field of a resource is either exported or withheld, and never both", () => {
  const schema = JSON.parse(readFileSync(SCHEMA, "utf8")) as { $defs: { resource: { properties: Record<string, unknown> } } };
  const inSchema = Object.keys(schema.$defs.resource.properties);
  assert.ok(inSchema.length > 10, "no resource field was read from the schema: this check would pass without checking anything");
  const decided = [...EXPORTED_FIELDS, ...Object.keys(WITHHELD_FIELDS)];
  assert.deepEqual(
    inSchema.filter((field) => !decided.includes(field)),
    [],
    "the schema has a field the open data has not decided on: add it to EXPORTED_FIELDS or WITHHELD_FIELDS in src/lib/open-data-record.ts",
  );
  assert.deepEqual(
    decided.filter((field) => !inSchema.includes(field)),
    [],
    "open-data-record.ts names a field the schema no longer has",
  );
  assert.equal(new Set(decided).size, decided.length, "a field is both exported and withheld, or listed twice");
});

/**
 * The fields of the objects nested inside a resource that the open data has decided to publish. A nested object
 * is copied whole, so a field the schema adds to one of them would reach the files the day it is added unless
 * this list says so: the same decision `EXPORTED_FIELDS` forces for a resource's own fields. `source` is not
 * here because the export builds it field by field (it holds the quotations, which stay on the page).
 */
const NESTED_FIELDS_DECIDED: Record<string, string[]> = {
  scope: ["level", "area", "except"],
  call: ["id", "consultedOn", "name", "state", "opens", "closes", "sourceUrl", "amounts", "terms", "termsSources", "closingNote"],
  metric: ["measure", "label", "value", "unit", "asOf", "sourceUrl", "history"],
  contactPoint: ["channel", "label", "value", "sourceUrl", "areas"],
  notPublished: ["question", "sourceUrl"],
  legalAct: ["title", "provisions", "sourceUrl", "actUrl"],
  implementation: ["resourceId", "named", "sourceUrl"],
  interventionCode: ["code", "sourceUrl"],
};

test("a field added inside a nested object is not published until somebody decides it", () => {
  const schema = JSON.parse(readFileSync(SCHEMA, "utf8")) as { $defs: Record<string, { properties?: Record<string, unknown> }> };
  for (const [name, decided] of Object.entries(NESTED_FIELDS_DECIDED)) {
    const inSchema = Object.keys(schema.$defs[name]?.properties ?? {});
    assert.ok(inSchema.length > 0, `${name}: no field was read from the schema: this check would pass without checking anything`);
    assert.deepEqual(
      inSchema.toSorted(),
      decided.toSorted(),
      `the schema's ${name} no longer has the fields the open data decided to publish: decide the change in NESTED_FIELDS_DECIDED in test/open-data.test.ts`,
    );
  }
});

test("a field nobody decided on is not exported", () => {
  const resource = {
    id: "x-record",
    name: "A record",
    generatorId: "chatgpt-1",
    internalNote: "never published",
    sources: [{ url: "https://example.org/a", title: "A page", consultedOn: "2026-01-01", quotes: ["a quotation that stays out"] }],
  } as unknown as Resource;
  const record = exportRecord(resource, { url: `${SITE}/x/`, language: "en", territory: "eu", published: "2026-01-02" });
  assert.deepEqual(Object.keys(record).toSorted(), ["id", "language", "name", "published", "sources", "territory", "url"]);
  assert.deepEqual(record.sources, [{ url: "https://example.org/a", title: "A page", consultedOn: "2026-01-01" }]);
});

test("the files hold exactly the records the corpus publishes, once, each under its own address", () => {
  assert.ok(corpus.size > 0, "the corpus publishes no record: this check would pass without checking anything");
  assert.deepEqual([...new Set(exported.map(({ id }) => id))].toSorted(), [...corpus.keys()].toSorted());
  assert.equal(exported.length, corpus.size, "a record is in two files");
  assert.equal(new Set(exported.map(({ url }) => url)).size, exported.length, "two records share an address");
  for (const { url, records, data } of files) assert.equal(data.records.length, records, `${url} disagrees with the manifest`);
});

test("every exported field and source says what the corpus says", () => {
  for (const record of exported) {
    const resource = corpus.get(record.id) as Resource;
    const stored = record as unknown as Record<string, unknown>;
    for (const field of EXPORTED_FIELDS) {
      const value = (resource as unknown as Record<string, unknown>)[field];
      if (value === undefined) assert.ok(!(field in stored), `${record.id}: ${field} is exported but the corpus does not have it`);
      else assert.deepEqual(stored[field], value, `${record.id}: ${field} differs from the corpus`);
    }
    assert.deepEqual(
      record.sources,
      resource.sources.map((source) => ({
        url: source.url,
        title: source.title,
        consultedOn: source.consultedOn,
        ...(source.verification && { checkedOn: source.verification.checkedOn, checkMethod: source.verification.method }),
      })),
      `${record.id}: the sources differ from the corpus`,
    );
    const allowed = new Set(["url", "language", "territory", "published", "sources", ...EXPORTED_FIELDS]);
    assert.deepEqual(
      Object.keys(record).filter((key) => !allowed.has(key)),
      [],
      `${record.id}: carries a field nobody decided to publish`,
    );
  }
});

test("a record's language and territory are the ones its page is written in and sits under", () => {
  for (const record of exported) {
    const html = pageOf(record.url);
    assert.match(
      html,
      new RegExp(`<html[^>]*\\slang="${record.language}"`, "u"),
      `${record.id}: its page is not written in ${record.language}`,
    );
    const path = record.url.replace(SITE, "");
    // The European layer's records live under /resources/; a country's, and its regions', under the country.
    const prefix = record.territory === "eu" ? "/resources/" : `/${record.territory.split("/")[0]}/`;
    assert.ok(
      path.startsWith(prefix),
      `${record.id}: ${record.url} is not under ${prefix}, where territory ${record.territory} puts its records`,
    );
  }
});

test("the files and the manifest state their version and how to read a status", () => {
  assert.equal(manifest.schemaVersion, 2);
  assert.match(manifest.note, /not what is true today/u);
  for (const { url, data } of files) {
    assert.equal(data.schemaVersion, manifest.schemaVersion, `${url} states another version than the manifest`);
    assert.equal(data.note, manifest.note, `${url} does not carry the manifest's note`);
  }
});

test("every exported record is a page that exists and names itself as its canonical address", () => {
  for (const { id, url } of exported) {
    assert.ok(pageOf(url).includes(`<link rel="canonical" href="${url}"`), `${id}: ${url} is not its own canonical address`);
  }
});

test("a record's page names its address and its sources, and claims no date of modification it cannot know", () => {
  for (const record of exported) {
    const html = pageOf(record.url);
    const page = ldOf(html).find((item) => item["@type"] === "WebPage") as Record<string, unknown> | undefined;
    assert.ok(page, `${record.id} has no WebPage structured data`);
    assert.equal(page["@id"], record.url, `${record.id}: @id is not its address`);
    assert.deepEqual(
      ((page.citation ?? []) as { url: string }[]).map(({ url }) => url),
      record.sources.map(({ url }) => url),
      `${record.id}: the citations are not its sources`,
    );
    // The date of a territory file is when it was published, not when this record last changed: a record can
    // change through news held in another file. It is the sitemap's date and the data files' `published`, and
    // the page does not call it a modification or a review.
    assert.ok(!("dateModified" in page) && !("lastReviewed" in page), `${record.id}: states a date of modification or review`);
    assert.equal(lastmods.get(record.url), record.published, `${record.id}: the sitemap dates it differently from the data file`);
    const visible = withoutScripts(html);
    for (const { url } of record.sources) {
      assert.ok(
        visible.includes(`href="${url}"`) || visible.includes(`href="${url.replaceAll("&", "&amp;")}"`),
        `${record.id}: shows no visible link to ${url}`,
      );
    }
  }
});

test("the files leave out the quotations and write no absent field as a value", () => {
  const walk = (value: unknown, where: string): void => {
    assert.notEqual(value, null, `${where} is null: absent must stay absent, because a reader cannot tell not published from no`);
    if (Array.isArray(value)) value.forEach((item, index) => walk(item, `${where}[${index}]`));
    else if (typeof value === "object") {
      for (const [key, inner] of Object.entries(value as object)) {
        assert.notEqual(key, "quotes", `${where} carries quotations`);
        assert.notEqual(key, "generatorId", `${where} carries a reference into metadata the export does not hold`);
        walk(inner, `${where}.${key}`);
      }
    }
  };
  for (const record of exported) walk(record, record.id);
});

test("the data page lists exactly the files the build wrote, in the languages the records are written in", () => {
  const html = readFileSync(path.join(DIST, "data", "index.html"), "utf8");
  for (const { url } of files) assert.ok(html.includes(`href="${url.replace(SITE, "")}"`), `/data/ does not link ${url}`);
  const written = readdirSync(path.join(DIST, "data"), { recursive: true, encoding: "utf8" }).filter((name) => name.endsWith(".json"));
  assert.equal(written.length, files.length + 1, "a file was written that the manifest does not list");
  assert.ok(existsSync(path.join(DIST, "data", "manifest.json")));
  const dataset = ldOf(html).find((item) => item["@type"] === "Dataset") as
    { distribution?: { contentUrl: string }[]; inLanguage?: string[] } | undefined;
  assert.deepEqual(
    dataset?.distribution?.map(({ contentUrl }) => contentUrl),
    files.map(({ url }) => url),
    "the Dataset structured data does not offer the same files",
  );
  assert.deepEqual(dataset?.inLanguage, [...new Set(exported.map(({ language }) => language))].toSorted());
});

test("the JSON files are not in the sitemap and the data page is not offered to the site search", () => {
  assert.ok(![...lastmods.keys()].some((loc) => loc.endsWith(".json")), "the sitemap lists a JSON file");
  const html = readFileSync(path.join(DIST, "data", "index.html"), "utf8");
  assert.ok(!html.includes("data-pagefind-body"), "/data/ is offered to the site's own search, which lists records, not pages");
});

test("the open data is linked from the pages and its page says what the statuses and dates mean", () => {
  for (const page of ["index.html", "es/index.html", "about/index.html"]) {
    const html = readFileSync(path.join(DIST, page), "utf8");
    assert.match(html, /<a [^>]*href="\/data\/"[^>]*lang="en"/u, `${page} does not link to /data/, in English as the page is`);
  }
  assert.match(pageOf(exported[0]!.url), /href="\/data\/"/u, "a record page does not link to /data/");

  const text = withoutScripts(readFileSync(path.join(DIST, "data", "index.html"), "utf8")).replaceAll(/<[^>]*>/gu, " ");
  for (const field of ["calls[].state", "consultedOn", "checkedOn", "published", "lastEvidenceDate", "whoCanUseIt"]) {
    assert.ok(text.includes(field), `the data page does not explain ${field}`);
  }

  const llms = readFileSync(path.join(DIST, "llms.txt"), "utf8");
  assert.ok(llms.includes(`${SITE}/data/manifest.json`), "llms.txt does not point to the list of files");
});
