# 052 — A notice that reserves nothing does not keep a record out

**Status:** adopted
**Date:** 2026-12-14

## Decision

A source whose legal notice neither grants nor reserves the uses a record makes — or reserves them only in general
words, such as a bare copyright line — is recorded in `config/source-terms.json` with the ground `UNRESERVED`, and
the publish gate lets its records through. Until now such a host was recorded as `NO_PERMISSION` and kept out: the
project did not publish on silence.

The record keeps what every record here has: our own description, a link to the page, and short quotes in the page's
language, each one tied to a claim the record makes, with the date it was read. The footer's promise stands: an
organisation that asks to be taken out is taken out, and its host is then recorded as `REQUEST_WITHDRAWAL` or
`NO_PERMISSION`.

Nothing changes for a notice that reserves the uses expressly — prior consent required, reproduction forbidden — or
for an organisation that said no: those hosts stay out until a permission says otherwise.

## Why

Most public bodies never answer a request, and most of their notices say nothing about quoting. Treating that silence
as a refusal left useful public resources undocumented while the organisations themselves never objected. A short,
attributed quote that shows where a statement comes from is what makes a record checkable, and it is the use the
quotation exception exists for. The withdrawal promise covers the case where an organisation reads it differently.

## Consequences

- The schema gains `UNRESERVED`; it requires the notice's address and keeps both uses `UNKNOWN`, so a reading cannot
  claim more than the notice says.
- The Landeskulturfonds Tirol record withdrawn on 26 November 2026 returns. Perspektive Landwirtschaft's host is
  `UNRESERVED` as well, but the pages its records cited have moved, so those records return only after a new reading.
- What reopens this: an organisation or an authority objecting to a quote published under it.
