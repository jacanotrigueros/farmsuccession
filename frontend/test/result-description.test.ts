import assert from "node:assert/strict";
import { test } from "node:test";

import { resultDescription, TERM_SEPARATOR } from "../public/result-description.js";

const result = {
  meta: { summary: "Access to documented land offers." },
  excerpt: "Land bankActive A title · A territory · An operator ... <mark>land</mark> offers",
};

test("browsing uses the record summary rather than repeated index chrome", () => {
  for (const term of ["", " ", "\t"]) {
    assert.deepEqual(
      resultDescription(result, term),
      { format: "text", value: result.meta.summary },
      "an empty query has no text match to explain: show what the record offers, not its tags and repeated title",
    );
  }
});

test("a text query keeps the contextual excerpt and its match markup", () => {
  assert.deepEqual(
    resultDescription(result, "land"),
    { format: "html", value: result.excerpt },
    "a reader who typed words needs to see where those words matched",
  );
});

test("a browsing summary remains literal source prose rather than executable markup", () => {
  const summary = "A & B <district>";
  assert.deepEqual(
    resultDescription({ ...result, meta: { summary } }, ""),
    { format: "text", value: summary },
    "metadata summaries must be assigned as text, even when they contain angle brackets or ampersands",
  );
});

test("missing summary metadata does not silently bring back the browsing excerpt", () => {
  assert.deepEqual(
    resultDescription({ excerpt: result.excerpt }, ""),
    { format: "text", value: "" },
    "an absent summary must stay absent rather than repeating unrelated index text",
  );
});

test("a record in another language than the page shows what it offers, even for a typed query", () => {
  const english = {
    meta: { summary: "Toolkit for young farmers.", language: "en" },
    excerpt: "Joven <mark>agricultor/a</mark> · Unión Europea",
  };
  assert.deepEqual(
    resultDescription(english, "joven agricultor", "es"),
    { format: "text", value: "Toolkit for young farmers." },
    "a Spanish reader who matched an English record through translated labels must see its summary, not the label list",
  );
  assert.deepEqual(
    resultDescription(english, "young farmers", "en"),
    { format: "html", value: english.excerpt },
    "a record in the page's own language keeps the excerpt that shows where the words matched",
  );
});

test("an excerpt that reaches the hidden word list, or marks nothing, gives way to the summary", () => {
  const meta = { summary: "Aid for a transfer.", language: "es" };
  for (const excerpt of [["<mark>Spanje</mark>", "Spania"].join(TERM_SEPARATOR), "All countries. A title. A territory."]) {
    assert.deepEqual(
      resultDescription({ meta, excerpt }, "Spanje", "es"),
      { format: "text", value: meta.summary },
      "a reader must see what the record offers, not the words it is findable by or the top of its page",
    );
  }
});
