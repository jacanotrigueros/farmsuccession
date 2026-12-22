/**
 * The open data export: the records of an edition, one file per country (and one for the European Union),
 * written from the same corpus the pages are built from.
 *
 * Nothing here is a second source of truth. Which fields of a record are published is decided in
 * `open-data-record.ts`; this module only gathers the records by country and describes the files. A record
 * carries the address of its page, the day its territory file was published (`published`, which is the date
 * its sitemap entry gives, not the day the record itself last changed) and its sources with the dates they
 * were read and checked. The quotations a source was checked against are left out: they are other people's
 * words, shown on the record's page with their source. A field the corpus does not have is not written as
 * `null`, `false` or an empty list, because a reader of a file cannot tell "not published" from "no".
 *
 * Both the `/data/` page and the build step that writes the files read this module, so the page cannot
 * list a file the build does not write.
 */
import { currentEdition, languageOf, recordHref, territoriesOf, type Territory } from "./corpus.ts";
import { exportRecord, type ExportedRecord } from "./open-data-record.ts";

export const SITE = "https://farmsuccession.eu";
export const LICENCE_URL = "https://creativecommons.org/licenses/by/4.0/";
/** Raised when the shape of the files changes in a way a reader of an earlier one would notice. */
export const SCHEMA_VERSION = 1;
/** Said in every file, because a status is only true on the day its source was read. */
export const READING_NOTE =
  "Statuses and application periods are what the cited sources said on the date each was consulted, not what is true today. A field that is absent was not published for that record; it does not mean no. Quotations are not included: they are on each record's page, beside their source.";

export type ExportFile = {
  /** Path below `/data/`, for example `2026/es.json`. */
  path: string;
  /** `eu` or the lower-case ISO code of the country. */
  code: string;
  edition: string;
  records: ExportedRecord[];
};

/** The territory's place in the catalogue as a short key: `eu`, `es`, `es/andalucia`. */
function territoryKey(territory: Territory): string {
  const { layer } = territory;
  if (layer.level === "EU") return "eu";
  const country = layer.country.toLowerCase();
  if (layer.level === "COUNTRY") return country;
  return `${country}/${layer.level === "HUB" ? layer.hub : layer.region}`;
}

/** Every file of an edition, the European Union first and then the countries in alphabetical order of their code. */
export function exportFiles(edition = currentEdition): ExportFile[] {
  const groups = new Map<string, ExportedRecord[]>();
  for (const territory of territoriesOf(edition)) {
    const code = territoryKey(territory).split("/")[0]!;
    const group = groups.get(code) ?? [];
    for (const resource of territory.data.resources) {
      group.push(
        exportRecord(resource, {
          url: SITE + recordHref(resource.id, territory),
          language: languageOf(territory),
          territory: territoryKey(territory),
          published: territory.data.published,
        }),
      );
    }
    groups.set(code, group);
  }
  return [...groups]
    .filter(([, records]) => records.length > 0)
    .toSorted(([a], [b]) => (a === "eu" ? -1 : b === "eu" ? 1 : a.localeCompare(b)))
    .map(([code, records]) => ({
      path: `${edition}/${code}.json`,
      code,
      edition,
      records: records.toSorted((a, b) => a.id.localeCompare(b.id)),
    }));
}

/** The languages the records of these files are written in, which is what the data set is in. */
export const languagesOf = (files: readonly ExportFile[]): string[] =>
  [...new Set(files.flatMap(({ records }) => records.map(({ language }) => language)))].toSorted();

/** What a file says about itself, so a reader of one file knows what it is without the page. */
export function describeFile(file: ExportFile) {
  return {
    schemaVersion: SCHEMA_VERSION,
    edition: file.edition,
    territory: file.code,
    licence: LICENCE_URL,
    page: `${SITE}/data/`,
    note: READING_NOTE,
    records: file.records,
  };
}

export function manifest(files: readonly ExportFile[], edition = currentEdition) {
  return {
    schemaVersion: SCHEMA_VERSION,
    name: "FarmSuccession open data",
    edition,
    licence: LICENCE_URL,
    page: `${SITE}/data/`,
    note: READING_NOTE,
    files: files.map((file) => ({ url: `${SITE}/data/${file.path}`, territory: file.code, records: file.records.length })),
  };
}
