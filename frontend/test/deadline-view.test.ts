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
