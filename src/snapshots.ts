import path from "node:path";

import { errorMessage } from "./errors.ts";
import { listJsonFiles, readJson } from "./json-files.ts";
import type { Layer } from "./layers.ts";
import { ROOT } from "./paths.ts";
import { compileDefinition } from "./schema.ts";
import type { Snapshot } from "./types/snapshot.ts";

export type {
  Call,
  ContactPoint,
  CountrySnapshot,
  Snapshot,
  EuSnapshot,
  HubSnapshot,
  Metric,
  NewsItem,
  RegionalSnapshot,
  Resource,
  Source,
} from "./types/snapshot.ts";

export const DATA_DIR = path.join(ROOT, "data");

export type SchemaId = Snapshot["schemaId"];
export type LoadedSnapshot = { file: string; data: Snapshot };
export type LoadProblem = { file: string; message: string };

/** What a file's location says it must contain. */
export type ExpectedIdentity = { schemaId: SchemaId; country?: string; hub?: string; region?: string };

/** The `$defs` entry of the edition schema that describes each kind of snapshot. */
const DEFINITION_BY_SCHEMA_ID: Record<SchemaId, string> = {
  "eu-snapshot": "euSnapshot",
  "country-snapshot": "countrySnapshot",
  "hub-snapshot": "hubSnapshot",
  "regional-snapshot": "regionalSnapshot",
};

/**
 * The identity a snapshot must carry, read from its path relative to `data`: `eu.json`,
 * `countries/<iso>.json`, `hubs/<iso>/<hub>.json` or `regions/<iso>/<region>.json`. Anything else is not a
 * snapshot, and saying so is how a stray file is reported rather than silently ignored.
 */
export function identityFromPath(relativePath: string): ExpectedIdentity | null {
  const rest = relativePath.split(/[\\/]/);
  const [first, second, third] = rest;
  if (rest.length === 1 && first === "eu.json") return { schemaId: "eu-snapshot" };
  if (rest.length === 2 && first === "countries" && second && /^[a-z]{2}\.json$/.test(second)) {
    return { schemaId: "country-snapshot", country: second.slice(0, 2).toUpperCase() };
  }
  if (rest.length === 3 && first === "hubs" && second && /^[a-z]{2}$/.test(second) && third?.endsWith(".json")) {
    return { schemaId: "hub-snapshot", country: second.toUpperCase(), hub: third.slice(0, -".json".length) };
  }
  if (rest.length === 3 && first === "regions" && second && /^[a-z]{2}$/.test(second) && third?.endsWith(".json")) {
    return { schemaId: "regional-snapshot", country: second.toUpperCase(), region: third.slice(0, -".json".length) };
  }
  return null;
}

/** Where the file of one layer belongs under `data`: the inverse of `identityFromPath`. */
export function snapshotPathFor(layer: Layer): string {
  if (layer.level === "EU") return "eu.json";
  const iso = layer.country.toLowerCase();
  if (layer.level === "COUNTRY") return `countries/${iso}.json`;
  if (layer.level === "HUB") return `hubs/${iso}/${layer.hub}.json`;
  return `regions/${iso}/${layer.region}.json`;
}

/** Every JSON file under `data` but the territory catalogue, so a stray file is reported rather than ignored. */
export function listSnapshotFiles(dataDir = DATA_DIR): string[] {
  return listJsonFiles(dataDir).filter((file) => file !== "territories.json");
}

export function readSnapshot(relativePath: string, dataDir = DATA_DIR): unknown {
  return readJson(dataDir, relativePath);
}

/**
 * Loads the files that parse and pass the schema. Every other file comes back as a problem with its
 * reason, never silently skipped: a file nobody can read is the one most likely to hide a mistake.
 *
 * Each file is checked against the snapshot kind its own location implies, so the errors describe that
 * shape instead of listing what is wrong with all four kinds at once.
 */
export function loadSnapshots(options: { dataDir?: string; filter?: string } = {}): {
  snapshots: LoadedSnapshot[];
  problems: LoadProblem[];
} {
  const dataDir = options.dataDir ?? DATA_DIR;
  const snapshots: LoadedSnapshot[] = [];
  const problems: LoadProblem[] = [];
  const files = listSnapshotFiles(dataDir).filter((name) => !options.filter || name.includes(options.filter));

  for (const file of files) {
    const expected = identityFromPath(file);
    if (!expected) {
      problems.push({ file, message: "is not in a place the layout defines, so nothing can be expected of it" });
      continue;
    }
    let data: unknown;
    try {
      data = readSnapshot(file, dataDir);
    } catch (error) {
      problems.push({ file, message: errorMessage(error) });
      continue;
    }
    const schema = compileDefinition<Snapshot>("schema/snapshot.schema.json", DEFINITION_BY_SCHEMA_ID[expected.schemaId]);
    if (schema.accepts(data)) snapshots.push({ file, data });
    else problems.push(...schema.errors(data).map((message) => ({ file, message })));
  }
  return { snapshots, problems };
}

/** The country of a snapshot, or undefined for the EU layer. */
export function snapshotCountry(snapshot: Snapshot): string | undefined {
  return snapshot.schemaId === "eu-snapshot" ? undefined : snapshot.country;
}

/** The region slug of a regional snapshot, or undefined for every wider layer. */
export function snapshotRegion(snapshot: Snapshot): string | undefined {
  return snapshot.schemaId === "regional-snapshot" ? snapshot.region : undefined;
}

/** The hub slug of a hub snapshot, or undefined for every other layer. */
export function snapshotHub(snapshot: Snapshot): string | undefined {
  return snapshot.schemaId === "hub-snapshot" ? snapshot.hub : undefined;
}

/**
 * The scope levels a resource may declare in each kind of file. A resource wider than its file
 * belongs in the wider file, where every territory below inherits it once instead of each repeating
 * it; a resource narrower than its file needs the narrower file, or readers of a sibling territory
 * would be shown something that does not apply to them.
 */
export const SCOPE_LEVELS_BY_SNAPSHOT: Record<SchemaId, readonly string[]> = {
  "eu-snapshot": ["EU"],
  // A country file also holds a service its provider runs for one part of the country only.
  "country-snapshot": ["NATIONAL", "SUBREGIONAL"],
  "hub-snapshot": ["REGIONAL"],
  "regional-snapshot": ["REGIONAL", "SUBREGIONAL", "LOCAL"],
};
