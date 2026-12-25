# 058 — A figure keeps its earlier readings

**2026-12-25.**

## The question

A country's figures and a record's amounts are read on a day and change later. Replacing them loses what
was published before and when it was read.

## The decision

- The current figure stays where it was, so the page shows the latest one.
- What it replaces moves to `history`: in a metric, `value`, `asOf` and `sourceUrl`; in `countryContext`,
  the whole block with the day it was read. Nothing is removed.
- `ingest` refuses an answer that drops a reading. A correction of our own mistake is edited by hand.
- The history of a record's figures is published in the open data; the history of country figures stays in the
  data files. The pages show neither until there is a second reading to compare.

## What it does not do

Hand edits are not guarded, only what `ingest` writes.
It does not find newer figures: the Eurostat queries name their year, so a new year is only seen when
somebody looks for it.
