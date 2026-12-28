import assert from "node:assert/strict";
import { test } from "node:test";

import { planShards, selectSpecs, specOf, touchedSpecs } from "../scripts/check-territories.ts";

const FILES = ["eu.json", "countries/es.json", "regions/es/galicia.json"];

test("a data file is checked under the name check:territory knows it by", () => {
  assert.deepEqual(FILES.map(specOf), ["eu", "es", "es/galicia"]);
  assert.equal(specOf("hubs/es/canarias.json"), "es/canarias");
  assert.throws(() => specOf("territories.json"), /not a territory data file/u);
});

const changed = () => ["regions/es/galicia.json", "regions/es/gone.json", "territories.json"];

test("changed takes only the data files that changed and still exist", () => {
  assert.deepEqual(selectSpecs(["changed"], FILES, changed), ["es/galicia"]);
});

test("all takes every data file and named territories are taken as given", () => {
  assert.deepEqual(
    selectSpecs(["all"], FILES, () => []),
    ["eu", "es", "es/galicia"],
  );
  assert.deepEqual(
    selectSpecs(["es", "es/galicia"], FILES, () => []),
    ["es", "es/galicia"],
  );
});

test("shards keep a country whole and balance the weight", () => {
  const weights: Record<string, number> = { es: 5, "es/galicia": 4, fr: 6, it: 2, eu: 1 };
  const shards = planShards(Object.keys(weights), (spec) => weights[spec] ?? 0, 2);
  assert.deepEqual(shards, [
    { name: "es", territories: "es es/galicia" },
    { name: "fr it eu", territories: "fr it eu" },
  ]);
  assert.deepEqual(
    planShards([], () => 0),
    [],
  );
});

test("a changed brief touches its territory as much as a changed data file", () => {
  assert.deepEqual(
    touchedSpecs(["research/es/galicia.json", "research/es/country.json", "data/eu.json", "data/regions/es/gone.json"], FILES),
    ["es/galicia", "es", "eu"],
  );
});
