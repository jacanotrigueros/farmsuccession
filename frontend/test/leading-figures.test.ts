import assert from "node:assert/strict";
import { test } from "node:test";
import { leadingCalls } from "../public/apply.js";
import { figuresOf, leadingFigures } from "../src/lib/leading.ts";
import type { Resource } from "../../src/types/snapshot.ts";

type Window = { opens?: string; closes?: string; value?: number; state?: string };
const resource = (...calls: Window[]) =>
  ({
    calls: calls.map(({ value, state = "OPEN", ...dates }, index) => ({
      id: String(index),
      name: `Call ${index}`,
      state,
      ...dates,
      consultedOn: "2026-01-01",
      ...(value !== undefined && { amounts: [{ measure: "AID_PER_BENEFICIARY_BASE", label: "Premium", value }] }),
    })),
  }) as unknown as Resource;
const values = (of: Resource) => leadingFigures(of, "2026-06-01").map(({ value }) => value);

test("an open call leads over one about to open, and one about to open over a closed one", () => {
  const closed = { state: "CLOSED", closes: "2025-12-31", value: 1 };
  const open = { opens: "2026-05-01", closes: "2026-07-01", value: 2 };
  const next = { state: "UPCOMING", opens: "2027-01-01", value: 3 };
  assert.deepEqual(values(resource(closed, next, open)), [2]);
  assert.deepEqual(values(resource(closed, next)), [3]);
});

test("parallel open calls all lead, and a call with no dates is not lost behind a closed one", () => {
  assert.deepEqual(values(resource({ closes: "2026-07-01", value: 1 }, { closes: "2026-08-01", value: 2 })), [2, 1]);
  assert.deepEqual(values(resource({ state: "CLOSED", closes: "2025-12-31", value: 1 }, { value: 2 })), [2]);
});

test("an older amount never stands in for a later call that states none", () => {
  assert.deepEqual(values(resource({ state: "CLOSED", closes: "2025-01-01", value: 1 }, { state: "CLOSED", closes: "2026-01-01" })), []);
});

test("a call that opens after the build takes the headline on the reader's day", () => {
  const two = resource({ opens: "2026-05-01", closes: "2026-07-01", value: 1 }, { state: "UPCOMING", opens: "2026-08-01", value: 2 });
  const calls = two.calls as unknown as Array<{ id: string; state: string; opens?: string; closes?: string }>;
  const leading = (day: string) => leadingCalls(calls, day).map(({ id }) => id);
  assert.deepEqual([leading("2026-06-01"), leading("2026-09-01")], [["0"], ["1"]]);
  assert.deepEqual(
    figuresOf(two, "2026-06-01").map(({ value, shown }) => [value, shown]),
    [
      [1, true],
      [2, false],
    ],
    "the page carries the later figure, out of sight, for the browser to turn to",
  );
});
