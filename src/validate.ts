/**
 * The offline gate: `npm run validate`.
 *
 * It checks the territorial catalogue, every edition file against its schema, the rules one file has to
 * satisfy on its own and the rules that span one edition, and then every research brief against its own
 * schema and against the editions it claims to have produced. Nothing here reaches the network, so it is
 * the check that runs before every commit; the live checks on sources and links are separate commands,
 * because a portal being down is not a reason to refuse a commit.
 *
 * An error means something cannot be true and the exit code is 1. A warning asks a person to look and
 * does not fail. A review is a suspected duplicate only a person can judge and does not fail either.
 *
 * It says how many files it checked, so a run over nothing cannot read as a clean run.
 */
import { checkBrief, listBriefFiles, loadBriefs, RESEARCH_DIR } from "./briefs.ts";
import { DATA_DIR, listSnapshotFiles, loadSnapshots } from "./snapshots.ts";
import { damageInFile, damageInTree, type JsonDamage } from "./json-damage.ts";
import { isEntryPoint, runMain } from "./paths.ts";
import { checkPromptVersion, knownPromptVersions } from "./prompt-version.ts";
import { actionAddressesIn, addressesIn, loadSourceTerms, readingFor, refuses, refusesActionLink } from "./source-terms.ts";
import { loadTerritories, TERRITORIES_PATH } from "./territories.ts";
import { checkAcrossFiles, checkSemantics, type Finding } from "./validate-snapshot.ts";

export type ValidationResult = { files: number; briefs: number; errors: Finding[]; warnings: Finding[]; reviews: Finding[] };

/** A brief is reported by its path in the repository, so a finding says which file to open. */
const briefLabel = (file: string): string => `research/${file}`;

/**
 * `dataDir`, `researchDir`, `territoriesFile` and `today` default to the repository and the clock,
 * and are parameters so a test can run the whole gate over a fictional territory on a day of its choosing.
 */
export function validateData(
  options: { dataDir?: string; researchDir?: string; territoriesFile?: string; today?: string } = {},
): ValidationResult {
  const dataDir = options.dataDir ?? DATA_DIR;
  const researchDir = options.researchDir ?? RESEARCH_DIR;
  const territoriesFile = options.territoriesFile ?? TERRITORIES_PATH;
  const today = options.today ?? new Date().toISOString().slice(0, 10);
  const territories = loadTerritories(territoriesFile);

  const errors: Finding[] = [];
  const warnings: Finding[] = [];
  const reviews: Finding[] = [];

  // Damage the parser hides, before anything is read as data: a duplicated key loses the value written
  // first, and a file with a pasted fragment appended still describes a territory somebody researched.
  const reportDamage = (damage: JsonDamage, label = damage.file): void => {
    const where = damage.line === undefined ? "" : ` (line ${damage.line})`;
    errors.push({ file: label, message: `[${damage.type}]${where} ${damage.message}` });
  };
  for (const damage of damageInTree(dataDir)) reportDamage(damage);
  for (const damage of damageInTree(researchDir)) reportDamage(damage, briefLabel(damage.file));
  for (const damage of damageInFile(territoriesFile, "data/territories.json")) reportDamage(damage);

  const { snapshots, problems } = loadSnapshots({ dataDir });
  errors.push(...problems);

  /*
   * A source this project may not quote must not reach a published page.
   *
   * The same rule has tests, and a test is not what stands between a refused host and a deployment:
   * the publish workflow runs this validator and nothing else. `config/source-terms.json` holds one
   * reading per host, and a record is refused when either use it makes — quoting the page, or sending
   * a reader to it — was read as not permitted, or was never read at all.
   */
  const terms = loadSourceTerms();
  for (const snapshot of snapshots) {
    for (const url of addressesIn(snapshot.data)) {
      const reading = refuses(terms, url);
      if (reading === null) continue;
      errors.push({
        file: snapshot.file,
        message:
          `cites ${url}: config/source-terms.json records that ${reading.host} does not permit this use ` +
          `(quote ${reading.uses.quote}, link ${reading.uses.link}, read ${reading.readOn}). ` +
          "Withdraw the record and leave its lead in the brief as NOT_PUBLISHABLE, so the next pass does not find it again.",
      });
    }
  }

  // Action targets are linked but not quoted. They still require a terms reading and a permitted
  // link (or a genuinely unreserved notice); the evidence source remains subject to both uses above.
  for (const snapshot of snapshots) {
    for (const url of actionAddressesIn(snapshot.data)) {
      const reading = readingFor(terms, url);
      if (reading === null) errors.push({ file: snapshot.file, message: `action ${url}: no source-terms reading for the destination` });
      else if (refusesActionLink(terms, url))
        errors.push({ file: snapshot.file, message: `action ${url}: the destination does not permit linking` });
    }
  }

  const known = knownPromptVersions();
  for (const snapshot of snapshots) {
    const report = checkSemantics(snapshot.file, snapshot.data, territories, today);
    errors.push(...report.errors);
    errors.push(...checkPromptVersion(snapshot.data, known).map((message) => ({ file: snapshot.file, message })));
    warnings.push(...report.warnings);
  }

  const across = checkAcrossFiles(snapshots, territories);
  errors.push(...across.errors);
  warnings.push(...across.warnings);
  reviews.push(...across.reviews);

  const loaded = loadBriefs(researchDir);
  errors.push(...loaded.problems.map(({ file, message }) => ({ file: briefLabel(file), message })));
  for (const { file, brief } of loaded.briefs) {
    errors.push(...checkBrief(file, brief, territories, snapshots, today).map((message) => ({ file: briefLabel(file), message })));
  }

  return {
    files: listSnapshotFiles(dataDir).length,
    briefs: listBriefFiles(researchDir).length,
    errors,
    warnings,
    reviews,
  };
}

if (isEntryPoint(import.meta.url)) {
  runMain(() => {
    const result = validateData();
    for (const review of result.reviews) console.log(`review   ${review.file}: ${review.message}`);
    for (const warning of result.warnings) console.warn(`warning  ${warning.file}: ${warning.message}`);
    for (const error of result.errors) console.error(`error    ${error.file}: ${error.message}`);
    console.log(
      `${result.files} data file(s) and ${result.briefs} research brief(s) checked: ` +
        `${result.errors.length} error(s), ${result.warnings.length} warning(s), ${result.reviews.length} for review`,
    );
    return result.errors.length ? 1 : 0;
  });
}
