# 057 — One set of data, with the calls of each resource as its history

**2026-12-24.** Supersedes [038](038-a-retired-edition-stays-readable.md) and the yearly editions.

## The question

The data was split into yearly editions, each a separate copy of every file. A call opened in December
2026 closes in February 2027: which edition is it in?

## What the evidence said

What changes over time is the call, not the directory: the same aid returns with other dates, amounts and
conditions, while the organisation, the route and most of the record stay. A copy of 423 files per year
repeats what did not change and asks every correction to be made twice.

## The decision

- One file per territory under `data/`, corrected in place. Git keeps what it said before.
- `calls` is a history. A call has its dates and state and, where its source gives them for that call,
  `amounts` and `terms`. A past call is not removed or rewritten, except to correct what its own source said.
- `metrics` on a resource hold only what is true of every call.
- A source may name its `locator`; a resource may name `nextCallAt`, a page watched and never cited as evidence.
- No figure is moved onto a call unless its source names that call.
- A citable state is a Git commit ([CITATION.md](../CITATION.md)).

## What it costs

- The site has no archive of a past year; an earlier state is read from the repository.
- The rule that every record had to answer the reader's questions from 2027 on has no date to start from
  and is gone. The inventory of open questions remains (`scripts/reader-questions.ts`).

## What would overturn it

Readers needing to see the site as it was on a past date: then build it from a tag.
