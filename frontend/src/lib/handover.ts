/**
 * The pages a country has for somebody handing a farm over or taking it on: one per activity, as short questions.
 * This file is what every country shares; a country's questions and words are in lib/guides/.
 */
import { countryTerritories, regionsOf, type Resource, type Territory } from "./corpus.ts";

export type Field = "whoCanUseIt" | "howToAccess" | "notes";
export type Item = { question: string; resource: Resource; recordedIn: Territory; answer: string; warning: string | undefined };

/** A stretch of a page under one heading; a page with a single unnamed stretch puts each question at its top level. */
export type Group = { id: string; title?: string; items: Item[]; byRegion?: boolean };

export type Page = {
  slug: string;
  /** What a link to the page says, wherever it is linked from, and the few words under it on the country page. */
  linkText: string;
  hint: string;
  /** The title a search result shows: short, and in the words people search with. */
  metaTitle: string;
  title: string;
  description: string;
  lead: string;
  groups: Group[];
  /** The pages about the same thing, the only ones this page ends on; the country page lists them all. */
  related: string[];
  pending: string[];
  missing?: string;
  /** What the page does not cover, when that needs its own heading. */
  uncovered?: string;
};

export type GuideWords = {
  sectionTitle: string;
  navLabel: string;
  regionsNav: string;
  nationalNav: string;
  /** Around the name of who to ask: the words before it, those after it, and the link to where it is listed. */
  askBefore: string;
  askAfter: string;
  askLink: string;
  notCovered: string;
  openLine: string;
  pendingSummary: string;
  pendingNote: string;
  uncoveredTitle: string;
  related: string;
  everything: string;
  recordQuestions: string;
  source: string;
  readOn: string;
};

export type Guide = {
  country: string;
  language: string;
  officialName: string;
  pages: Page[];
  /** Who to ask about taking over, when the edition has a record of one. */
  help?: string;
  words: GuideWords;
};

/** What a country's questions are written with: its files, a question bound to a record, and its silent regions. */
export function reader(country: string) {
  const found = countryTerritories().find(({ data }) => data.schemaId === "country-snapshot" && data.country === country);
  if (!found) throw new Error(`the edition holds no file for ${country}`);
  const territory: Territory = found;
  const regions = regionsOf(country);
  const territories = [territory, ...regions];

  /**
   * A question and the record that answers it, with what the record offers unless another field answers it. A
   * warning is one sentence of another field, named by how it starts, so that a record rewritten without it
   * fails the build instead of losing it in silence.
   */
  function ask(question: string, id: string, warning?: [Field, string], from: "whatItOffers" | Field = "whatItOffers"): Item {
    for (const recordedIn of territories) {
      const resource = recordedIn.data.resources.find((candidate) => candidate.id === id);
      if (!resource) continue;
      const answer = resource[from];
      if (!answer) throw new Error(`${id}: it has no ${from}`);
      if (!warning) return { question, resource, recordedIn, answer, warning: undefined };
      const [field, start] = warning;
      const sentence = (resource[field] ?? "").split(/(?<=\.)\s+(?=\p{Lu})/u).find((candidate) => candidate.startsWith(start));
      if (!sentence) throw new Error(`${id}: no sentence of ${field} starts with «${start}»`);
      return { question, resource, recordedIn, answer, warning: sentence };
    }
    throw new Error(`no ${country} record has the id ${id}`);
  }

  /** The names of the regions in `scope` with none of these answers, so that silence is not read as «no rule». */
  const unreviewed = (scope: typeof regions, covered: readonly Item[]) => {
    const seen = new Set(covered.map(({ recordedIn }) => recordedIn));
    return scope.filter((region) => !seen.has(region)).map(({ data }) => data.officialName);
  };

  return { territory, regions, ask, unreviewed };
}

export const itemsOf = (groups: readonly Group[]) => groups.flatMap((group) => group.items);

/** The sources of these answers, once each, as the page's structured data cites them. */
export const citations = (items: readonly Item[]) => [
  ...new Map(items.flatMap(({ resource }) => resource.sources).map(({ title, url }) => [url, { title, url }])).values(),
];

/** A page this long gets an index of its stretches under the title. */
export const indexOf = (groups: readonly Group[]) =>
  groups.length >= 4 || itemsOf(groups).length >= 7 ? groups.flatMap(({ id, title }) => (title ? [{ id, label: title }] : [])) : [];
