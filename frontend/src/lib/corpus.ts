/**
 * What the site reads, and the only place it reads anything.
 *
 * It calls the repository's own loaders rather than parsing `data/` again: the same functions the gate
 * uses, over the same types generated from `schema/`, so a schema change breaks this site at type-check
 * time instead of producing pages that are quietly wrong. The loaders validate as they read, which means
 * the site cannot render a file the schema rejects — a safety net, not a second gate. What is publishable
 * was decided by `npm run validate` before anything got here.
 *
 * Nothing in this module reaches the browser. It runs once, at build time.
 */
import path from "node:path";
import { pathToFileURL } from "node:url";

import type { Layer } from "../../../src/layers.ts";
import type { Call, ContactPoint, EditionSnapshot, Metric, NewsItem, Resource, Source } from "../../../src/types/edition.ts";
import type { ExitComparison } from "../../../src/types/exit-comparison.ts";
import type { Territories } from "../../../src/types/territories.ts";
import { recordSlug, regionSlug } from "../../public/search-scope.js";
import { countryNameIn } from "./language.ts";
import { publicSnapshots } from "./publication.ts";

/**
 * The repository's modules are loaded from the repository, not bundled into the site.
 *
 * They are the gate's own code and they resolve what they need — the schemas, the data — from their own
 * location, which is correct when the gate runs them and wrong the moment a bundler copies them next to
 * the output. Loading them from their real path keeps that resolution true, and `typeof import(...)` keeps
 * every type, so a schema change still breaks this site at type-check time. The types above are imported
 * statically because a type costs nothing at runtime.
 */
const fromRepository = <T>(file: string): Promise<T> =>
  import(/* @vite-ignore */ pathToFileURL(path.join(__REPOSITORY_ROOT__, file)).href) as Promise<T>;

const { loadSnapshots } = await fromRepository<typeof import("../../../src/editions.ts")>("src/editions.ts");
const { loadComparisons } = await fromRepository<typeof import("../../../src/comparisons.ts")>("src/comparisons.ts");
const { readCurrentEdition } = await fromRepository<typeof import("../../../src/current-edition.ts")>("src/current-edition.ts");
const { loadTerritories } = await fromRepository<typeof import("../../../src/territories.ts")>("src/territories.ts");
const {
  ancestorLayers,
  excludedFrom,
  layerKey,
  leafLayers: catalogueLeaves,
  snapshotLayer,
} = await fromRepository<typeof import("../../../src/layers.ts")>("src/layers.ts");

export type { Layer, Resource, EditionSnapshot, NewsItem, Source, Call, Metric, ContactPoint };

/** One territory of one edition: its file, its place in the tree, and what it publishes. */
export type Territory = { file: string; layer: Layer; data: EditionSnapshot };

/** A resource as a reader meets it, which includes where it came from: its own territory, or one above. */
export type ViewedResource = { resource: Resource; from: Territory; inherited: boolean };

/**
 * The edition the site publishes as current: the one `data/current-edition.json` declares, not the newest
 * folder. It is also the only one loaded: an edition being prepared next to it is held by the gate like any
 * other, but it neither slows this build nor can break it, and never reaches a reader.
 */
export const currentEdition: string = readCurrentEdition();

const loaded = loadSnapshots({ edition: currentEdition });
if (loaded.problems.length > 0) {
  const problems = loaded.problems.map(({ file, message }) => `${file} ${message}`).join("; ");
  throw new Error(`the site will not build over data the loader could not read: ${problems}`);
}

export const territories: Territories = loadTerritories();

const all: Territory[] = publicSnapshots(loaded.snapshots).map(({ file, data }) => ({ file, layer: snapshotLayer(data), data }));

if (all.length === 0) {
  throw new Error(
    `data/current-edition.json declares ${currentEdition}, but no public file of that edition exists: the site would be empty`,
  );
}

export const territoriesOf = (edition = currentEdition): Territory[] => all.filter(({ file }) => file.startsWith(`${edition}/`));

const atLevel = (level: Layer["level"], edition = currentEdition): Territory[] =>
  territoriesOf(edition)
    .filter(({ layer }) => layer.level === level)
    .toSorted((a, b) => a.data.officialName.localeCompare(b.data.officialName));

export const euTerritory = (edition = currentEdition): Territory | undefined => atLevel("EU", edition)[0];
export const countryTerritories = (edition = currentEdition): Territory[] => atLevel("COUNTRY", edition);
export const hubTerritories = (edition = currentEdition): Territory[] => atLevel("HUB", edition);
export const regionTerritories = (edition = currentEdition): Territory[] => atLevel("REGION", edition);

export const regionsOf = (iso: string, edition = currentEdition): Territory[] =>
  regionTerritories(edition).filter(({ layer }) => layer.level === "REGION" && layer.country === iso);

const publicCountries = new Set(countryTerritories().flatMap(({ layer }) => (layer.level === "COUNTRY" ? [layer.country] : [])));

export { excludedFrom };

/** The search only offers leaves of countries present on the public site. */
export function leafLayers(layer: Layer): Layer[] {
  return catalogueLeaves(layer, territories).filter((leaf) => leaf.level === "REGION" && publicCountries.has(leaf.country));
}

/** The territory a path names, so a page can find its own data from its route. */
export function territoryAt(
  level: Layer["level"],
  of: { country?: string; slug?: string },
  edition = currentEdition,
): Territory | undefined {
  return territoriesOf(edition).find(({ layer }) => {
    if (layer.level !== level) return false;
    if (layer.level === "EU") return true;
    if (layer.level === "COUNTRY") return layer.country === of.country;
    if (layer.level === "HUB") return layer.country === of.country && layer.hub === of.slug;
    return layer.country === of.country && layer.region === of.slug;
  });
}

/**
 * Everything a reader of this territory sees, in the order they inherit: the EU layer, then the country,
 * then the grouping where one has a file of its own, then the territory itself. A lower layer adds; it
 * never hides what a higher one offers, and it never repeats it either, which is why this has to be
 * assembled rather than read from one file.
 */
export function view(territory: Territory): { layers: Territory[]; resources: ViewedResource[] } {
  const above = new Map(territoriesOf(territory.file.slice(0, 4)).map((other) => [layerKey(other.layer), other]));
  const inherited = ancestorLayers(territory.layer, territories)
    .map((layer) => above.get(layerKey(layer)))
    .filter((found): found is Territory => found !== undefined);
  const layers = [...inherited, territory];
  return {
    layers,
    resources: layers.flatMap((from) =>
      from.data.resources
        .filter((resource) => !excludedFrom(resource.scope.except, territory.layer))
        .map((resource) => ({ resource, from, inherited: from !== territory })),
    ),
  };
}

/**
 * Where a territory lives on the site. The EU layer is the root every country's address hangs from, so
 * its address is `/`; the page that lists the EU layer's own instruments is `EUROPE_PAGE`.
 *
 * Everything below a country sits under one segment, in that country's own language — `/es/regiones/galicia/`,
 * `/de/regionen/bayern/` — so the catalogue's open list of territories can never collide with the site's
 * own pages. A grouping that publishes a layer of its own is a territory like any other and lives there
 * too: for a reader it is the place the page is about, not a tier of the model.
 */
/**
 * The page of the European layer: what applies at EU level, on its own, built by the same template as a
 * country. The home page `/` is the overview of every country; choosing Europe leads here instead, so it
 * shows Europe's own instruments rather than the whole directory again.
 */
export const EUROPE_PAGE = "/eu/";

/** The page that shows a territory: its address, except Europe's, which is `EUROPE_PAGE`. */
export const pageOf = (layer: Layer): string => (layer.level === "EU" ? EUROPE_PAGE : href(layer));

export function href(layer: Layer): string {
  if (layer.level === "EU") return "/";
  const country = layer.country.toLowerCase();
  if (layer.level === "COUNTRY") return `/${country}/`;
  const inside = layer.level === "HUB" ? layer.hub : layer.region;
  return `/${country}/${regionSlug(layer.country)}/${inside}/`;
}

/**
 * Where a territory is, as a line a reader can place: the country, and the territory inside it.
 *
 * A region's own name is not enough on a list that mixes territories of several countries, and it is not
 * enough on a record either — "Andalucía" says where only to somebody who already knows. The country
 * comes first, as the postal order of a place does, and in the reader's language: a region keeps its own
 * name, which is the one on every sign and form, but "Spain" is what an English reader knows the country by.
 */
export function placeOf(territory: Territory, europe: string, language: string): string {
  if (territory.layer.level === "EU") return europe;
  const name = countryNameIn(territory.layer.country, language);
  return territory.layer.level === "COUNTRY" ? name : `${name} · ${territory.data.officialName}`;
}

/**
 * A territory's name on a page in `language`: its own, except a country written in another language than the
 * page, which the reader knows by their own word for it ("België" on a Flemish page, not "Belgium").
 */
export const nameOn = (territory: Territory, language: string): string =>
  territory.layer.level === "COUNTRY" && languageOf(territory) !== language
    ? countryNameIn(territory.layer.country, language)
    : territory.data.officialName;

/** The official subdivisions of a region whose readers name places by code, as the catalogue gives them. */
export function subdivisionsOf(territory: Territory): { name: string; code: string }[] {
  const { data } = territory;
  if (data.schemaId !== "regional-snapshot") return [];
  const { country, region } = data;
  return territories.jurisdictions[country]?.regions.find(({ slug }) => slug === region)?.subdivisions ?? [];
}

/** The language a territory's text is written in, which is the language the page is in. */
export const languageOf = (territory: Territory): string => territory.data.metadata.language;

/**
 * The pages each country and Europe have of their own (contact, project, history), one per language their
 * territories are written in: every page links them in its own language, and Belgium writes three.
 */
export function utilityPages(): { territory: Territory; language: string; where: string }[] {
  const europe = euTerritory();
  return [...(europe ? [europe] : []), ...countryTerritories()].flatMap((territory) => {
    const { layer } = territory;
    const where = layer.level === "EU" ? "" : `${layer.country.toLowerCase()}/`;
    const inside =
      layer.level === "EU" ? [] : territoriesOf().filter((other) => other.layer.level !== "EU" && other.layer.country === layer.country);
    return [...new Set([territory, ...inside].map(languageOf))].map((language) => ({ territory, language, where }));
  });
}

/**
 * How a territory's dates, numbers and money are written: its jurisdiction's `locale` when the catalogue
 * gives one, otherwise its language. Pages keep `languageOf` for what language the text is in (the
 * `lang` attribute, the search bundle) and use this only to format.
 */
export const localeOf = (territory: Territory): string =>
  territory.layer.level === "EU"
    ? languageOf(territory)
    : (territories.jurisdictions[territory.layer.country]?.locale ?? languageOf(territory));

/** A record and the territory whose file holds it, which is the one place on the site it has a page. */
export type RecordedResource = { resource: Resource; territory: Territory };

/**
 * Every record of an edition, each with the territory that documented it.
 *
 * A record is inherited by every territory below the one that holds it, and giving it a page under each of
 * them would mean the same evidence at thirty addresses, none of them the real one. It has one page, under
 * the territory that recorded it, and the territory pages that inherit it all link there.
 */
export const records = (edition = currentEdition): RecordedResource[] =>
  territoriesOf(edition).flatMap((territory) => territory.data.resources.map((resource) => ({ resource, territory })));

/** One record of the edition by its id, with the territory that recorded it. */
export const recordById = (id: string, edition = currentEdition): RecordedResource | undefined =>
  records(edition).find(({ resource }) => resource.id === id);

/**
 * The records that apply the measure `id` in their territory, each as its own source says (the record's
 * `implements`). A region applying a national measure is found under that national record, not again
 * under the European one: the chain is read one step at a time.
 */
export const implementationsOf = (id: string, edition = currentEdition): RecordedResource[] =>
  records(edition).filter(({ resource }) => resource.implements?.some(({ resourceId }) => resourceId === id));

/**
 * Where a record lives: one address, naming the record and nothing else.
 *
 * The identifier is unique across the edition and already begins with its territory, so the path would
 * only repeat what the slug says, and a reader arriving from a search engine lands on the same address
 * however they got there. It also survives a record changing layer between editions, which a territorial
 * path would not.
 */
export function recordHref(id: string, recordedIn: Territory): string {
  if (recordedIn.layer.level === "EU") return `/resources/${id}/`;
  return `/${recordedIn.layer.country.toLowerCase()}/${recordSlug(recordedIn.layer.country)}/${id}/`;
}

/**
 * This edition's news about one record, wherever it was reported.
 *
 * An event about a national programme can perfectly well be recorded in a region's file — a regional
 * office announcing a closing date, say — so this looks across the whole edition rather than only in the
 * file the record itself lives in.
 */
export const newsAbout = (id: string, edition = currentEdition): NewsItem[] =>
  territoriesOf(edition)
    .flatMap(({ data }) => data.news)
    .filter((item) => item.resourceIds?.includes(id))
    .toSorted((a, b) => b.date.localeCompare(a.date));

/** The corpus in numbers, counted from the files rather than written down anywhere. */
export function corpusStats(edition = currentEdition): {
  records: number;
  countries: number;
  territories: number;
  sources: number;
  quotes: number;
  news: number;
  verified: number;
  files: number;
} {
  const here = territoriesOf(edition);
  const resources = here.flatMap(({ data }) => data.resources);
  const sources = resources.flatMap(({ sources: own }) => own);
  return {
    records: resources.length,
    countries: countryTerritories(edition).length,
    territories: regionTerritories(edition).length,
    sources: new Set(sources.map(({ url }) => url)).size,
    quotes: sources.reduce((total, { quotes }) => total + quotes.length, 0),
    news: here.reduce((total, { data }) => total + data.news.length, 0),
    verified: sources.filter(({ verification }) => verification !== undefined).length,
    files: here.length,
  };
}

const loadedComparisons = loadComparisons({ edition: currentEdition });
if (loadedComparisons.problems.length > 0) {
  const problems = loadedComparisons.problems.map(({ file, message }) => `${file} ${message}`).join("; ");
  throw new Error(`the site will not build over a comparison the loader could not read: ${problems}`);
}

/**
 * True only in the development server. Vite sets it and a build never does, which is the whole point: it is
 * read through a cast because this file is also type-checked outside Astro, where `import.meta.env` has no type.
 */
const developing = (import.meta as { env?: { DEV?: boolean } }).env?.DEV === true;

/**
 * The comparison of two ways of leaving a farm that a country's page shows, with whether it is a draft.
 *
 * Only a comparison a person has reviewed reaches a built site. A draft, assembled from the evidence and
 * not yet read by anybody, shows in the development server, marked as one, so it can be judged in place,
 * and in no build: a production build that contained a draft would publish something nobody decided to
 * publish.
 */
export function exitComparisonOf(country: string, edition = currentEdition): { comparison: ExitComparison; draft: boolean } | undefined {
  const found = loadedComparisons.comparisons.find(({ data }) => data.country === country && data.edition === edition);
  if (found === undefined) return undefined;
  if (found.data.reviewState === "REVIEWED") return { comparison: found.data, draft: false };
  return developing ? { comparison: found.data, draft: true } : undefined;
}
