/**
 * What of a record the open data publishes, decided field by field.
 *
 * The export is a published contract, so a field of the corpus reaches it only when somebody has said it
 * should: spreading a record would publish every field the schema ever gains, including internal ones, the
 * day it is added. Every field of a resource is in exactly one of the two lists below. The type check fails
 * when the generated types gain a field that is in neither, and `test/open-data.test.ts` fails when the
 * schema does, so adding a field to the schema forces this decision to be taken.
 *
 * This module imports nothing from the corpus, so the tests can use it without building the site.
 */
import type { Resource } from "../../../src/types/snapshot.ts";

/** Reader-facing statements about the resource, exactly as the page shows them. */
export const EXPORTED_FIELDS = [
  "id",
  "name",
  "kind",
  "status",
  "scope",
  "operator",
  "operatorType",
  "whatItOffers",
  "whoCanUseIt",
  "howToAccess",
  "accessUrl",
  "accessFormat",
  "contactPoints",
  "assetTypes",
  "sectors",
  "instrumentType",
  "purposes",
  "trainingFormats",
  "qualifiesForEstablishmentAid",
  "interventionCodes",
  "legalBasis",
  "implements",
  "calls",
  "nextCallAt",
  "notPublished",
  "accessCostType",
  "languages",
  "targetProfiles",
  "lastEvidenceDate",
  "metrics",
  "notes",
] as const satisfies readonly (keyof Resource)[];
export type ExportedField = (typeof EXPORTED_FIELDS)[number];

/** Fields that are not exported, and why, so that leaving one out is a decision somebody can read. */
export const WITHHELD_FIELDS = {
  officialActions: "includes source quotations, which the open-data export deliberately excludes",
  generatorId: "points into the file's metadata (who drafted the record), which no page shows and the export does not carry",
  metaTitle: "wording for a search result, not a statement about the resource",
  metaDescription: "wording for a search result, not a statement about the resource",
  sources: "exported separately and reduced to what the page shows beside each source: address, title and dates, without the quotations",
} as const satisfies Partial<Record<keyof Resource, string>>;

// Fails to compile when the generated types gain a field that is neither exported nor withheld.
type Undecided = Exclude<keyof Resource, ExportedField | keyof typeof WITHHELD_FIELDS>;
export const everyFieldIsDecided: [Undecided] extends [never] ? true : never = true;

export type ExportedSource = {
  url: string;
  title: string;
  consultedOn: string;
  locator?: string;
  checkedOn?: string;
  checkMethod?: string;
};
export type RecordContext = {
  /** The address of the record's own page. */
  url: string;
  /** The language the record is written in. */
  language: string;
  /** `eu`, `es`, `es/andalucia`. */
  territory: string;
  /** The day the territory file that holds the record was published. */
  published: string;
};
export type ExportedRecord = RecordContext & Pick<Resource, ExportedField> & { sources: ExportedSource[] };

/** One record as the open data holds it: the decided fields that the corpus has, and nothing else. */
export function exportRecord(resource: Resource, context: RecordContext): ExportedRecord {
  const fields: Record<string, unknown> = {};
  for (const field of EXPORTED_FIELDS) if (resource[field] !== undefined) fields[field] = resource[field];
  return {
    ...context,
    ...(fields as Pick<Resource, ExportedField>),
    sources: resource.sources.map((source) => ({
      url: source.url,
      title: source.title,
      consultedOn: source.consultedOn,
      ...(source.locator && { locator: source.locator }),
      ...(source.verification && { checkedOn: source.verification.checkedOn, checkMethod: source.verification.method }),
    })),
  };
}
