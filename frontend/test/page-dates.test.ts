import assert from "node:assert/strict";
import { test } from "node:test";
import { fingerprint, writtenPages, statedDates } from "../scripts/page-dates.ts";

test("every hand-written page is dated, and the date belongs to the words it shows", () => {
  const pages = writtenPages();
  assert.ok(pages.size > 0, "no about or history page was found in dist/: this check would pass without checking anything");
  const stated = statedDates();
  const stale = [...pages].filter(([page, text]) => stated[page]?.text !== text).map(([page]) => page);
  assert.deepEqual(
    stale,
    [],
    "the words of these pages changed without their date: run `npm run build && npm run page-dates && npm run build`",
  );
});

test("a paragraph that only the published build carries moves no date", () => {
  const page = "<main><p>Words.</p></main>";
  const published = '<main><p>Words.</p><p data-build-only class="mt-3">We count visits.</p></main>';
  assert.equal(fingerprint(published), fingerprint(page));
});
