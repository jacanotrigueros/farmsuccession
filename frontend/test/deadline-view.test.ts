import assert from "node:assert/strict";
import { test } from "node:test";
import { deadlinesOf } from "../src/lib/deadlines.ts";
import type { Resource } from "../../src/types/snapshot.ts";

const record = (calls: object[]): Resource => ({ id: "x", name: "Fictional aid", calls }) as unknown as Resource;
const call = (state: string, closes?: string) => ({ id: "c", name: "Call", state, closes, sourceUrl: "https://example.org" });

test("lists open and announced calls whose closing date had not passed, earliest first", () => {
  const listed = deadlinesOf(
    [record([call("OPEN", "2027-03-01"), call("UPCOMING", "2027-02-01"), call("OPEN", "2027-01-01")])],
    "2027-01-01",
  );
  assert.deepEqual(
    listed.map(({ group, closes }) => [group, closes]),
    [
      ["open", "2027-01-01"],
      ["upcoming", "2027-02-01"],
      ["open", "2027-03-01"],
    ],
  );
});

test("leaves out closed, unpublished, undated and passed calls", () => {
  const calls = [call("CLOSED", "2027-03-01"), call("NOT_PUBLISHED"), call("OPEN"), call("OPEN", "2026-12-31")];
  assert.deepEqual(deadlinesOf([record(calls)], "2027-01-01"), []);
});

test("shows a figure only where a document ties it to the call", () => {
  const figure = (sourceUrl: string) => ({ measure: "AID_PER_BENEFICIARY_MAX", label: "Max", value: 1, unit: "EUR", sourceUrl });
  const resource = {
    ...record([call("OPEN", "2027-03-01")]),
    metrics: [figure("https://example.org"), figure("https://example.org/older")],
  } as unknown as Resource;
  assert.equal(deadlinesOf([resource], "2027-01-01")[0]?.amounts.length, 1);
});

test("lists once a call recorded for several territories", () => {
  const twin = { ...record([call("OPEN", "2027-03-01")]), id: "y" } as Resource;
  const listed = deadlinesOf([record([call("OPEN", "2027-03-01")]), twin], "2027-01-01");
  assert.deepEqual(
    listed.map(({ resources }) => resources.map(({ id }) => id)),
    [["x", "y"]],
  );
});
