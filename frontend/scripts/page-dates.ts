/**
 * The day the words of each page written by hand (about, history) last changed, for the sitemap's `lastmod`.
 *
 * No territory file dates these pages, and a sitemap date must be one somebody stated, never the day of a
 * build (decisions/053). So `page-dates.json` states it beside a fingerprint of the words it dates. When the words change,
 * the fingerprint stops matching, the sitemap leaves the date out and a test fails until this script is run:
 *
 *   npm run build && npm run page-dates && npm run build
 */
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { isEntryPoint } from "../../src/paths.ts";

const DIST = path.join(import.meta.dirname, "..", "dist");
export const PAGE_DATES = path.join(import.meta.dirname, "..", "page-dates.json");

export type PageDate = { date: string; text: string };

/** The words a reader sees in the page's main part, so that a change of style or markup moves no date. */
export function fingerprint(html: string): string {
  const main = /<main[\s>][\s\S]*<\/main>/u.exec(html)?.[0] ?? html;
  const words = main
    // A paragraph only some builds carry, such as the analytics notice of the published one, dates nothing.
    .replaceAll(/<p[^>]*\sdata-build-only[^>]*>[\s\S]*?<\/p>/gu, " ")
    .replaceAll(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gu, " ")
    .replaceAll(/<[^>]+>/gu, " ")
    .replaceAll(/\s+/gu, " ")
    .trim();
  return createHash("sha256").update(words).digest("hex").slice(0, 16);
}

/** The sections only a hand-written page has: the about page's, and the history page's. */
const MARKS = [['id="costs"', 'id="licence"'], ['id="partners"', 'id="current-site"'], ["data-handover-page"]];

/** Every built about or history page that is its own original and may be indexed, with the fingerprint of its words. */
export function writtenPages(dir: string = DIST): Map<string, string> {
  const found = new Map<string, string>();
  const walk = (folder: string): void => {
    for (const entry of readdirSync(folder, { withFileTypes: true })) {
      const full = path.join(folder, entry.name);
      if (entry.isDirectory()) walk(full);
      if (entry.name !== "index.html") continue;
      const html = readFileSync(full, "utf8");
      if (!MARKS.some((ids) => ids.every((id) => html.includes(id)))) continue;
      if (/<meta\s+name="robots"\s+content="noindex/u.test(html)) continue;
      const page = `/${path.relative(DIST, path.dirname(full)).split(path.sep).join("/")}/`.replace("//", "/");
      const canonical = /<link\s+rel="canonical"\s+href="https?:\/\/[^/"]+([^"]*)"/u.exec(html)?.[1];
      if (canonical !== undefined && canonical !== page) continue;
      found.set(page, fingerprint(html));
    }
  };
  walk(dir);
  return found;
}

export function statedDates(): Record<string, PageDate> {
  if (!existsSync(PAGE_DATES)) return {};
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- the file is written by this script
  return JSON.parse(readFileSync(PAGE_DATES, "utf8")) as Record<string, PageDate>;
}

/** The stated dates that still date the words on the page. */
export function currentPageDates(): Map<string, string> {
  const stated = statedDates();
  return new Map([...writtenPages()].flatMap(([page, text]) => (stated[page]?.text === text ? [[page, stated[page].date]] : [])));
}

if (isEntryPoint(import.meta.url)) {
  const stated = statedDates();
  const today = new Date().toISOString().slice(0, 10);
  const next: Record<string, PageDate> = {};
  let changed = 0;
  for (const [page, text] of [...writtenPages()].toSorted(([a], [b]) => a.localeCompare(b))) {
    const known = stated[page];
    next[page] = known?.text === text ? known : { date: today, text };
    if (next[page] !== known) changed += 1;
  }
  writeFileSync(PAGE_DATES, `${JSON.stringify(next, null, 2)}\n`, "utf8");
  console.log(`page-dates.json: ${Object.keys(next).length} page(s), ${changed} dated ${today}.`);
}
