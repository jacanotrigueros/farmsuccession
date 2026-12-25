import { figureLines } from "../src/history.ts";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { lostReadings } from "../src/history.ts";

const context = (year: number, history?: unknown[]) => ({
  countryContext: { consultedOn: `${year + 1}-01-01`, land: { year, hectares: year }, ...(history && { history }) },
});
const metric = (value: number, asOf: string, history?: unknown[]) => ({
  resources: [{ id: "aid", metrics: [{ measure: "BUDGET_TOTAL", label: "Budget", value, asOf, ...(history && { history }) }] }],
});

const callAmount = (value: number) => ({
  resources: [{ id: "aid", calls: [{ id: "2026", amounts: [{ measure: "BUDGET_TOTAL", value, asOf: "2026-01-01" }] }] }],
});

const leaseFigure = (label: string, value: number, history: unknown[] = []) => ({
  measure: "AID_PER_BENEFICIARY_MAX",
  label,
  value,
  asOf: "2026-01-01",
  history,
});

const fleetContext = (consultedOn: string, fleet: number, history?: unknown[]) => ({
  countryContext: { consultedOn, fleet: { fleet }, economy: { value: 1 }, ...(history && { history }) },
});

describe("figures are history", () => {
  it("refuses a newer country figure that drops the one before it", () => {
    assert.deepEqual(lostReadings(context(2023), context(2025)), ["countryContext: the reading of 2024-01-01"]);
    const kept = [{ consultedOn: "2024-01-01", land: { year: 2023, hectares: 2023 } }];
    assert.deepEqual(lostReadings(context(2023), context(2025, kept)), []);
    assert.deepEqual(lostReadings(context(2025, kept), context(2025)), ["countryContext: an earlier reading"]);
  });

  it("refuses a record figure that overwrites the one before it", () => {
    assert.deepEqual(lostReadings(metric(30, "2026-01-01"), metric(40, "2028-01-01")), ["aid: 30 as of 2026-01-01"]);
    const kept = [{ value: 30, asOf: "2026-01-01" }];
    assert.deepEqual(lostReadings(metric(30, "2026-01-01"), metric(40, "2028-01-01", kept)), []);
  });

  it("refuses losing a figure by removing it, or by changing its source", () => {
    const removed = { resources: [{ id: "aid" }] };
    assert.deepEqual(lostReadings(metric(30, "2026-01-01"), removed), ["aid: 30 as of 2026-01-01"]);
    assert.deepEqual(lostReadings(metric(30, "2026-01-01"), { resources: [] }), ["aid: 30 as of 2026-01-01"]);
    const moved = metric(30, "2026-01-01");
    Object.assign(moved.resources[0]!.metrics[0]!, { sourceUrl: "https://example.org/other" });
    assert.deepEqual(lostReadings(metric(30, "2026-01-01"), moved), ["aid: 30 as of 2026-01-01"]);
  });

  it("refuses overwriting the amount of a call", () => {
    assert.deepEqual(lostReadings(callAmount(30), callAmount(40)), ['aid call "2026": 30 as of 2026-01-01']);
  });

  it("refuses folding a figure into another of the same measure", () => {
    const before = { resources: [{ id: "aid", metrics: [leaseFigure("short lease", 18), leaseFigure("long lease", 22)] }] };
    const after = { resources: [{ id: "aid", metrics: [leaseFigure("long lease", 22, [{ value: 18, asOf: "2026-01-01" }])] }] };
    assert.deepEqual(lostReadings(before, after), ["aid: 18 as of 2026-01-01"]);
  });

  it("refuses a new consultation date that does not keep the earlier reading whole", () => {
    const partial = fleetContext("2026-06-01", 2, [{ consultedOn: "2026-01-01", fleet: { fleet: 1 } }]);
    assert.deepEqual(lostReadings(fleetContext("2026-01-01", 1), partial), ["countryContext: the reading of 2026-01-01"]);
    const whole = fleetContext("2026-06-01", 2, [{ consultedOn: "2026-01-01", fleet: { fleet: 1 }, economy: { value: 1 } }]);
    assert.deepEqual(lostReadings(fleetContext("2026-01-01", 1), whole), []);
  });

  it("refuses a record figure reusing the figure a call continues in", () => {
    const kept = leaseFigure("call", 2);
    const before = { resources: [{ id: "aid", metrics: [leaseFigure("programme", 2)], calls: [{ id: "2026", amounts: [kept] }] }] };
    const after = { resources: [{ id: "aid", calls: [{ id: "2026", amounts: [kept] }] }] };
    assert.deepEqual(lostReadings(before, after), ["aid: 2 as of 2026-01-01"]);
  });
});

void it("the ledger counts equal figures and reads the headline figures", () => {
  const metric = { measure: "BUDGET_TOTAL", value: 5, asOf: "2026-01-01" };
  const lines = figureLines({ headline: { fishingVessels: 1 }, resources: [{ id: "a", metrics: [metric, { ...metric }] }] });
  assert.equal(lines.filter((line) => line.startsWith("a|BUDGET_TOTAL|5|")).length, 2);
  assert.equal(lines.filter((line) => line.startsWith("headline|")).length, 1);
});
