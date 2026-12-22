/**
 * Which edition the site publishes: `data/current-edition.json`.
 *
 * The edition a reader sees used to be whichever folder under `data/editions/` was newest. That made
 * preparing the next edition unsafe: the first file of it to land on `develop` would have turned the
 * site into that one file, and the next release would have published it. Declaring the current edition
 * in one line separates two things that were one: an edition being *written* (any folder, any state)
 * and an edition being *published* (the one this file names). Moving to the next edition is then a
 * single, reviewable change, and the rules below say what has to be true on the day it is made.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { EDITIONS_DIR, listEditionFiles } from "./editions.ts";
import { errorMessage } from "./errors.ts";
import { ROOT } from "./paths.ts";

export const CURRENT_EDITION_PATH = path.join(ROOT, "data", "current-edition.json");
export const ARCHIVES_PATH = path.join(ROOT, "frontend", "archives.json");
const CITATION_PATH = path.join(ROOT, "CITATION.md");

const YEAR = /^[0-9]{4}$/u;

function readObject(file: string): Record<string, unknown> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(file, "utf8"));
  } catch (error) {
    throw new Error(`${path.relative(ROOT, file)} cannot be read: ${errorMessage(error)}`, { cause: error });
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error(`${path.relative(ROOT, file)} must hold a JSON object`);
  }
  return Object.fromEntries(Object.entries(parsed));
}

/** The edition `data/current-edition.json` declares. A file that cannot say one is an error, never a default. */
export function readCurrentEdition(file = CURRENT_EDITION_PATH): string {
  const { edition } = readObject(file);
  if (typeof edition !== "string" || !YEAR.test(edition)) {
    throw new Error(`${path.relative(ROOT, file)} must be {"edition": "<four-digit year>"}`);
  }
  return edition;
}

/** The editions listed in `frontend/archives.json`: frozen under `/<edition>/` instead of published at the site's addresses. */
export function readArchivedEditions(file = ARCHIVES_PATH): string[] {
  const { archives } = readObject(file);
  if (!Array.isArray(archives)) throw new Error(`${path.relative(ROOT, file)} must hold an "archives" list`);
  return archives.map((entry: unknown) => {
    const edition = typeof entry === "object" && entry !== null ? Object.fromEntries(Object.entries(entry)).edition : undefined;
    if (typeof edition !== "string") throw new Error(`${path.relative(ROOT, file)} lists an archive with no edition`);
    return edition;
  });
}

export type CurrentEditionFacts = {
  /** What `data/current-edition.json` says. */
  declared: string;
  /** The editions that have at least one file under `data/editions/`, whatever state they are in. */
  held: readonly string[];
  /** Whether the declared edition has its European file, which is the home page of the site. */
  hasEuropeanFile: boolean;
  /** The editions `frontend/archives.json` freezes. */
  archived: readonly string[];
  /** The edition `CITATION.md` tells a reader to cite, or null when its title does not say one. */
  cited: string | null;
};

/**
 * What has to be true for the site to publish `declared`, as the problems that are not. An edition
 * newer than the declared one is allowed and is the whole point: it is being prepared, the site does
 * not show it, and the gate still checks every file of it like any other.
 */
export function currentEditionProblems(facts: CurrentEditionFacts): string[] {
  const { declared, held, hasEuropeanFile, archived, cited } = facts;
  if (!held.includes(declared)) {
    return [`data/current-edition.json declares ${declared} but data/editions/${declared} holds no file: the site would publish nothing`];
  }
  const problems: string[] = [];
  if (!hasEuropeanFile) {
    problems.push(
      `data/editions/${declared}/eu.json is missing: the home page of the site is the European layer, so ${declared} cannot be published`,
    );
  }
  for (const year of held.filter((edition) => edition < declared)) {
    if (!archived.includes(year)) {
      problems.push(
        `${year} is older than the current edition ${declared} and is not listed in frontend/archives.json: ` +
          `its pages would disappear from the site the day ${declared} is published (decisions/038). ` +
          `List it with the last release tag that published it`,
      );
    }
  }
  for (const year of archived.filter((edition) => edition >= declared)) {
    problems.push(
      `frontend/archives.json freezes ${year}, which is not older than the current edition ${declared}: ` +
        `an edition that is published, or still being prepared, is not an archive`,
    );
  }
  if (cited !== declared) {
    problems.push(
      `CITATION.md tells readers to cite the ${cited ?? "(no edition named)"} edition but the site publishes ${declared}: ` +
        `a citation that names another edition sends a reader to data the site no longer shows. ` +
        `Rewrite it with the edition's commit when ${declared} is published (npm run checksums:edition -- ${declared})`,
    );
  }
  return problems;
}

/** The edition CITATION.md's title asks a reader to cite: `# Cite the <year> edition`. */
export function citedEdition(markdown: string): string | null {
  return /^# Cite the ([0-9]{4}) edition\s*$/mu.exec(markdown)?.[1] ?? null;
}

/** The problems of this repository, read from its own files. */
export function currentEditionProblemsOfRepository(editionsDir = EDITIONS_DIR): string[] {
  const declared = readCurrentEdition();
  const held = [...new Set(listEditionFiles(editionsDir).map((file) => file.slice(0, 4)))].toSorted();
  const hasEuropeanFile = existsSync(path.join(editionsDir, declared, "eu.json"));
  const cited = citedEdition(readFileSync(CITATION_PATH, "utf8"));
  return currentEditionProblems({ declared, held, hasEuropeanFile, archived: readArchivedEditions(), cited });
}
