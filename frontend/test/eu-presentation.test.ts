/**
 * The translated cards of European records stay translations of what the record says today.
 *
 * A card in Spanish on `/es/` is only honest while it translates the English the record carries. When the
 * record's text changes, its translation is a second version nobody checked against a source, so the
 * build stops it here instead of publishing it — and a record added without translations would show in
 * English inside every other language's page, which is what the translations exist to prevent.
 */
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { readCurrentEdition } from "../../src/current-edition.ts";
import { LANGUAGES } from "../src/lib/language.ts";
import { EU_PRESENTATION, NATIONAL_PRESENTATION } from "../src/lib/eu-presentation.ts";

const REPOSITORY = path.resolve(import.meta.dirname, "..", "..");
const edition = readCurrentEdition();
const europe = JSON.parse(readFileSync(path.join(REPOSITORY, "data", "editions", edition, "eu.json"), "utf8")) as {
  resources: { id: string; whatItOffers: string }[];
};
const translations = LANGUAGES.filter((language) => language !== "en");

test("every European record has a card in every other language, translating its current English", () => {
  for (const { id, whatItOffers } of europe.resources) {
    const entry = EU_PRESENTATION[id];
    assert.ok(entry, `${id}: no translated card; add one to eu-presentation.ts before publishing the record`);
    assert.equal(entry.translates, whatItOffers, `${id}: the record's English changed; translate the new text in eu-presentation.ts`);
    for (const language of translations) {
      const card = entry[language];
      assert.ok(card?.name && card.offers, `${id}: no ${language} card`);
    }
  }
});

test("no translated card is left for a record Europe no longer publishes", () => {
  const ids = new Set(europe.resources.map(({ id }) => id));
  for (const id of Object.keys(EU_PRESENTATION)) assert.ok(ids.has(id), `${id}: translated card for a record that no longer exists`);
});

test("a national record listed on pages in another language has a card for each, translating its current English", () => {
  const belgium = JSON.parse(
    readFileSync(path.join(REPOSITORY, "data", "editions", edition, "countries", "be.json"), "utf8"),
  ) as typeof europe;
  for (const { id, whatItOffers } of belgium.resources) {
    const entry = NATIONAL_PRESENTATION[id];
    assert.ok(entry, `${id}: Belgium's regions write Dutch and French; add its card to eu-presentation.ts`);
    assert.equal(entry.translates, whatItOffers, `${id}: the record's English changed; translate the new text in eu-presentation.ts`);
    for (const language of ["fr", "nl"] as const) assert.ok(entry[language]?.name && entry[language]?.offers, `${id}: no ${language} card`);
  }
  const ids = new Set(belgium.resources.map(({ id }) => id));
  for (const id of Object.keys(NATIONAL_PRESENTATION)) assert.ok(ids.has(id), `${id}: translated card for a record that no longer exists`);
});
