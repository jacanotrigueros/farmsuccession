import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { citedQueries, latestYear } from "../src/figure-years.ts";

const API = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/";

describe("a newer year of a cited figure", () => {
  it("is asked for once per query and country, so a newer year of one does not hide another's", () => {
    const texts = [
      `"${API}demo?lang=en&time=2023&geo=ES"`,
      `"${API}demo?lang=en&time=2024&geo=FR"`,
      `"${API}demo?lang=en&time=2022&geo=ES"`,
    ];
    assert.deepEqual(citedQueries(texts), [
      { dataset: "demo", latestUrl: `${API}demo?lang=en&geo=ES&lastTimePeriod=1`, year: 2023 },
      { dataset: "demo", latestUrl: `${API}demo?lang=en&geo=FR&lastTimePeriod=1`, year: 2024 },
    ]);
  });

  it("is read from the time dimension, and an answer without one says nothing", () => {
    assert.equal(latestYear({ dimension: { time: { category: { index: { "2024": 0, "2025": 1 } } } } }), 2025);
    assert.equal(latestYear({ error: [{ status: 400 }] }), undefined);
  });
});
