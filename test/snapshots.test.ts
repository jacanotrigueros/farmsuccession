import assert from "node:assert/strict";
import { test } from "node:test";

import { identityFromPath, SCOPE_LEVELS_BY_SNAPSHOT } from "../src/snapshots.ts";

test("a file's location says which territory and year it must be about", () => {
  assert.deepEqual(identityFromPath("eu.json"), { schemaId: "eu-snapshot" });
  assert.deepEqual(identityFromPath("countries/es.json"), {
    schemaId: "country-snapshot",
    country: "ES",
  });
  assert.deepEqual(identityFromPath("hubs/es/canarias.json"), {
    schemaId: "hub-snapshot",
    country: "ES",
    hub: "canarias",
  });
  assert.deepEqual(identityFromPath("regions/es/galicia.json"), {
    schemaId: "regional-snapshot",
    country: "ES",
    region: "galicia",
  });
});

test("Windows path separators read the same as POSIX ones", () => {
  assert.deepEqual(identityFromPath("regions\\es\\galicia.json"), {
    schemaId: "regional-snapshot",
    country: "ES",
    region: "galicia",
  });
});

test("a file the layout does not define has no identity, rather than a guessed one", () => {
  for (const stray of [
    "notes.json",
    "2026/eu.json",
    "regions/es.json",
    "regions/ES/galicia.json",
    "countries/esp.json",
    "2026/provinces/es/lugo.json",
    "regions/es/galicia.txt",
    "eu/extra.json",
  ]) {
    assert.equal(identityFromPath(stray), null, `"${stray}" is not a data file and must not pass as one`);
  }
});

test("a resource may only be as wide as the file it sits in", () => {
  assert.deepEqual(SCOPE_LEVELS_BY_SNAPSHOT["eu-snapshot"], ["EU"]);
  assert.deepEqual(
    SCOPE_LEVELS_BY_SNAPSHOT["country-snapshot"],
    ["NATIONAL", "SUBREGIONAL"],
    "a country file may hold a service its provider runs for one part of the country only",
  );
  assert.deepEqual(
    SCOPE_LEVELS_BY_SNAPSHOT["hub-snapshot"],
    ["REGIONAL"],
    "a hub layer holds what applies to every one of its regions, so nothing narrower belongs there",
  );
  assert.deepEqual(
    SCOPE_LEVELS_BY_SNAPSHOT["regional-snapshot"],
    ["REGIONAL", "SUBREGIONAL", "LOCAL"],
    "only a region file can hold a provincial or municipal resource",
  );
});
