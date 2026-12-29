/** Inventory built pages locally; output is descriptive and never gates CI. */
import { createHash, randomUUID } from "node:crypto";
import { closeSync, constants, existsSync, openSync, readdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { decodeHTML } from "entities";

const ROOT = path.resolve(import.meta.dirname, "../..");
const DIST = path.join(ROOT, "frontend/dist");
const SITE = "https://farmsuccession.eu";

/** Resolve the ignored directory and reject a directory or input symlink that escapes it. */
export function privateInput(root: string, file: string): { directory: string; input: string } {
  const directory = path.join(realpathSync(root), "private");
  if (realpathSync(directory) !== directory) throw new Error("The ignored private/ directory must not be a symlink");
  const input = realpathSync(path.resolve(file));
  if (!input.startsWith(directory + path.sep)) throw new Error("Keep the private GSC file under the ignored private/ directory");
  return { directory, input };
}

/** Create a new private report without following a pre-existing output link or overwriting a report. */
export function writePrivateReport(directory: string, report: object): string {
  const file = path.join(directory, `index-audit-gsc-${randomUUID()}.json`);
  const fd = openSync(file, constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL | constants.O_NOFOLLOW, 0o600);
  try {
    writeFileSync(fd, JSON.stringify(report, null, 2) + "\n", "utf8");
  } finally {
    closeSync(fd);
  }
  return file;
}
type Page = { url: string; title: string; description: string; canonical: string; noindex: boolean; links: string[]; main: string };
const attr = (tag: string, name: string) => {
  const found = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, "iu").exec(tag);
  return decodeHTML(found?.[1] ?? found?.[2] ?? "");
};
const tags = (html: string, name: string) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "giu"))].map((x) => x[0]);
const withoutHidden = (html: string) => html.replaceAll(/<(script|style|svg|template)\b[^>]*>[\s\S]*?<\/\1>/giu, " ");
const clean = (html: string) =>
  decodeHTML(withoutHidden(html).replaceAll(/<[^>]*>/gu, " "))
    .replaceAll(/\s+/gu, " ")
    .trim();
const walk = (directory: string): string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(full) : entry.name === "index.html" ? [full] : [];
  });
export function readPage(url: string, html: string): Page {
  const metas = tags(html, "meta");
  const links = tags(html, "link");
  const title = clean(/<title\b[^>]*>([\s\S]*?)<\/title>/iu.exec(html)?.[1] ?? "");
  const description = attr(metas.find((x) => attr(x, "name").toLowerCase() === "description") ?? "", "content");
  const canonical = attr(links.find((x) => attr(x, "rel").toLowerCase().split(/\s+/u).includes("canonical")) ?? "", "href");
  const robots = attr(metas.find((x) => attr(x, "name").toLowerCase() === "robots") ?? "", "content");
  const main = clean(/<main\b[^>]*>([\s\S]*?)<\/main>/iu.exec(html)?.[1] ?? "");
  return {
    url,
    title,
    description,
    canonical,
    noindex: /(?:^|[,\s])noindex(?:$|[,\s])/iu.test(robots),
    links: tags(withoutHidden(html), "a")
      .map((x) => attr(x, "href"))
      .filter(Boolean),
    main,
  };
}
export function depths(edges: Map<string, Set<string>>, start = "/"): Map<string, number> {
  const distance = new Map([[start, 0]]);
  const queue = [start];
  for (let i = 0; i < queue.length; i++) {
    const current = queue[i]!;
    for (const next of edges.get(current) ?? [])
      if (!distance.has(next)) {
        distance.set(next, distance.get(current)! + 1);
        queue.push(next);
      }
  }
  return distance;
}
function groups(values: Map<string, string[]>): { value: string; pages: string[] }[] {
  return [...values].filter(([key, urls]) => key !== "" && urls.length > 1).map(([value, pages]) => ({ value, pages }));
}
function push(map: Map<string, string[]>, key: string, url: string) {
  map.set(key, [...(map.get(key) ?? []), url]);
}
/** Parse CSV or TSV, including quoted separators and line breaks. */
export function csvRows(input: string, separator = ","): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < input.length; i++) {
    const c = input[i]!;
    if (quoted && c === '"' && input[i + 1] === '"') {
      field += '"';
      i++;
    } else if (c === '"') quoted = !quoted;
    else if (!quoted && c === separator) {
      row.push(field);
      field = "";
    } else if (!quoted && (c === "\n" || c === "\r")) {
      if (c === "\r" && input[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += c;
  }
  if (quoted) throw new Error("Unclosed quoted CSV field");
  if (row.length || field) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}
/** Accept same-site URLs and site-relative paths from a private page export. */
export function gscPath(value: string, site: string): string | null {
  const trimmed = value.trim();
  if (!trimmed || trimmed.startsWith("//") || (!trimmed.startsWith("/") && !/^https?:\/\//iu.test(trimmed))) return null;
  try {
    const parsed = new URL(trimmed, site);
    return parsed.origin === site ? parsed.pathname : null;
  } catch {
    return null;
  }
}
/** Approximate candidate selection; the reported similarity is exact Jaccard over word trigrams. */
export function nearDuplicates(pages: { url: string; main: string }[]) {
  const entries = pages.flatMap((page) => {
    const words = page.main.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
    const shingles = new Set(words.slice(0, -2).map((_, index) => words.slice(index, index + 3).join(" ")));
    return shingles.size >= 80 ? [{ url: page.url, main: page.main, shingles }] : [];
  });
  const hash = (value: string) => {
    let result = 2166136261;
    for (const char of value) result = Math.imul(result ^ char.codePointAt(0)!, 16777619);
    return result >>> 0;
  };
  const buckets = new Map<number, number[]>();
  entries.forEach((entry, index) => {
    const anchors = [...new Set([...entry.shingles].map(hash))].toSorted((a, b) => a - b).slice(0, 8);
    for (const anchor of anchors) buckets.set(anchor, [...(buckets.get(anchor) ?? []), index]);
  });
  const pairs = new Set<string>();
  for (const bucket of buckets.values()) {
    // Generic templates must not cause quadratic work or dominate the candidate set.
    if (bucket.length > 100) continue;
    for (let i = 0; i < bucket.length; i++) for (let j = i + 1; j < bucket.length; j++) pairs.add(`${bucket[i]}:${bucket[j]}`);
  }
  return [...pairs].flatMap((key) => {
    const [left, right] = key.split(":").map(Number);
    const a = entries[left!]!,
      b = entries[right!]!;
    if (a.main === b.main) return [];
    const intersection = [...a.shingles].filter((word) => b.shingles.has(word)).length;
    const similarity = intersection / (a.shingles.size + b.shingles.size - intersection);
    return similarity >= 0.95 ? [{ pages: [a.url, b.url], similarity }] : [];
  });
}
async function main() {
  if (!existsSync(path.join(DIST, "sitemap.xml"))) throw new Error("Build the site before running the audit");
  const pages = walk(DIST).map((file) =>
    readPage(`/${path.relative(DIST, path.dirname(file)).split(path.sep).join("/")}/`.replace("//", "/"), readFileSync(file, "utf8")),
  );
  const byUrl = new Map(pages.map((page) => [page.url, page]));
  const incoming = new Map(pages.map((page) => [page.url, 0]));
  const edges = new Map<string, Set<string>>();
  const broken: { from: string; to: string }[] = [];
  const parameters = new Map<string, number>();
  const titles = new Map<string, string[]>();
  const descriptions = new Map<string, string[]>();
  const contents = new Map<string, string[]>();
  for (const page of pages) {
    push(titles, page.title, page.url);
    push(descriptions, page.description, page.url);
    if (page.main.length >= 200) push(contents, createHash("sha256").update(page.main).digest("hex"), page.url);
    const out = new Set<string>();
    edges.set(page.url, out);
    for (const href of page.links) {
      let url: URL;
      try {
        url = new URL(href, SITE + page.url);
      } catch {
        continue;
      }
      if (url.origin !== SITE) continue;
      for (const key of url.searchParams.keys()) parameters.set(key, (parameters.get(key) ?? 0) + 1);
      let target: string;
      try {
        target = decodeURIComponent(url.pathname);
      } catch {
        broken.push({ from: page.url, to: url.pathname });
        continue;
      }
      if (!target.startsWith("/") || target.includes("\0")) continue;
      const candidate = target.endsWith("/") ? target : `${target}/`;
      if (byUrl.has(candidate)) {
        if (!out.has(candidate) && candidate !== page.url) incoming.set(candidate, (incoming.get(candidate) ?? 0) + 1);
        out.add(candidate);
      } else {
        const local = path.resolve(DIST, `.${target}`);
        if ((!local.startsWith(DIST + path.sep) && local !== DIST) || !existsSync(local)) broken.push({ from: page.url, to: target });
      }
    }
  }
  const listed = new Set(
    [...readFileSync(path.join(DIST, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/gu)].map((x) => decodeHTML(x[1]!)),
  );
  const indexable = (p: Page) => !p.noindex && p.url !== "/404/" && (!p.canonical || p.canonical === SITE + p.url);
  const distance = depths(edges);
  const technical = {
    broken,
    missingFromSitemap: pages.filter((p) => indexable(p) && !listed.has(SITE + p.url)).map((p) => p.url),
    invalidSitemap: [...listed].filter((u) => {
      const p = byUrl.get(u.startsWith(SITE) ? u.slice(SITE.length) : "");
      return !p || !indexable(p);
    }),
    canonical: pages
      .filter((p) => !p.canonical || !p.canonical.startsWith(SITE + "/") || !byUrl.has(p.canonical.slice(SITE.length)))
      .map((p) => ({ page: p.url, canonical: p.canonical })),
  };
  Object.assign(globalThis, { __REPOSITORY_ROOT__: ROOT });
  const { territoriesOf, view, pageOf } = await import("../src/lib/corpus.ts");
  const territory = territoriesOf().map((place) => {
    const entries = view(place).resources;
    return {
      url: pageOf(place.layer),
      own: entries.filter((entry) => !entry.inherited).length,
      inherited: entries.filter((entry) => entry.inherited).length,
    };
  });
  const warnings = {
    noIncoming: pages.filter((p) => p.url !== "/" && (incoming.get(p.url) ?? 0) === 0).map((p) => p.url),
    unreachable: pages.filter((p) => !distance.has(p.url)).map((p) => p.url),
    duplicateTitles: groups(titles),
    duplicateDescriptions: groups(descriptions),
    identicalMain: groups(contents).map(({ pages }) => pages),
    nearlyIdenticalMain: nearDuplicates(pages.filter(indexable)),
    parameters: Object.fromEntries(parameters),
    territoriesWithoutOwn: territory.filter((item) => item.own === 0),
    territory,
  };
  const option = process.argv.indexOf("--gsc");
  let gsc: { matched: object[]; unmatched: number } | undefined;
  let privateDirectory: string | undefined;
  if (option !== -1) {
    const file = process.argv[option + 1];
    if (!file) throw new Error("--gsc needs a CSV or TSV file");
    const resolved = privateInput(ROOT, file);
    privateDirectory = resolved.directory;
    const input = readFileSync(resolved.input, "utf8");
    const rows = csvRows(input, input.split(/\r?\n/u, 1)[0]?.includes("\t") ? "\t" : ",");
    const header = (rows.shift() ?? []).map((value) => value.trim().replace(/^\uFEFF/u, ""));
    const column = header.findIndex((value) => /^(top pages|page|pages|páginas principales|página|url)$/iu.test(value));
    if (column < 0) throw new Error("GSC file requires a page URL column");
    const metrics = header
      .map((name, index) => ({ name, index }))
      .filter(({ name }) => /^(clicks|clics|impressions|impresiones|ctr|position|posición)$/iu.test(name));
    const dimensions = header.map((name, index) => ({ name, index })).filter(({ name }) => /^(cohort|group)$/iu.test(name));
    const counts = new Map(territory.map((item) => [item.url, item]));
    const matched: object[] = [];
    let unmatched = 0;
    for (const row of rows) {
      if (!row[column]) continue;
      const page = gscPath(row[column]!, SITE);
      if (!page || !byUrl.has(page)) {
        unmatched++;
        continue;
      }
      matched.push({
        page,
        incoming: incoming.get(page),
        depth: distance.get(page) ?? null,
        territory: counts.get(page) ?? null,
        metrics: Object.fromEntries(metrics.map(({ name, index }) => [name, row[index] ?? ""])),
        dimensions: Object.fromEntries(dimensions.map(({ name, index }) => [name, row[index] ?? ""])),
      });
    }
    gsc = { matched, unmatched };
  }
  const publicReport = { pages: pages.length, sitemap: listed.size, depths: Object.fromEntries(distance), technical, warnings };
  const privateReport = gsc && privateDirectory ? writePrivateReport(privateDirectory, { ...publicReport, gsc }) : undefined;
  console.log(
    JSON.stringify({ ...publicReport, ...(privateReport ? { privateReport: path.relative(ROOT, privateReport) } : {}) }, null, 2),
  );
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) await main();
