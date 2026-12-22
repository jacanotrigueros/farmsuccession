import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { published } from "./public-corpus.ts";

/**
 * What a machine is told about a record must be what the page says, because a file that disagrees with its
 * page is a second source of truth, and the one the project exists not to have. These read `dist/`, so
 * `npm run check` builds before it tests.
 */
const DIST = path.join(import.meta.dirname, "..", "dist");
const SITE = "https://farmsuccession.eu";

type Exported = {
  id: string;
  url: string;
  published: string;
  sources: { url: string; title: string; consultedOn: string; checkedOn?: string }[];
};

const manifest = JSON.parse(readFileSync(path.join(DIST, "data", "manifest.json"), "utf8")) as {
  files: { url: string; records: number }[];
};
const files = manifest.files.map(({ url, records }) => ({
  url,
  records,
  data: JSON.parse(readFileSync(path.join(DIST, url.replace(`${SITE}/`, "")), "utf8")) as { records: Exported[] },
}));
const exported = files.flatMap(({ data }) => data.records);

const ldOf = (html: string): Record<string, unknown>[] =>
  [...html.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/gu)].map(([, json]) => JSON.parse(json!));
const pageOf = (url: string): string => readFileSync(path.join(DIST, url.replace(SITE, ""), "index.html"), "utf8");
const lastmods = new Map(
  [...readFileSync(path.join(DIST, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/gu)].map(
    ([, loc, lastmod]) => [loc!, lastmod],
  ),
);

test("the files hold every record the corpus publishes, once", () => {
  const expected = published.reduce((total, { data }) => total + data.resources.length, 0);
  assert.ok(expected > 0, "the corpus publishes no record: this check would pass without checking anything");
  assert.equal(exported.length, expected);
  assert.equal(new Set(exported.map(({ id }) => id)).size, exported.length, "a record is in two files");
  for (const { url, records, data } of files) assert.equal(data.records.length, records, `${url} disagrees with the manifest`);
});

test("every exported record is a page that exists and names itself as its canonical address", () => {
  for (const { id, url } of exported) {
    const html = pageOf(url);
    assert.ok(html.includes(`<link rel="canonical" href="${url}"`), `${id}: ${url} is not its own canonical address`);
  }
});

test("a record's structured data and its file give the dates and sources its page shows", () => {
  for (const record of exported) {
    const html = pageOf(record.url);
    const page = ldOf(html).find((item) => item["@type"] === "WebPage") as Record<string, unknown> | undefined;
    assert.ok(page, `${record.id} has no WebPage structured data`);
    assert.equal(page["@id"], record.url, `${record.id}: @id is not its address`);
    assert.equal(page.dateModified, record.published, `${record.id}: dateModified is not the day its file was published`);
    assert.equal(lastmods.get(record.url), record.published, `${record.id}: the sitemap and the structured data date it differently`);
    const checked = record.sources
      .map((source) => source.checkedOn)
      .filter((day): day is string => day !== undefined)
      .toSorted()
      .at(-1);
    assert.equal(page.lastReviewed, checked, `${record.id}: lastReviewed is not the latest day a source was checked`);
    const cited = ((page.citation ?? []) as { url: string }[]).map(({ url }) => url);
    assert.deepEqual(
      cited,
      record.sources.map(({ url }) => url),
      `${record.id}: the citations are not its sources`,
    );
    for (const { url } of record.sources)
      assert.ok(html.includes(url.replaceAll("&", "&amp;")) || html.includes(url), `${record.id}: shows no link to ${url}`);
  }
});

test("the files leave out the quotations and write no absent field as a value", () => {
  const walk = (value: unknown, where: string): void => {
    assert.notEqual(value, null, `${where} is null: absent must stay absent, because a reader cannot tell not published from no`);
    if (Array.isArray(value)) value.forEach((item, index) => walk(item, `${where}[${index}]`));
    else if (typeof value === "object") {
      for (const [key, inner] of Object.entries(value as object)) {
        assert.notEqual(key, "quotes", `${where} carries quotations`);
        walk(inner, `${where}.${key}`);
      }
    }
  };
  for (const record of exported) walk(record, record.id);
});

test("the data page lists exactly the files the build wrote", () => {
  const html = readFileSync(path.join(DIST, "data", "index.html"), "utf8");
  for (const { url } of files) assert.ok(html.includes(`href="${url.replace(SITE, "")}"`), `/data/ does not link ${url}`);
  const written = readdirSync(path.join(DIST, "data"), { recursive: true, encoding: "utf8" }).filter((name) => name.endsWith(".json"));
  assert.equal(written.length, files.length + 1, "a file was written that the manifest does not list");
  assert.ok(existsSync(path.join(DIST, "data", "manifest.json")));
  const dataset = ldOf(html).find((item) => item["@type"] === "Dataset") as { distribution?: { contentUrl: string }[] } | undefined;
  assert.deepEqual(
    dataset?.distribution?.map(({ contentUrl }) => contentUrl),
    files.map(({ url }) => url),
    "the Dataset structured data does not offer the same files",
  );
});

test("the data files are not offered to the search index or to the sitemap as pages", () => {
  assert.ok(![...lastmods.keys()].some((loc) => loc.endsWith(".json")), "the sitemap lists a JSON file");
});
