import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { lostReadings } from "../src/history.ts";

const context = (year: number, history?: unknown[]) => ({
  countryContext: { consultedOn: `${year + 1}-01-01`, land: { year, hectares: year }, ...(history && { history }) },
});
const metric = (value: number, asOf: string, history?: unknown[]) => ({
  resources: [{ id: "aid", metrics: [{ measure: "BUDGET_TOTAL", label: "Budget", value, asOf, ...(history && { history }) }] }],
});

describe("figures are history", () => {
  it("refuses a newer country figure that drops the one before it", () => {
    assert.deepEqual(lostReadings(context(2023), context(2025)), ["countryContext: the land figure"]);
    const kept = [{ consultedOn: "2024-01-01", land: { year: 2023, hectares: 2023 } }];
    assert.deepEqual(lostReadings(context(2023), context(2025, kept)), []);
    assert.deepEqual(lostReadings(context(2025, kept), context(2025)), ["countryContext: an earlier reading"]);
  });

  it("refuses a record figure that overwrites the one before it", () => {
    assert.deepEqual(lostReadings(metric(30, "2026-01-01"), metric(40, "2028-01-01")), ["aid: 30 as of 2026-01-01"]);
    const kept = [{ value: 30, asOf: "2026-01-01" }];
    assert.deepEqual(lostReadings(metric(30, "2026-01-01"), metric(40, "2028-01-01", kept)), []);
  });
});
