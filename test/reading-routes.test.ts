import assert from "node:assert/strict";
import { test } from "node:test";

import { describeUnread, loadReadingRoutes, routeFor } from "../src/reading-routes.ts";
import type { ReadingRoute } from "../src/types/reading-routes.ts";

const route: ReadingRoute = {
  host: "example.org",
  method: "PERSON",
  reason: "The host refuses automation.",
  evidence: "HTTP 403 on a fictional run.",
  reviewedOn: "2026-01-01",
  expiresOn: "2026-04-01",
};
const exception: ReadingRoute = { ...route, path: "/open/", method: "BROWSER" };

test("the longest matching path of a host decides how its page is read", () => {
  assert.equal(routeFor("https://example.org/open/a", [route, exception])?.method, "BROWSER");
  assert.equal(routeFor("https://example.org/closed", [route, exception])?.method, "PERSON");
  assert.equal(routeFor("https://other.org/", [route]), undefined);
});

test("expired advice says so instead of passing as current", () => {
  assert.match(describeUnread("https://example.org/a", [route], "2026-05-01"), /PERSON, advice expired/u);
  assert.doesNotMatch(describeUnread("https://example.org/a", [route], "2026-03-01"), /expired/u);
});

test("the committed routes are valid and name each host and path once", () => {
  const keys = loadReadingRoutes().map((entry) => `${entry.host}${entry.path ?? "/"}`);
  assert.equal(new Set(keys).size, keys.length);
});
