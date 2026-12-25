import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { currentFigures } from "../src/amounts.ts";
import type { Resource } from "../src/types/snapshot.ts";

const amount = (value: number) => ({
  measure: "AID_PER_BENEFICIARY_BASE" as const,
  label: "Premium",
  value,
  unit: "EUR" as const,
  asOf: "2026-01-01",
  sourceUrl: "https://example.org/notice",
});
const call = (id: string, opens: string, value?: number) => ({
  id,
  name: `Call ${id}`,
  state: "CLOSED" as const,
  opens,
  sourceUrl: "https://example.org/notice",
  consultedOn: "2026-01-01",
  ...(value === undefined ? {} : { amounts: [amount(value)] as [ReturnType<typeof amount>] }),
});

describe("the figures a page leads with", () => {
  it("names the latest call, whatever order the calls are recorded in", () => {
    const resource = { calls: [call("2027", "2026-12-10", 30), call("2025", "2025-09-05", 25)] } as unknown as Resource;
    assert.deepEqual(
      currentFigures(resource).map(({ value, label }) => [value, label]),
      [[30, "Premium · Call 2027"]],
    );
  });

  it("never stands an older call's amount in for a latest call that states none", () => {
    const resource = { calls: [call("2025", "2025-09-05", 25), call("2027", "2026-12-10")] } as unknown as Resource;
    assert.deepEqual(currentFigures(resource), []);
  });
});
