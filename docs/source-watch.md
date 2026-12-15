# The weekly source watch

`.github/workflows/sources.yml` re-reads every cited page each week and writes a report as a comment on
one issue, labelled `source-watch`. It publishes nothing and changes no file.

## The week

- **Monday, 05:17 UTC:** every cited page is read.
- **Tuesday, 05:17 UTC:** whatever did not pass, or carried something new, is read again, and the
  report is posted.

Nothing to do means no comment; a run that does not finish says so on the same issue. To run it by
hand: Actions → Source watch → Run workflow. `report` writes a report now; without a reading from an
earlier day nothing in it is confirmed.

## How a page is read

1. A plain request, as `npm run check:sources` does.
2. If that did not pass, a second route: the Publications Office's copy for an act on EUR-Lex, or else
   the page rendered by Chrome, which covers text a script adds later.

A second route only clears quotes; it never turns a page into a failure. A host that refuses (403,
429, a holding page or a challenge) is not asked again another way. The requests always name the
checker. No challenge is solved and no address is rotated.

## What the report holds, and what to do

| Section           | Means                                                              | Do                                            |
| ----------------- | ------------------------------------------------------------------ | --------------------------------------------- |
| New changes       | A quote was missing on two days. Shows what stands there now       | Paste the block to an assistant; check; merge |
| Periods past due  | A record still says open or upcoming after its date                | Look for an extension or a new call           |
| Something new     | Dated or priced lines, or documents, that were not there last week | Look for a new call, deadline or rate         |
| Read by hand      | No route could read it. **Not verified**                           | Search the quotes; tick the box               |
| Failed once       | One reading says nothing                                           | Nothing                                       |
| Already announced | Still not corrected                                                | Correct the record                            |

Pages of records with a period close are listed first. A ticked page rests for four weeks, unless a
record has a period close or what is being looked for changes. A tick changes no data and no verdict.
An announced change is new again when another quote goes missing or the figures in its place change.

The full report and the readings are attached to the run as an artifact. A readings file can be
committed into `reports/checks/` to join the series.

## A run that dies halfway

Each page is written to `reports/watch/partial.jsonl` as soon as its reading is final. The workflow tries
the run up to three times, and an attempt that finds that file for the same phase and day reads only the
pages that are missing. The file is deleted when the run finishes. If all three attempts fail, nothing is
reported as read and the `unfinished` job says so in the issue.

## Monday notice

On Monday nothing is confirmed, so the run stays quiet, with one exception: a page behind a record whose
period is open, upcoming or closes within 60 days, and that failed, could not be read or carries new
dated or priced lines, is posted as a provisional notice that day. A deadline that is published after
Monday's reading would otherwise be seen only in the report of the following Tuesday, which may be too late.

## Editions

Every edition the site still shows as current is watched. An edition listed in
`frontend/archives.json` is frozen and is left alone.

## Where it runs

GitHub runs schedules only from the default branch, `develop` here, so nothing is scheduled until this
is merged there. It switches schedules off in a public repository after 60 days without activity. The
job is skipped while the repository is private.

## Not covered

- A new call announced on a page no record cites, such as a portal's index of calls.
- A change inside a linked document whose address stays the same.
- New content with no date, amount or document in it.
- The reference for "new" lives in the Actions cache; if it is lost, one week has no comparison and the
  report says so.
