# 054 — The sources are watched weekly, and the watch asks only for what needs a person

**2026-12-15.** `.github/workflows/sources.yml` reads every cited page each week and writes a report on
an issue. [`docs/source-watch.md`](../docs/source-watch.md) says how to read it. FisheriesSuccession
runs the same watch.

## What happened

A check run by hand on 15 December flagged five pages of the fisheries corpus. One had changed: it had
published the next season's deadline while the record still said closed. The other four were about the
checker: a page filled in by a script, an act on EUR-Lex that answers programs with a holding page, a
passing bot challenge, and a gazette that renders in the browser.

## The decision

1. **Two days, then a change.** Monday reads, Tuesday reads again what did not pass (decisions/025).
2. **A second route only clears.** The Publications Office's copy of an act, or the page rendered by
   Chrome, may show that a quote is still there. It can never make a page fail.
3. **A refusal is answered by a person.** A 403, a 429, a holding page or a challenge is not asked
   again another way; no challenge is solved and no address rotated. Such a page is listed to be read
   by hand and is never counted as verified (decisions/007).
4. **The report proposes, a person decides.** It shows the passage now standing where a quote was, the
   records that rest on it, periods the calendar has closed, and dated lines that are new. No record is
   changed by the watch.

## What was rejected

**A model inside the workflow.** The deterministic report already shows the old and the new sentence
side by side. It is worth trying only if reading the ambiguous cases turns out to cost real time, on
those cases alone and with no power to write or to dismiss.

**Silencing known false alarms in a list.** The list would outlive the reason for it. What is reported
once is remembered by what was missing and what stands in its place, so it returns when either changes.

## What it does not see

A call announced on a page no record cites, and a document replaced at the same address. Watching the
official indexes of calls is the next thing to try.
