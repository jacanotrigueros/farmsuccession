import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { csvRows, depths, gscPath, nearDuplicates, privateInput, readPage, writePrivateReport } from "../scripts/audit-index.ts";

test("private imports and derived reports stay in the real ignored directory", () => {
  const root = mkdtempSync(path.join(tmpdir(), "private-audit-"));
  try {
    const directory = path.join(root, "private");
    mkdirSync(directory);
    const input = path.join(directory, "pages.csv");
    const outside = path.join(root, "outside.csv");
    writeFileSync(input, "Page,Clicks\n/example/,1\n");
    writeFileSync(outside, "outside");
    assert.equal(privateInput(root, input).input, realpathSync(input));
    assert.throws(() => privateInput(root, outside));
    const link = path.join(directory, "link.csv");
    symlinkSync(outside, link);
    assert.throws(() => privateInput(root, link));
    const output = writePrivateReport(directory, { value: "private example" });
    assert.equal(path.dirname(output), directory);
    assert.equal(JSON.parse(readFileSync(output, "utf8")).value, "private example");
    assert.notEqual(writePrivateReport(directory, { value: "second" }), output);
    rmSync(directory, { recursive: true });
    symlinkSync(root, directory);
    assert.throws(() => privateInput(root, outside));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("the audit does not print private imported metrics", () => {
  const root = path.resolve(import.meta.dirname, "../..");
  const directory = path.join(root, "private");
  mkdirSync(directory, { recursive: true });
  const fixture = mkdtempSync(path.join(directory, "audit-test-"));
  let report: string | undefined;
  try {
    const csv = path.join(fixture, "pages.csv");
    writeFileSync(csv, "Page,Clicks\n/,private-test-value\n");
    const script = fileURLToPath(new URL("../scripts/audit-index.ts", import.meta.url));
    const stdout = execFileSync(process.execPath, [script, "--gsc", csv], { encoding: "utf8", maxBuffer: 10_000_000 });
    assert.ok(!stdout.includes("private-test-value"));
    const output = JSON.parse(stdout) as { privateReport: string };
    report = path.resolve(root, output.privateReport);
    assert.equal(path.dirname(report), directory);
    assert.ok(readFileSync(report, "utf8").includes("private-test-value"));
  } finally {
    if (report) rmSync(report, { force: true });
    rmSync(fixture, { recursive: true, force: true });
  }
});

test("reads metadata and links without counting inert templates", () => {
  const page = readPage(
    "/a/",
    `<title>A &amp; B</title><link href="https://example.test/a/" rel="canonical"><meta content="noindex,follow" name="robots"><meta name="description" content="A description"><main>Visible <script>hidden</script><template><a href="/inert/">Inert</a></template><a href="/b/?kind=1">Next</a></main>`,
  );
  assert.equal(page.title, "A & B");
  assert.equal(page.description, "A description");
  assert.equal(page.noindex, true);
  assert.equal(page.canonical, "https://example.test/a/");
  assert.deepEqual(page.links, ["/b/?kind=1"]);
  assert.equal(page.main, "Visible Next");
});

test("walks the shortest links and does not invent a path to an orphan", () => {
  const edges = new Map([
    ["/", new Set(["/a/", "/b/"])],
    ["/a/", new Set(["/b/"])],
    ["/b/", new Set(["/a/"])],
  ]);
  const result = depths(edges);
  assert.equal(result.get("/b/"), 1);
  assert.equal(result.has("/orphan/"), false);
});

test("accepts exported CSV fields with commas, newlines and escaped quotes", () => {
  assert.deepEqual(csvRows('Page,Clicks\r\n"https://example.test/a,b",2\r\n"line\nbreak",3\r\n"a""b",4'), [
    ["Page", "Clicks"],
    ["https://example.test/a,b", "2"],
    ["line\nbreak", "3"],
    ['a"b', "4"],
  ]);
  assert.throws(() => csvRows('"unclosed'));
});

test("reads private tab-separated page tables and accepts only same-site paths", () => {
  assert.deepEqual(csvRows("page\tclicks\tposition\n/example/\t2\t6,3\n", "\t"), [
    ["page", "clicks", "position"],
    ["/example/", "2", "6,3"],
  ]);
  assert.equal(gscPath("/example/", "https://example.test"), "/example/");
  assert.equal(gscPath("https://example.test/example/", "https://example.test"), "/example/");
  assert.equal(gscPath("//other.test/example/", "https://example.test"), null);
  assert.equal(gscPath("https://other.test/example/", "https://example.test"), null);
});

test("flags near-identical substantial text while omitting exact copies and short snippets", () => {
  const main = Array.from({ length: 180 }, (_, i) => `word${i}`).join(" ");
  const almost = main.replace("word80", "changed80");
  const result = nearDuplicates([
    { url: "/a/", main },
    { url: "/b/", main: almost },
    { url: "/copy/", main },
    { url: "/short/", main: "short" },
  ]);
  assert.ok(result.some(({ pages }) => pages.includes("/a/") && pages.includes("/b/")));
  assert.ok(!result.some(({ pages }) => pages.includes("/a/") && pages.includes("/copy/")));
  assert.ok(!result.some(({ pages }) => pages.includes("/short/")));
});
