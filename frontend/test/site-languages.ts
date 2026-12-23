import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const DATA = path.join(import.meta.dirname, "..", "..", "data");
const read = (file: string) => JSON.parse(readFileSync(path.join(DATA, file), "utf8"));
const edition = read("current-edition.json").edition as string;
const { jurisdictions } = read("territories.json") as { jurisdictions: Record<string, { lang: string }> };
const root = path.join(DATA, "editions", edition);
const json = (dir: string) => readdirSync(dir).filter((file) => file.endsWith(".json"));
const hasRecords = (file: string) => (JSON.parse(readFileSync(file, "utf8")) as { resources: unknown[] }).resources.length > 0;
const countries = json(path.join(root, "countries"))
  .filter((file) => {
    const regions = path.join(root, "regions", file.slice(0, -".json".length));
    return (
      hasRecords(path.join(root, "countries", file)) ||
      (existsSync(regions) && json(regions).some((region) => hasRecords(path.join(regions, region))))
    );
  })
  .map((file) => file.slice(0, -".json".length).toUpperCase());

/** How many languages the built site speaks: English for Europe's pages and one for each country with records. */
export const siteLanguages = new Set(["en", ...countries.flatMap((code) => (jurisdictions[code] ? [jurisdictions[code].lang] : []))]).size;
