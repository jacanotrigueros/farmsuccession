/**
 * `npm run check:territories -- changed | all | <territory>...`: `check:territory` over several
 * territories, run by `.github/workflows/sources.yml`. `changed` takes the data files committed in the
 * last eight days. Every territory is checked even after one fails, and any failure fails the run.
 */
import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";

import { installedRenderer } from "../src/check-sources.ts";
import { checkTerritory } from "../src/check-territory.ts";
import { isEntryPoint, ROOT, runMain } from "../src/paths.ts";
import { listSnapshotFiles } from "../src/snapshots.ts";
import { installIntermediates } from "../src/sources/tls.ts";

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

if (isEntryPoint(import.meta.url)) {
  runMain(async () => {
    const args = process.argv
      .slice(2)
      .flatMap((arg) => arg.split(/\s+/u))
      .filter(Boolean);
    if (args.length === 0) {
      console.error("usage: npm run check:territories -- changed | all | <territory>...");
      return 2;
    }
    const specs = selectSpecs(args, listSnapshotFiles(), changedFiles);
    for (const intermediate of installIntermediates()) {
      console.log(`trusting intermediate "${intermediate.subject}" for ${intermediate.servedIncompleteBy.join(", ")}`);
    }
    const failed: string[] = [];
    for (const territory of specs) {
      try {
        // oxlint-disable-next-line no-await-in-loop -- one territory at a time, so no host is read by two at once
        const result = await checkTerritory({ territory, render: installedRenderer() });
        if (!result.passed) failed.push(territory);
      } catch (error) {
        console.error(error);
        failed.push(territory);
      }
    }
    const summary = `check:territories: ${specs.length} checked, ${failed.length} failed${failed.length ? `: ${failed.join(", ")}` : ""}`;
    console.log(summary);
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${summary}\n`);
    return failed.length === 0 ? 0 : 1;
  });
}
