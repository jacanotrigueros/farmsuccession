/**
 * The rules a comparison has to satisfy beyond its schema.
 *
 * The schema says what shape a file has. These say what cannot be true: a cell pointing at a statement
 * that does not exist, a quote attributed to a page the source never named, a comparison whose two
 * columns are not both backed by something verified, a country with no edition to be a comparison of.
 * Each message says what to change, because the person reading it is about to change it.
 */
import type { LoadedSnapshot } from "./editions.ts";
import { DIMENSION_ORDER, identityFromPath, type EvidenceRef, type ExitComparison, type LoadedComparison } from "./comparisons.ts";
import { refuses } from "./source-terms.ts";
import type { SourceTerms } from "./types/source-terms.ts";
import { textProblems } from "./text-hygiene.ts";
import type { Finding } from "./validate-edition.ts";

type Options = { snapshots: readonly LoadedSnapshot[]; terms: SourceTerms; today: string };

/** Everything that cites a page: the statements and the limits, so a source is "used" by either. */
function referencesOf(data: ExitComparison): EvidenceRef[] {
  return [...data.statements.flatMap(({ evidence }) => evidence), ...data.limits.flatMap(({ evidence }) => evidence)];
}

const asQuote = ({ quote, ...rest }: EvidenceRef) => ({ ...rest, quotes: [quote] });

/** The same strings the edition gate checks, with each quote filed as a quote so prose rules skip it. */
function forHygiene(data: ExitComparison): unknown {
  return {
    limits: data.limits.map(({ evidence, ...rest }) => ({ ...rest, evidence: evidence.map(asQuote) })),
    sources: data.sources,
    statements: data.statements.map(({ evidence, ...rest }) => ({ ...rest, evidence: evidence.map(asQuote) })),
  };
}

export function checkComparison({ file, data }: LoadedComparison, { snapshots, terms, today }: Options): Finding[] {
  const label = `data/comparisons/${file}`;
  const found: Finding[] = [];
  const problem = (message: string): void => {
    found.push({ file: label, message });
  };

  const identity = identityFromPath(file);
  if (identity && (identity.edition !== data.edition || identity.country !== data.country)) {
    problem(`is at ${file} but says it is ${data.edition}/${data.country}; the path and the file must name the same edition and country`);
  }

  const national = snapshots.find(
    ({ file: name, data: snapshot }) =>
      snapshot.schemaId === "country-snapshot" && snapshot.country === data.country && name.startsWith(`${data.edition}/`),
  );
  if (national === undefined) {
    problem(`${data.country} has no national edition file in ${data.edition}, so there is no country for this comparison to describe`);
  } else if (national.data.metadata.language !== data.language) {
    problem(`is written in "${data.language}" but the ${data.country} edition is written in "${national.data.metadata.language}"`);
  }

  const dimensions = data.rows.map(({ key }) => key);
  if (dimensions.join() !== DIMENSION_ORDER.join()) {
    problem(`rows are ${dimensions.join(", ")}; they must be ${DIMENSION_ORDER.join(", ")}, once each and in that order`);
  }

  const ids = new Map<string, string>();
  const claim = (id: string, what: string): void => {
    const earlier = ids.get(id);
    if (earlier === undefined) ids.set(id, what);
    else problem(`${what} "${id}" repeats the id of a ${earlier}; ids are unique across the file`);
  };
  for (const source of data.sources) claim(source.id, "source");
  for (const statement of data.statements) claim(statement.id, "statement");
  for (const limit of data.limits) claim(limit.id, "limit");

  const sources = new Map(data.sources.map((source) => [source.id, source]));
  const statements = new Map(data.statements.map((statement) => [statement.id, statement]));

  const used = new Set<string>();
  for (const reference of referencesOf(data)) {
    used.add(reference.source);
    const source = sources.get(reference.source);
    if (source === undefined) {
      problem(`cites the source "${reference.source}", which \`sources\` does not list`);
      continue;
    }
    const onSamePage = reference.url === source.url || reference.url.startsWith(`${source.url}#`);
    if (!onSamePage) {
      problem(`${reference.locator} points at ${reference.url}, which is not a part of ${source.url}, the page "${source.id}" names`);
    }
    const refusal = refuses(terms, reference.url);
    if (refusal !== null) {
      problem(`cites ${reference.url}, but config/source-terms.json records that ${refusal.host} does not permit this use`);
    }
  }
  for (const source of data.sources) {
    if (!used.has(source.id)) problem(`source "${source.id}" is listed but nothing cites it; remove it or cite it`);
    if (source.consultedOn > today) problem(`source "${source.id}" was consulted on ${source.consultedOn}, which is in the future`);
    if (source.updatedOn !== undefined && source.updatedOn > source.consultedOn) {
      problem(`source "${source.id}" was updated on ${source.updatedOn}, after it was consulted on ${source.consultedOn}`);
    }
  }
  if (data.reviewedOn !== undefined && data.reviewedOn > today) problem(`reviewedOn ${data.reviewedOn} is in the future`);

  const placed = new Set<string>();
  const verified = { SELL: 0, CONTINUITY: 0 };
  for (const { key, cells } of data.rows) {
    for (const column of ["SELL", "CONTINUITY"] as const) {
      const cell = cells[column];
      const listed = cell.statementIds ?? [];
      if (cell.evidenceState !== "VERIFIED") {
        if (listed.length > 0)
          problem(`${key}/${column} is ${cell.evidenceState} but lists statements; a cell with no verified evidence claims nothing`);
        continue;
      }
      if (listed.length === 0) problem(`${key}/${column} is VERIFIED but lists no statement; list what verifies it or mark the cell GAP`);
      verified[column] += 1;
      for (const id of cell.statementIds ?? []) {
        placed.add(id);
        if (!statements.has(id)) problem(`${key}/${column} lists the statement "${id}", which \`statements\` does not define`);
      }
    }
  }
  for (const { id } of data.statements) {
    if (!placed.has(id)) problem(`statement "${id}" is defined but no cell shows it; place it in a cell or remove it`);
  }
  for (const column of ["SELL", "CONTINUITY"] as const) {
    if (verified[column] === 0) {
      problem(`no ${column} cell is VERIFIED; a comparison needs verified content in both columns or it is not shown at all`);
    }
  }

  for (const statement of data.statements) {
    // The same words on two different pages are two pieces of evidence (a manual that repeats the law); the
    // same words twice from one page are one.
    const quotes = statement.evidence.map(({ source, quote }) => `${source}\u0000${quote}`);
    if (new Set(quotes).size !== quotes.length) problem(`statement "${statement.id}" quotes the same passage of the same page twice`);
  }

  for (const message of textProblems(forHygiene(data), data.language)) problem(message);
  return found;
}

/** Every comparison of the repository, checked against the editions and the source register. */
export function checkComparisons(comparisons: readonly LoadedComparison[], options: Options): Finding[] {
  return comparisons.flatMap((comparison) => checkComparison(comparison, options));
}
