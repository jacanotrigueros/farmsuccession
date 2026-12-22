# Planning the 2027 edition

**Plan, 2026-12-15; updated 2026-12-22.** It records what the repository already decides about a second edition, what
would go wrong if one were started carelessly, what is now built to prevent it, and what is still to do.

## What is already decided

- **An edition is a dated snapshot** (`decisions/016`). A file records what somebody could see on one day. 2027 is a
  new pass over every record, not 2026 with the year changed.
- **The validator makes 2027 a re-reading.** A source's `consultedOn` cannot be before 1 January of the edition,
  news dates fall in the edition year, and from 2027 a record must answer every question a reader of its kind
  brings or say the source is silent (`FIRST_EDITION_WITH_ANSWERS` in `src/validate-edition.ts`).
- **Ids are kept.** A record that stopped operating stays as `DISCONTINUED` or `HISTORICAL`, and one whose page
  vanished becomes `UNKNOWN` (`decisions/015`); `npm run validate` warns on a vanished id or a page that came back
  under another one, and `npm run diff -- 2026 2027` reports what a reader would notice (`decisions/013`).
- **A retired edition stays readable** at `/<edition>/`, rebuilt from the release tag that last published it
  (`decisions/038`, `frontend/archives.json`).
- **Ingestion never merges** (`decisions/012`): a pass returns the whole file.
- **Dates for 2027 found in 2026** belong in the 2026 file, as what the page said that day. 2027 picks them up when
  it re-reads.

## What would go wrong if somebody started carelessly, and what stops it

1. **One 2027 file would have replaced the whole site.** The site used to publish the newest folder under
   `data/editions/`. **Built:** `data/current-edition.json` names the edition readers see, and `npm run validate`
   (which the publish workflow runs) refuses a declaration the site cannot honour: no files, no `eu.json`, an older
   edition missing from `frontend/archives.json`, or an archive that is still published or being prepared
   (`src/current-edition.ts`, `test/current-edition.test.ts`). Any edition newer than the declared one is simply
   being prepared and the site does not show it.
2. **The research prompt did not carry last year's file.** A pass started blind says "No file yet for 2027" and
   invents new ids. **Built:** `npm run prompt -- 2027 es/galicia` inlines the territory's 2026 file, and the 2026
   records of the layers above it, as the records to open again and never as a source of dates, amounts or statuses.
3. **The weekly watch must not ask for corrections to a frozen edition.** It already skips editions listed in
   `frontend/archives.json`. While 2027 is prepared on `develop`, both 2026 and 2027 are watched.
4. **`npm run check` asks for a report of every edition.** The first 2027 file needs `research/findings-2027.md`
   (`npm run report -- 2027`) in the same commit, and each later pass regenerates it. That is by design: a second
   edition nobody reported on would go unnoticed.
5. **A half-written edition buried the real warnings.** Judged against 2026, every record of a territory 2027 had not
   reached yet counted as a vanished record: 745 warnings for a single written territory. **Built:** the continuity
   warnings are given only for territories the new edition has written. What is still to write is what
   `npm run readiness` counts.

## The size of the job

Counted on the 2026 files on 2026-12-15.

|                                                                             |                                                              |
| --------------------------------------------------------------------------- | -----------------------------------------------------------: |
| Edition files                                                               | 249, of which 158 hold records and 91 are prepared and empty |
| Records                                                                     |                                                          733 |
| With at least one call                                                      |                                                          202 |
| With figures and no call                                                    |                                                           12 |
| With neither (candidates for a quick re-read)                               |                                                          519 |
| News items                                                                  |                                                           35 |
| Distinct pages cited                                                        |                                                        1,242 |
| Records that already leave a reader question open, and would fail from 2027 |                                                     54 (7 %) |

`npm run readiness -- 2027` recounts it at any moment from the files.

## Seeing where the pass stands

`npm run readiness -- 2027 [--today=YYYY-MM-DD]` reads the files and the readings in `reports/checks/` and writes
nothing. It sorts the records of the most recent earlier edition into three piles and counts, per territory, how many
the new edition already holds:

- **quick:** no call, figure or news; every source page was read since 1 January of the new year and its quotes were
  found; every reader question is answered;
- **full:** a call, a figure or news; a page whose quotes were not found or that no reading has reached yet; a reader
  question still open;
- **by hand:** a source no route could read, which a person opens in a browser.

Territories with a call open, upcoming or closing within two months come first. The readings are the series of the
weekly watch (`docs/source-watch.md`): with none dated 2027 or later no page counts as read and no record is quick,
and the report says so. A reading by the monitor counts as a reading (`AGENTS.md`).

It researches nothing and writes no 2027 data. Passes stay what `AGENTS.md` and `prompts/research-territory.md` say
they are, each territory in its own commit.

### Possible later: carrying over records that did not change

The quick pile could be written into the 2027 files by a workflow, as a pull request: only records with no call, no
figure and no news, whose quotes were all found by the monitor in 2027 and that already answer every reader question.
That is the scoped refresh `decisions/016` and `decisions/012` name as the thing that would overturn them, so it needs
a decision of its own, a way for a record to say "checked and unchanged on this day", and permission for the workflow
to write (`contents` and `pull-requests`), which is the founder's to grant. It also risks what the quotes cannot see:
a page whose quotes are intact and which now carries a new call. **Measure first:** run the report once the readings
are in, see how many records fall in the quick pile, and decide then.

## Order of work

1. **Before the year ends — built:** the declared current edition, the prompt that carries last year's file, the
   continuity warnings that wait for the territory to be written, the readiness report.
2. **First days of January:** put the readings of a watch run in `reports/checks/`, run `npm run readiness -- 2027`,
   and decide whether the quick pile is worth a carry-over.
3. **January to the publication date:** passes by territory, in the order the report gives, each in its own commit with
   `research/findings-2027.md` regenerated.
4. **Until 2027 is published,** corrections go into 2026 in place, as they do now.
5. **Publication day:** in one change, list 2026 in `frontend/archives.json` with the last release tag that published
   it and set `data/current-edition.json` to 2027, and make `CITATION.md` cite 2027; the gate refuses any of the three
   alone. Then release;
   `npm run checksums:edition -- 2027` and the new revision in `CITATION.md`; `npm run diff -- 2026 2027` read before
   the changelog is written.

Rehearsed end to end on a copy with a stand-in 2027 for all 320 territories (the 2026 files with new dates, not
researched) and the clock set to January 2027: validation, `check:territory`, `report`, `diff`, `readiness`, the site
build and the archive build all ran, the site published 2027 at its addresses and froze 2026 under `/2026/`. The two
things it caught are now checked by the gate: an older edition missing from the archives, and `CITATION.md` naming a
different edition from the one published.

## Decisions for the founder

- **When is 2027 published:** when every territory has had its pass, or country by country? The declared edition is
  one for the whole site. Publishing country by country would make it one per country, which touches every page's
  data source; it is not built.
- **Does the readiness check run by hand or on a schedule?** Suggested: by hand in January, then weekly until
  publication.
- **Is a carry-over worth a decision of its own,** after the numbers are in?
- **Should a territory with a 2026 file and no 2027 file stop publication?** Today nothing does: a territory dropped
  from 2027 would simply lose its pages, and `npm run readiness` is the only place that shows it.
