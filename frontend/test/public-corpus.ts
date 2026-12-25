import { loadSnapshots } from "../../src/snapshots.ts";
import { loadTerritories } from "../../src/territories.ts";
import { publicSnapshots } from "../src/lib/publication.ts";

const loaded = loadSnapshots({});
export const published = publicSnapshots(loaded.snapshots);
export const publicCountryCodes = published.flatMap(({ data }) => (data.schemaId === "country-snapshot" ? [data.country] : []));
export const publicJurisdictions = Object.entries(loadTerritories().jurisdictions).filter(
  ([country]) => country === "EU" || publicCountryCodes.includes(country),
);
