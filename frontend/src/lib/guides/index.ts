/** The countries that have pages on handing over, and the ways into them. */
import { itemsOf, type Guide, type Item, type Page } from "../handover.ts";
import { excludedFrom, languageOf } from "../corpus.ts";
import { layerKey } from "../../../../src/layers.ts";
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

/**
 * A guide groups questions by an editor-selected practical purpose. Within one such group, national
 * records may accompany each other; a regional record may also lead to national records or records in
 * that same region. Groups comparing regions are excluded. This does not create an administrative relation.
 */
export function complementaryFor(id: string): { title: string; items: Item[] } | undefined {
  for (const guide of GUIDES) {
    for (const page of guide.pages) {
      for (const group of page.groups) {
        if (group.byRegion) continue;
        const origin = group.items.find((item) => item.resource.id === id);
        if (!origin || languageOf(origin.recordedIn) !== guide.language) continue;
        const ownLayer = origin.recordedIn.layer;
        if (ownLayer.level === "EU") continue;
        const selected = new Map<string, Item>();
        for (const item of group.items) {
          const candidateLayer = item.recordedIn.layer;
          if (item.resource.id === id || item.resource.status !== "ACTIVE" || candidateLayer.level === "EU") continue;
          if (candidateLayer.country !== ownLayer.country || excludedFrom(item.resource.scope.except, ownLayer)) continue;
          if (candidateLayer.level !== "COUNTRY" && layerKey(candidateLayer) !== layerKey(ownLayer)) continue;
          selected.set(item.resource.id, item);
        }
        if (selected.size >= 2) return { title: guide.words.related, items: [...selected.values()].slice(0, 4) };
      }
    }
  }
  return undefined;
}
