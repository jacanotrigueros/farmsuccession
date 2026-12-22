/**
 * The open data files, written from the corpus at build time: `dist/data/manifest.json` and one file per
 * country below `dist/data/<edition>/`. What goes in them, and what stays out, is decided in
 * `src/lib/open-data.ts`, which the `/data/` page reads too, so the page lists what this writes.
 *
 * The output is a function of the corpus alone: the same data gives the same bytes, with no build date in
 * it (decisions/053).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const DIST = path.join(import.meta.dirname, "..", "dist");

// The corpus module expects the constant Vite replaces on the site; see scripts/sitemap.ts.
Object.assign(globalThis, { __REPOSITORY_ROOT__: path.join(import.meta.dirname, "..", "..") });
const { describeFile, exportFiles, manifest } = await import("../src/lib/open-data.ts");

const json = (value: unknown): string => `${JSON.stringify(value, null, 2)}\n`;
const files = exportFiles();
if (files.length === 0) throw new Error("the corpus has no record to export: refusing to publish an empty data set");

for (const file of files) {
  const target = path.join(DIST, "data", file.path);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, json(describeFile(file)), "utf8");
}
writeFileSync(path.join(DIST, "data", "manifest.json"), json(manifest(files)), "utf8");
console.log(`data: ${files.length} file(s), ${files.reduce((total, { records }) => total + records.length, 0)} record(s).`);
