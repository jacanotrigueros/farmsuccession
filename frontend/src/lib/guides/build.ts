/**
 * What the shorter guides share: a country lists its questions and the record that answers each one, and this
 * file turns them into pages. An answer is always the record's own text, so a guide states nothing of its own.
 */
import { reader, type Field, type Group, type Guide, type Item, type Page } from "../handover.ts";
import { guideWords } from "./words.ts";

/** A question, the record that answers it and the field that does, when it is not what the record offers. */
type Ask = readonly [question: string, record: string, from?: Field];

/** Questions under one heading, or one same question asked of each region's own record. */
export type Stretch =
  | { title?: string; ask: readonly Ask[] }
  | { title: string; perRegion: string; records: readonly (readonly [place: string, record: string])[] };

export type Topic = {
  slug: string;
  title: string;
  hint: string;
  /** What the page answers, in one sentence that fits a search result; it also opens the page. */
  about: string;
  stretches: readonly Stretch[];
};

export function build(country: string, language: string, topics: readonly Topic[]): Guide {
  const { territory, regions, ask, unreviewed } = reader(country);
  const words = guideWords(language);
  const slugs = topics.map(({ slug }) => slug);
  const pages = topics.map((topic): Page => {
    let regional: Item[] | undefined;
    const groups = topic.stretches.map((stretch, index): Group => {
      const id = `q${index + 1}`;
      if ("ask" in stretch)
        return {
          id,
          ...(stretch.title === undefined ? {} : { title: stretch.title }),
          items: stretch.ask.map(([question, record, from]) => ask(question, record, undefined, from)),
        };
      const items = stretch.records.map(([place, record]) =>
        ask(stretch.perRegion.replace("{place}", place), record, undefined, "whoCanUseIt"),
      );
      regional = items;
      return { id, title: stretch.title, items, byRegion: true };
    });
    return {
      slug: topic.slug,
      linkText: topic.title,
      hint: topic.hint,
      metaTitle: topic.title,
      title: topic.title,
      description: topic.about,
      lead: topic.about,
      groups,
      related: slugs.filter((slug) => slug !== topic.slug),
      pending: regional ? unreviewed(regions, regional) : [],
      missing: words.notCovered,
    };
  });
  return { country, language, officialName: territory.data.officialName, pages, words };
}
