/** The countries that have pages on handing over, and the ways into them. */
import { itemsOf, type Guide, type Page } from "../handover.ts";
import { atGuide } from "./at.ts";
import { beGuide } from "./be.ts";
import { bgGuide } from "./bg.ts";
import { cyGuide } from "./cy.ts";
import { czGuide } from "./cz.ts";
import { deGuide } from "./de.ts";
import { dkGuide } from "./dk.ts";
import { eeGuide } from "./ee.ts";
import { spainGuide } from "./es.ts";
import { fiGuide } from "./fi.ts";
import { frGuide } from "./fr.ts";
import { grGuide } from "./gr.ts";
import { hrGuide } from "./hr.ts";
import { huGuide } from "./hu.ts";
import { ieGuide } from "./ie.ts";
import { itGuide } from "./it.ts";
import { ltGuide } from "./lt.ts";
import { luGuide } from "./lu.ts";
import { lvGuide } from "./lv.ts";
import { mtGuide } from "./mt.ts";
import { nlGuide } from "./nl.ts";
import { plGuide } from "./pl.ts";
import { ptGuide } from "./pt.ts";
import { roGuide } from "./ro.ts";
import { seGuide } from "./se.ts";
import { siGuide } from "./si.ts";
import { skGuide } from "./sk.ts";

export const GUIDES: Guide[] = [
  atGuide,
  beGuide,
  bgGuide,
  cyGuide,
  czGuide,
  deGuide,
  dkGuide,
  eeGuide,
  spainGuide,
  fiGuide,
  frGuide,
  grGuide,
  hrGuide,
  huGuide,
  ieGuide,
  itGuide,
  ltGuide,
  luGuide,
  lvGuide,
  mtGuide,
  nlGuide,
  plGuide,
  ptGuide,
  roGuide,
  seGuide,
  siGuide,
  skGuide,
];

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
