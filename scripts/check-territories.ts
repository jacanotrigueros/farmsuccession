/**
 * `npm run check:territories -- changed | all | <territory>...`: `check:territory` over several
 * territories, run by `.github/workflows/sources.yml`. `changed` takes the data files committed in the
 * last eight days. Every territory is checked even after one fails, and any failure fails the run.
 *
 * An instrument a region has not answered is listed as pending and does not fail this run; everything
 * else the gate refuses still does. With `--offline --against <commit>` it applies the whole gate,
 * without the network, to the territories changed since that commit, which is what a pull request runs.
 *
 * With `--plan` it checks nothing: it splits those territories into shards, whole countries each, for
 * the workflow to run side by side.
 */
import { execFileSync } from "node:child_process";
import { appendFileSync, existsSync, readFileSync } from "node:fs";

import { installedRenderer } from "../src/check-sources.ts";
import { briefOf, layerFromBriefPath, loadBriefs, orphanInstrumentChecks, unansweredInstruments } from "../src/briefs.ts";
import { checkTerritory, checkTerritoryOffline } from "../src/check-territory.ts";
import { describeUnread, loadReadingRoutes } from "../src/reading-routes.ts";
import { isEntryPoint, ROOT, runMain } from "../src/paths.ts";
import { listSnapshotFiles } from "../src/snapshots.ts";
import { installIntermediates } from "../src/sources/tls.ts";
import { validateData } from "../src/validate.ts";

/** The name `check:territory` knows a data file by, such as `es/galicia` for `regions/es/galicia.json`. */
export function specOf(file: string): string {
  const [layer, iso, slug] = file.replace(/\.json$/u, "").split("/");
  if (layer === "eu") return "eu";
  if (layer === "countries" && iso) return iso;
  if ((layer === "regions" || layer === "hubs") && iso && slug) return `${iso}/${slug}`;
  throw new Error(`"${file}" is not a territory data file`);
}

/** The data files git saw committed in the last eight days, a week and the day a late run needs. */
function changedFiles(): string[] {
  const log = execFileSync("git", ["log", "--since=8.days", "--name-only", "--pretty=format:", "--", "data"], {
    cwd: ROOT,
    encoding: "utf8",
  });
  return [...new Set(log.split("\n"))].map((line) => line.replace(/^data\//u, ""));
}

/** `all`, `changed` or territories as `check:territory` takes them. A deleted data file is left out. */
export function selectSpecs(args: readonly string[], files: readonly string[], changed: () => readonly string[]): string[] {
  if (args.length === 1 && args[0] === "all") return files.map(specOf);
  if (args.length === 1 && args[0] === "changed") {
    const recent = new Set(changed());
    return files.filter((file) => recent.has(file)).map(specOf);
  }
  return [...args];
}

/** How many shards run side by side, under the twenty jobs GitHub runs at once on a free account. */
export const SHARDS = 8;

export interface Shard {
  name: string;
  territories: string;
}

/**
 * Splits territories into at most `count` shards of similar weight. A country is never split, so the
 * pause between two requests to one host still holds.
 */
export function planShards(specs: readonly string[], weight: (spec: string) => number, count = SHARDS): Shard[] {
  const countries = new Map<string, { specs: string[]; weight: number }>();
  for (const spec of specs) {
    const code = spec.split("/")[0] ?? spec;
    const country = countries.get(code) ?? { specs: [], weight: 0 };
    country.specs.push(spec);
    country.weight += weight(spec);
    countries.set(code, country);
  }
  const bins = Array.from({ length: Math.min(count, countries.size) }, () => ({
    codes: [] as string[],
    specs: [] as string[],
    weight: 0,
  }));
  for (const [code, country] of [...countries].toSorted(([, a], [, b]) => b.weight - a.weight)) {
    const bin = bins.reduce((lightest, next) => (next.weight < lightest.weight ? next : lightest));
    bin.codes.push(code);
    bin.specs.push(...country.specs);
    bin.weight += country.weight;
  }
  return bins.map((bin) => ({ name: bin.codes.join(" "), territories: bin.specs.join(" ") }));
}

/** How many pages a data file cites, which is what a check of it spends its time on. */
function citedPages(file: string): number {
  return new Set(readFileSync(`${ROOT}/data/${file}`, "utf8").match(/"url":\s*"[^"]+"/gu)).size;
}

const git = (args: readonly string[]): string => execFileSync("git", args, { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 });

/** The territories whose data file or brief is among these repository paths. */
export function touchedSpecs(paths: readonly string[], files: readonly string[]): string[] {
  const known = new Set(files.map(specOf));
  const touched = paths.flatMap((file) => {
    if (file.startsWith("data/")) return files.includes(file.slice(5)) ? [specOf(file.slice(5))] : [];
    if (!file.startsWith("research/") || !file.endsWith(".json")) return [];
    const layer = layerFromBriefPath(file.slice("research/".length));
    if (!layer) return [];
    if (layer.level === "EU") return ["eu"];
    if (layer.level === "COUNTRY") return [layer.country.toLowerCase()];
    return [`${layer.country.toLowerCase()}/${layer.level === "HUB" ? layer.hub : layer.region}`];
  });
  return [...new Set(touched)].filter((spec) => known.has(spec));
}

/** A brief's expected instruments as text, so two versions of the list can be compared. */
function expected(text: string): string {
  const brief: unknown = JSON.parse(text);
  return JSON.stringify(typeof brief === "object" && brief !== null && "expectedInstruments" in brief ? brief.expectedInstruments : []);
}

/** The countries whose list of expected instruments is not the one at `base`. */
function countriesWithNewInstruments(base: string, paths: readonly string[]): string[] {
  return paths.flatMap((file) => {
    const layer = file.startsWith("research/") ? layerFromBriefPath(file.slice("research/".length)) : null;
    if (layer?.level !== "COUNTRY") return [];
    const before = git(["ls-tree", "--name-only", base, "--", file]).trim() ? expected(git(["show", `${base}:${file}`])) : "[]";
    const after = existsSync(`${ROOT}/${file}`) ? expected(readFileSync(`${ROOT}/${file}`, "utf8")) : "[]";
    return before === after ? [] : [layer.country];
  });
}

/** The strict gate without the network over what changed since `base`; returns the exit code. */
function checkAgainst(base: string): number {
  const paths = git(["diff", "--name-only", `${base}...HEAD`, "--", "data", "research"])
    .split("\n")
    .filter(Boolean);
  const specs = touchedSpecs(paths, listSnapshotFiles());
  const validation = validateData({});
  const failed = new Set<string>();
  for (const territory of specs) {
    const result = checkTerritoryOffline({ territory, validation });
    const problems = [...result.problems, ...result.unanswered];
    for (const problem of problems) console.error(`problem  ${problem}`);
    if (problems.length > 0) failed.add(territory);
  }
  // A change of a country's instruments reaches regions this change never opened.
  const { briefs } = loadBriefs();
  for (const iso of countriesWithNewInstruments(base, paths)) {
    const country = briefOf(briefs, { level: "COUNTRY", country: iso });
    for (const { brief } of briefs) {
      const layer = brief.territory;
      if (layer.level !== "REGION" || layer.country !== iso) continue;
      const territory = `${iso.toLowerCase()}/${layer.region}`;
      for (const problem of orphanInstrumentChecks(brief, country)) {
        console.error(`problem  ${territory}: ${problem}`);
        failed.add(territory);
      }
      if (!specs.includes(territory))
        for (const owed of unansweredInstruments(brief, country)) console.log(`pending  ${territory}: ${owed}`);
    }
  }
  console.log(
    `check:territories --offline: ${specs.length} touched, ${failed.size} failed${failed.size ? `: ${[...failed].join(", ")}` : ""}`,
  );
  return failed.size === 0 ? 0 : 1;
}

if (isEntryPoint(import.meta.url)) {
  runMain(async () => {
    const args = process.argv
      .slice(2)
      .flatMap((arg) => arg.split(/\s+/u))
      .filter(Boolean);
    if (args[0] === "--offline" && args[1] === "--against" && args[2]) return checkAgainst(args[2]);
    const plan = args[0] === "--plan";
    if (plan) args.shift();
    if (args.length === 0) {
      console.error("usage: npm run check:territories -- [--plan] changed | all | <territory>...");
      return 2;
    }
    const files = listSnapshotFiles();
    const specs = selectSpecs(args, files, changedFiles);
    if (plan) {
      const weights = new Map(files.map((file) => [specOf(file), citedPages(file)]));
      const shards = JSON.stringify(planShards(specs, (spec) => weights.get(spec) ?? 0));
      console.log(shards);
      if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `shards=${shards}\n`);
      return 0;
    }
    for (const intermediate of installIntermediates()) {
      console.log(`trusting intermediate "${intermediate.subject}" for ${intermediate.servedIncompleteBy.join(", ")}`);
    }
    const failed: string[] = [];
    const pending: string[] = [];
    const unread = new Set<string>();
    for (const territory of specs) {
      try {
        // oxlint-disable-next-line no-await-in-loop -- one territory at a time, so no host is read by two at once
        const result = await checkTerritory({ territory, render: installedRenderer(), unanswered: "list" });
        if (result.pending.length > 0) pending.push(territory);
        for (const url of result.unread) unread.add(url);
        if (!result.passed) failed.push(territory);
      } catch (error) {
        console.error(error);
        failed.push(territory);
      }
    }
    const routes = loadReadingRoutes();
    const today = new Date().toISOString().slice(0, 10);
    const summary = [
      `check:territories: ${specs.length} checked, ${failed.length} failed${failed.length ? `: ${failed.join(", ")}` : ""}`,
      `pending research (does not fail): ${pending.length}${pending.length ? `: ${pending.join(", ")}` : ""}`,
      `not read (does not fail): ${unread.size}`,
      ...[...unread].toSorted().map((url) => `- ${describeUnread(url, routes, today)}`),
    ].join("\n");
    console.log(summary);
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${summary}\n`);
    return failed.length === 0 ? 0 : 1;
  });
}
