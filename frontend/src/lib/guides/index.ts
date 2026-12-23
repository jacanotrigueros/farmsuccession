/** The countries that have pages on handing over, and the ways into them. */
import { itemsOf, type Guide, type Page } from "../handover.ts";
import { spainGuide } from "./es.ts";

export const GUIDES: Guide[] = [spainGuide];

export const guideFor = (country: string) => GUIDES.find((guide) => guide.country === country);

export const pageHref = ({ country }: Guide, { slug }: Page) => `/${country.toLowerCase()}/${slug}/`;

/** The pages that ask a question this record answers, so that the record can lead back to them. */
export function guidesFor(id: string): { title: string; links: { href: string; linkText: string }[] } | undefined {
  for (const guide of GUIDES) {
    const links = guide.pages
      .filter(({ groups }) => itemsOf(groups).some(({ resource }) => resource.id === id))
      .map((page) => ({ href: pageHref(guide, page), linkText: page.linkText }));
    if (links.length > 0) return { title: guide.words.recordQuestions, links };
  }
  return undefined;
}
