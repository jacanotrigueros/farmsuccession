/**
 * The side-by-side readings of two ways of leaving a farm, one file per country and edition.
 *
 * They sit beside the edition files rather than inside them: an edition file documents what exists, with
 * one source per resource, while a comparison is a reading across rules (a civil code, a tax law, a
 * payments regulation) that no single resource owns. The shape is `schema/exit-comparison.schema.json`;
 * what it cannot say is `validate-comparison.ts`.
 *
 * A file that cannot be read comes back as a problem with its reason, never silently skipped, for the
 * same reason the edition loader does it: the file nobody can read is the one most likely to hide a mistake.
 */
import { existsSync } from "node:fs";
import path from "node:path";

import { errorMessage } from "./errors.ts";
import { listJsonFiles, readJson } from "./json-files.ts";
import { ROOT } from "./paths.ts";
import { compileSchema } from "./schema.ts";
import type { ExitComparison } from "./types/exit-comparison.ts";

export type {
  EvidenceRef,
  ExitCell,
  ExitComparison,
  ExitDimension,
  ExitLimit,
  ExitRow,
  ExitSource,
  ExitStatement,
  EvidenceState,
  StatementKind,
} from "./types/exit-comparison.ts";

export const COMPARISONS_DIR = path.join(ROOT, "data/comparisons");

export type LoadedComparison = { file: string; data: ExitComparison };
export type ComparisonProblem = { file: string; message: string };

/** The seven dimensions in the order a reader meets them. The schema allows exactly these, once each. */
export const DIMENSION_ORDER = [
  "TRANSFER_OBJECT",
  "RECIPIENT",
  "TIMING",
  "FORMALITIES",
  "PUBLIC_SUPPORT",
  "TAX_ORIENTATION",
  "RISKS",
] as const;

/** What a file's location says it contains: `<year>/<iso>.json`, and nothing else. */
export function identityFromPath(relativePath: string): { edition: string; country: string } | null {
  const match = /^(\d{4})\/([a-z]{2})\.json$/.exec(relativePath.split(path.sep).join("/"));
  return match?.[1] && match[2] ? { edition: match[1], country: match[2].toUpperCase() } : null;
}

export function listComparisonFiles(dir = COMPARISONS_DIR, edition?: string): string[] {
  // A repository with no comparisons yet has no directory, which is not an error. A directory that exists
  // and cannot be listed is, and `listJsonFiles` names it.
  return existsSync(dir) ? listJsonFiles(dir, edition) : [];
}

/** Loads every comparison that parses and passes the schema, and reports every other file with its reason. */
export function loadComparisons(options: { dir?: string; edition?: string } = {}): {
  comparisons: LoadedComparison[];
  problems: ComparisonProblem[];
} {
  const dir = options.dir ?? COMPARISONS_DIR;
  const schema = compileSchema<ExitComparison>("schema/exit-comparison.schema.json");
  const comparisons: LoadedComparison[] = [];
  const problems: ComparisonProblem[] = [];
  for (const file of listComparisonFiles(dir, options.edition)) {
    if (!identityFromPath(file)) {
      problems.push({ file, message: "is not at `<edition>/<iso>.json`, the only place a comparison can live" });
      continue;
    }
    let data: unknown;
    try {
      data = readJson(dir, file);
    } catch (error) {
      problems.push({ file, message: errorMessage(error) });
      continue;
    }
    if (schema.accepts(data)) comparisons.push({ file, data });
    else problems.push(...schema.errors(data).map((message) => ({ file, message })));
  }
  return { comparisons, problems };
}
