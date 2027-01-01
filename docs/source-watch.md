# The weekly source watch

`.github/workflows/sources.yml` re-reads every cited page each week and writes a report as a comment on
one issue, labelled `source-watch`. It publishes nothing and changes no file.

## The week

- **Monday, 05:17 UTC:** every cited page is read.
- **Tuesday, 05:17 UTC:** whatever did not pass, or carried something new, is read again, and the
  report is posted.

Nothing to do means no comment; a run that does not finish says so on the same issue. To run it by
hand: Actions → Source watch → Run workflow. `report` writes a report now; without a reading from an
earlier day of the same UTC week nothing in it is confirmed. A saved reading is reused only while
the URL and its set of quotes still match the current records.

## The territory check

With Monday's reading, `check:territory` runs over every territory whose data file was committed in the
last eight days. To run it by hand: Run workflow, phase `territories`, and in `territories` write
`changed`, `all` or names such as `es es/galicia`. The run fails if any territory fails, and its summary
names them. It reads public pages and writes nothing. The territories are split by country into up to
eight jobs that run side by side; each job's summary names its own failures. Locally: `npm run check:territories -- changed`.

An instrument that a region has not answered is listed as pending and does not fail this run. A pull
request into `develop` is stricter: `check:territories -- --offline --against <base>` applies the whole
gate, without the network, to every territory whose data file or brief it changes, and to the regions of
a country whose expected instruments change. Pages nobody could read are listed with the way to read
them, from `config/reading-routes.json`; that advice expires and never turns a page into a pass.

## The browser check

With Tuesday's report, and with a `report` or `browsers` run by hand, a second job opens the published site in
Chromium, Firefox and WebKit (Safari's engine), at phone and desktop width: the home, the search,
every country page and one record of each. It fails on a page that does not answer, has no heading,
is wider than the screen, has a broken image or a script error, and keeps a picture of it. In Chromium it
also runs axe's WCAG 2.2 A and AA rules and fails on any violation; that does not replace a person's review. Locally:
`npx playwright install` once, then `npm run check:browsers`.

## Two depths of reading

A record with a call or a figure needs its quotes read again. A record without them only has to be
shown to still exist. The report lists the pages to check by hand in those two groups.

## How a page is read

1. A plain request, as `npm run check:sources` does.
2. If that did not pass, a second route: the Publications Office's copy for an act on EUR-Lex, or else
   the page rendered by Chrome, which covers text a script adds later.

A second route can supply positive quote matches. An error page or an empty result supplies no
matches. The watch does not render a host that refused automation (for example with 403, 429, a
202 holding page or a challenge). For EUR-Lex acts, the Publications Office copy is available from a
separate official host. The requests name the checker. The watch solves no challenges and rotates no
addresses. Access errors stay unchecked. A 404, a 410 or a recognised not-found page can supply
evidence of a page-level failure.

The fallback queue runs up to three host groups at a time. Requests within each group are serial
and paced, including requests to the Publications Office. The run log includes phase times for
plain fetches, official copies, Chrome and issue publication.

## What the report holds, and what to do

| Section                  | Means                                                                                  | Do                                        |
| ------------------------ | -------------------------------------------------------------------------------------- | ----------------------------------------- |
| Act now: changed or gone | Confirmed on two days: a page is gone, or a quote behind a call or figure is not there | Check the evidence and correct the record |
| Act now: periods past    | A record still says open or upcoming after its date                                    | Look for an extension or a new call       |
| Act now: new content     | New dated or priced lines on a page behind a near period                               | Look for a new call, deadline or rate     |
| Can wait                 | The same, on records with no call, figure or near period                               | Leave it for the review month             |
| Read by hand             | No route could read it. **Not verified**                                               | Search the quotes; tick the box           |
| Failed once              | One reading says nothing                                                               | Nothing                                   |
| Already announced        | Still not corrected                                                                    | Correct the record                        |

A reworded quote can change who may apply without changing a figure, so "can wait" is an order of
work, never a finding that the meaning held.

Pages of records with a period close are listed first. A ticked page rests for four weeks from the
date of the report containing the checkbox. A near period or a change to the quote list brings it
back sooner. Ticks on older reports without a quote fingerprint cannot be reused. A tick changes no
data and no verdict. An announced change is new again when another quote goes missing or the figures
in its place change.

A page can have a confirmed missing quote and a separate unconfirmed one in the same report. A
one-day lead does not enter the reference for a previously seen page, so it remains eligible for
confirmation when it appears on both days of a later week.

The full report and the readings are attached to the run as artifacts. A readings file can be
committed into `reports/checks/` to join the series.

## A run that dies halfway

Each finished page is written to `reports/watch/partial.jsonl`. A process retry in the collection
job uses entries from the same phase and UTC day. The collection job has read-only repository access
and uploads its evidence as an Actions artifact. The publication job reads that artifact and has
issue-write permission. It installs no packages and makes no requests to cited sites.

Publication can retry without reading the sites again. It skips any report parts already posted for
that workflow run, commits issue state after the report is posted, then saves the cache files.
Issue state is compressed and can spill into bot comments on the same issue. The issue body
references any such comments, so deleting them removes the saved state. GitHub's **Re-run failed jobs**
can retry a failed publication with the original readings. The separate failure job posts a notice
when the watch did not finish and GitHub allows the notice job to run.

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
  report says so. A page with no reference uses its first readable observation to start one.
