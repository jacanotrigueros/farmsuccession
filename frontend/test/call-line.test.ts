import assert from "node:assert/strict";
import { test } from "node:test";
import { leadingCalls, lineFor } from "../public/apply.js";

const window = { state: "OPEN", opens: "2026-12-23", closes: "2027-01-22" };

test("a list line follows the reader's day through a documented window", () => {
  assert.equal(lineFor(window, "2026-12-22"), "upcoming");
  assert.equal(lineFor(window, "2026-12-23"), "open");
  assert.equal(lineFor(window, "2027-01-21"), "open");
  assert.equal(lineFor(window, "2027-01-23"), "closed");
});

test("the closing day shows its date without an open padlock, because the closing hour is not known", () => {
  assert.equal(lineFor(window, "2027-01-22"), "dates");
});

test("an upcoming call opens on its documented day", () => {
  const call = { state: "UPCOMING", opens: "2027-01-25", closes: "2027-02-26" };
  assert.equal(lineFor(call, "2027-01-24"), "upcoming");
  assert.equal(lineFor(call, "2027-01-25"), "open");
});

test("missing dates never produce an open padlock, and an explicit closure wins over a later date", () => {
  assert.equal(lineFor({ state: "OPEN" }, "2027-01-01"), "dates");
  assert.equal(lineFor({ state: "UPCOMING", opens: "2026-12-01" }, "2027-01-01"), "dates");
  assert.equal(lineFor({ state: "CLOSED", closes: "2027-06-30" }, "2027-01-01"), "closed");
});

test("a list leads with the open call, not with the closed one filed before it", () => {
  const calls = [
    { id: "2026", state: "CLOSED", opens: "2026-03-10" },
    { id: "2027", ...window },
  ];
  assert.deepEqual(
    leadingCalls(calls, "2026-12-31").map(({ id }) => id),
    ["2027"],
  );
});
