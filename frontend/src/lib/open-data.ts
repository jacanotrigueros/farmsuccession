/**
 * The open data export: the records of an edition, one file per country (and one for the European Union),
 * written from the same corpus the pages are built from.
 *
 * Nothing here is a second source of truth. A record is exported exactly as the corpus holds it, with the
 * address of its page, the day its file was published (the date its sitemap entry gives) and its sources
 * with the dates they were read and checked. The quotations a source was checked against are left out:
 * they are other people's words, shown on the record's page with their source, and a file of them detached
 * from it would be a copy the licence of the directory does not cover. Absent stays absent — a field the
 * corpus does not have is not written as `null`, `false` or an empty list, because a reader of a file
 * cannot tell "not published" from "no".
 *
 * Both the `/data/` page and the build step that writes the files read this module, so the page cannot
 * list a file the build does not write.
 */
import { currentEdition, languageOf, recordHref, territoriesOf, type Resource, type Territory } from "./corpus.ts";

export const SITE = "https://farmsuccession.eu";
export const LICENCE_URL = "https://creativecommons.org/licenses/by/4.0/";

export type ExportedSource = { url: string; title: string; consultedOn: string; checkedOn?: string; checkMethod?: string };
export type ExportedRecord = Omit<Resource, "sources"> & {
  url: string;
  language: string;
  territory: string;
  published: string;
  sources: ExportedSource[];
};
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

function exported(resource: Resource, territory: Territory): ExportedRecord {
  const { sources, ...rest } = resource;
  return {
    url: SITE + recordHref(resource.id, territory),
    language: languageOf(territory),
    territory: territoryKey(territory),
    published: territory.data.published,
    ...rest,
    sources: sources.map((source) => ({
      url: source.url,
      title: source.title,
      consultedOn: source.consultedOn,
      ...(source.verification && { checkedOn: source.verification.checkedOn, checkMethod: source.verification.method }),
    })),
  };
}

/** Every file of an edition, the European Union first and then the countries in alphabetical order of their code. */
export function exportFiles(edition = currentEdition): ExportFile[] {
  const groups = new Map<string, ExportedRecord[]>();
  for (const territory of territoriesOf(edition)) {
    const code = territoryKey(territory).split("/")[0]!;
    const group = groups.get(code) ?? [];
    for (const resource of territory.data.resources) group.push(exported(resource, territory));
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

/** What a file says about itself, so a reader of one file knows what it is without the page. */
export function describeFile(file: ExportFile) {
  return { edition: file.edition, territory: file.code, licence: LICENCE_URL, page: `${SITE}/data/`, records: file.records };
}

export function manifest(files: readonly ExportFile[], edition = currentEdition) {
  return {
    name: "FarmSuccession open data",
    edition,
    licence: LICENCE_URL,
    page: `${SITE}/data/`,
    note: "Each record is exported as the directory holds it, with the address of its page and the dates its sources were read and checked. Quotations are not included: they are on the record's page, beside their source. A field that is absent is not published for that record; it does not mean no.",
    files: files.map((file) => ({ url: `${SITE}/data/${file.path}`, territory: file.code, records: file.records.length })),
  };
}
