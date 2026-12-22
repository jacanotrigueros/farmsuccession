# 057 — Two ways of leaving a farm are compared from official texts, and nothing unreviewed is published

**Status:** adopted
**Date:** 2026-12-23

## Question

Readers who search for how to sell a farm, or how to hand it over, find lists of aid and agencies but not a plain
reading of what the law itself says about each route. A side-by-side comparison would answer that. It also
carries the risk that sinks this kind of page: a summary of legal and tax rules that says more than the texts do,
or that nudges a reader towards one route. What shape lets it be useful without becoming advice, and what keeps a
draft from reaching readers?

## Evidence

- Spain's civil code, rural lease law, tax laws and agricultural payment regulations were read on the official
  pages of the State Official Gazette and the Tax Agency on 22 December 2026, and every statement of the first
  comparison rests on a passage copied from one of them. An independent reviewer read each one against its
  page in four rounds, and the corrections are in the data.
- The two agencies' terms of reuse allow commercial reuse and adaptation on conditions (cite the body with a link,
  mark consolidated law as informational, keep the update date, never suggest the body takes part). They are in
  `config/source-terms.json`, read on 23 December 2026.
- The comparison is a visual one by country; regional particulars belong to separate pages, not to it.

## Decision

- A comparison is a data file of its own, `data/comparisons/<edition>/<iso>.json`, described by
  `schema/exit-comparison.schema.json`. It is not a field of the country file: a country file documents what
  exists, one source per resource, while a comparison reads rules across several laws that no resource owns.
- Statements are written once and cells point at them. Each statement says who it applies to, under which regime
  and on which condition, and carries every passage it rests on. Seven questions are shared by every country;
  a cell the texts do not answer is a stated evidence state, and the words "Sin información oficial verificada"
  are the last resort for it, not a place to put what has not been looked for.
- It ranks nothing and says nothing about a particular holding. Kinds of statement describe what the text says
  (documented advantage, documented limitation, distinction), never which route is better. The limits of a
  national reading (foral regimes, regional taxes) are shown with it.
- `reviewState` is `DRAFT` until a person has read every statement against its page and sets `REVIEWED` with the
  day. An agent never sets it. A draft appears in the development server, marked as a draft, and in no build; a test
  fails if one reaches a built page.
- `src/validate-comparison.ts` holds what the schema cannot: references resolve, an address is part of the page its
  source names, a refused host cannot back a statement, both columns have verified content, prose is in the
  country's language, and a source that is listed is cited. The gate runs it with the editions.
- One component, `FarmExitComparison.astro`, renders it for any country in the words of the comparison's
  language, which `lib/exit-comparison.ts` holds and refuses to guess. It sits on the country page, after the
  records and before the figures, so no existing section moves. Quotes are never folded away. The credit lines
  the agencies ask for, the update dates and the "informational text, not official" notice are part of it.

## Consequences

- Adding France or Italy is a data file, its sources' readings in the register and a block of words, not a new
  template.
- Publishing the Spanish comparison needs a person to read it and set `REVIEWED`, and the permissions gate to pass on
  the release commit. Until then it is invisible to readers.
- What reopens this: a source's terms changing, a reviewer finding a statement the page does not support, or
  evidence that readers take a column as a recommendation.
