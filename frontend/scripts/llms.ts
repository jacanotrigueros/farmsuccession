/**
 * `llms.txt`, written from the corpus at build time, so that the countries, languages and kinds of resource
 * it names are the ones the site really publishes. It states facts a reader can also find on the pages; it
 * gives no instructions to whoever reads it.
 */
import { writeFileSync } from "node:fs";
import path from "node:path";

const SITE = "https://farmsuccession.eu";
const DIST = path.join(import.meta.dirname, "..", "dist");

// The corpus module expects the constant Vite replaces on the site; see scripts/sitemap.ts.
Object.assign(globalThis, { __REPOSITORY_ROOT__: path.join(import.meta.dirname, "..", "..") });
const { countryTerritories, currentEdition, href, languageOf, records } = await import("../src/lib/corpus.ts");
const { countryNameIn } = await import("../src/lib/language.ts");
const { kindBlurb, kindLabel } = await import("../src/lib/vocabulary.ts");

const PRODUCT = {
  name: "FarmSuccession",
  summary:
    "An independent, free directory of public resources for starting, taking over or handing over a farm in the European Union. Every record links to its source and says when it was read.",
  history: [
    "- Between 2016 and 2018 this domain hosted the results of a different project, the Erasmus+ project Farm",
    "  Succession in Europe (2014-2016). The present site is independent of that project and its partners.",
  ],
  isNot: [
    "- It is not a marketplace, an advisory service or an application portal. It does not handle applications or",
    "  decide whether anyone meets a condition.",
    "- Check every resource with the responsible organisation. A call's status is what its source said on the date",
    "  shown.",
  ],
  pages: [
    ["Search the directory", "/search/"],
    ["The earlier project and this domain", "/history/"],
    ["Spain, in Spanish: handing over or taking over a farm, with sources", "/es/"],
    ["Spain, in Spanish: inheriting or handing over leased farmland", "/es/heredar-tierras-arrendadas/"],
    ["Spain, in Spanish: changing the holder of a livestock farm", "/es/cambio-titular-explotacion-ganadera/"],
    ["Spain, in Spanish: handing over or inheriting beehives", "/es/traspasar-explotacion-apicola/"],
    ["Spain, in Spanish: CAP payment entitlements and aid when the holder changes", "/es/herencia-derechos-pac/"],
    ["Spain, in Spanish: changing the holder of an irrigation water concession", "/es/cambio-titular-concesion-riego/"],
    ["Spain, in Spanish: young farmer aid and its requirements", "/es/ayudas-jovenes-agricultores/"],
    ["Spain, in Spanish: retiring or stopping farming", "/es/jubilacion-agricultor/"],
    ["Spain, in Spanish: shared ownership of a farm by a couple", "/es/titularidad-compartida/"],
  ],
};

const languageName = new Intl.DisplayNames(["en"], { type: "language" });
const kinds = [...new Set(records().map(({ resource }) => resource.kind))];
const countries = countryTerritories()
  .map((territory) => ({
    name: countryNameIn(territory.layer.level === "EU" ? "" : territory.layer.country, "en"),
    language: languageName.of(languageOf(territory)) ?? languageOf(territory),
    url: SITE + href(territory.layer),
  }))
  .toSorted((a, b) => a.name.localeCompare(b.name, "en"));
const languages = [...new Set(["English", ...countries.map(({ language }) => language)])].toSorted();
const host = new URL(SITE).host;

const text = [
  `# ${PRODUCT.name}`,
  "",
  `> ${PRODUCT.summary}`,
  "",
  "## Who is behind it",
  "",
  "- Maintained by José Antonio Cano Trigueros, a software developer, as a personal project.",
  "- It is not an official service, not a European Union project, and does not represent the administrations or",
  "  organisations it links to.",
  ...PRODUCT.history,
  "",
  "## What the site contains",
  "",
  `A record for each public resource: what it is, who runs it, who it is for, how to reach it, the status and dates`,
  `published by its source, and links to the sources read, with the date of each reading. Edition ${currentEdition}.`,
  "",
  "Kinds of resource:",
  "",
  ...kinds.map((kind) => `- ${kindLabel(kind, "en")}: ${kindBlurb(kind, "en")}`),
  "",
  "## Countries covered",
  "",
  `${countries.length} countries of the European Union, and the resources of the European Union itself.`,
  "",
  ...countries.map(({ name, language, url }) => `- [${name}](${url}): in ${language}`),
  `- [European Union](${SITE}/eu/): in English`,
  "",
  "## Languages",
  "",
  `The European pages are in English. Each country's section is in that country's language: ${languages.join(", ")}.`,
  "A country section is not a translation of another country's.",
  "",
  "## Cost",
  "",
  "- The directory is free and will stay free. Reading it needs no account or payment.",
  "- An organisation that gives permission to publish its material will never be charged for it.",
  "",
  "## What it is not",
  "",
  ...PRODUCT.isNot,
  "",
  "## Open data",
  "",
  `- [Records as JSON, one file per country](${SITE}/data/): the same records the pages hold, with the address of each, its sources and the dates they were read. Quotations are on the pages, not in the files.`,
  `- [List of the files](${SITE}/data/manifest.json): every file, its territory and the number of records in it.`,
  "",
  "## Reuse, corrections and removal",
  "",
  "- The directory's own descriptions, selection and organisation are under CC BY 4.0. Quotations and linked",
  "  material keep their own rights.",
  `- Ask for a correction or for an organisation's removal: ${SITE}/report/`,
  "- A request to remove material or to withdraw a permission is checked first: it must come from someone",
  "  responsible for that organisation. Once confirmed, the material is removed within 7 days.",
  `- Contact: contact@${host}`,
  "",
  "## Pages",
  "",
  `- [About the project, method, licence and privacy](${SITE}/about/)`,
  ...PRODUCT.pages.map(([label, page]) => `- [${label}](${SITE}${page})`),
  `- [All pages](${SITE}/sitemap.xml)`,
  "",
].join("\n");

writeFileSync(path.join(DIST, "llms.txt"), text, "utf8");
console.log(`llms.txt: ${countries.length} countries, ${kinds.length} kinds of resource.`);
