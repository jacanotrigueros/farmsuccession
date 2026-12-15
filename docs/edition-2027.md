# Planning the 2027 edition

**Proposal, 2026-12-15. Nothing here is built.** It records what the repository already decides about a
second edition, what would go wrong if one were started today, and what a workflow can and cannot do for it.

## What is already decided

- **An edition is a dated snapshot** (`decisions/016`). A file records what somebody could see on one day. 2027 is a
  new pass over every record, not 2026 with the year changed.
- **The validator makes 2027 a re-reading.** A source's `consultedOn` cannot be before 1 January of the edition,
  news dates fall in the edition year, and from 2027 a record must answer every question a reader of its kind
  brings or say the source is silent (`FIRST_EDITION_WITH_ANSWERS` in `src/validate-edition.ts`).
- **Ids are kept.** A record that stopped operating stays as `DISCONTINUED` or `HISTORICAL`; `npm run validate`
  warns on a vanished id or a page that came back under another one, and `npm run diff -- 2026 2027` reports what
  a reader would notice (`decisions/013`).
- **A retired edition stays readable** at `/<edition>/`, rebuilt from the release tag that last published it
  (`decisions/038`, `frontend/archives.json`).
- **Ingestion never merges** (`decisions/012`): a pass returns the whole file.
- **Dates for 2027 found in 2026** belong in the 2026 file, as what the page said that day. 2027 picks them up when
  it re-reads.

## What would go wrong if somebody started today

1. **One 2027 file would replace the whole site.** `currentEdition` in `frontend/src/lib/corpus.ts` is the newest
   folder under `data/editions/`. The next release after the first 2027 file lands on `develop` would publish a
   site made of that one file. A declared current edition (one line in the repository, checked by a test) would
   make preparation safe.
2. **The research prompt does not carry last year's file.** For a territory with no file yet `npm run prompt`
   says "No file yet for 2027. Write it." A pass that starts blind invents new ids, which is exactly the break
   `validate` warns about. It should inline the previous edition's file, marked as something to re-read and
   never to copy dates or amounts from.
3. **The weekly watch must not ask for corrections to a frozen edition.** It already skips editions listed in
   `frontend/archives.json`. While 2027 is prepared on `develop`, both are watched.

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

## What a workflow can do

A workflow has no model, no third-party service and read-only access to the repository, so it cannot research
anything. What it can do is the part that costs hours of attention:

- **Read every page the 2026 records cite, on the first days of January,** with the same monitor that runs weekly
  (`docs/source-watch.md`). A reading by the monitor counts as a reading (`AGENTS.md`).
- **Sort each record into three piles:** every quote still found and nothing time-bound (a candidate to re-read
  quickly); has a call, a figure, news, a missing quote or an unread page (needs a full pass); unreadable by any
  route (needs a person, in a browser).
- **Report progress** on one issue, "Edition 2027": per territory, how many records are done, in which pile the
  rest are, and how many questions each still leaves open, counted from `data/editions/2027`.
- **Put the territories in order:** first those with calls open or about to open, then the rest.

It cannot write 2027 data. Passes stay what `AGENTS.md` and `prompts/research-territory.md` say they are, each
territory in its own commit.

### Possible later: carrying over records that did not change

The first pile could be written into the 2027 files by a workflow, as a pull request: only records with no call,
no figure and no news, whose quotes were all found by the monitor in 2027 and that already answer every reader
question. That is the scoped refresh `decisions/016` and `decisions/012` name as the thing that would overturn
them, so it needs a decision of its own, a way for a record to say "checked and unchanged on this day", and
permission for the workflow to write (`contents` and `pull-requests`), which is the founder's to grant. It also
risks what the quotes cannot see: a page whose quotes are intact and which now carries a new call. **Measure
first:** run the readiness report once, see how many records fall in the first pile, and decide then.

## Order of work

1. **Before the year ends:** the declared current edition, the prompt that carries last year's file, a test that
   says what a half-prepared edition may and may not do.
2. **First days of January:** run the readiness workflow; decide whether the first pile is worth a carry-over.
3. **January to the publication date:** passes by territory, in the order the report gives, each in its own commit.
4. **Until 2027 is published,** corrections go into 2026 in place, as they do now.
5. **Publication day:** list 2026 in `frontend/archives.json` with the last release tag that published it; release;
   `npm run checksums:edition -- 2027` and the new revision in `CITATION.md`; `npm run report` for
   `research/findings-2027.md`; `npm run diff -- 2026 2027` read before the changelog is written.

## Decisions for the founder

- **When is 2027 published:** when every territory has had its pass, or country by country? The site shows one
  edition at a time, so the second needs a change to how the current edition is chosen.
- **Does the readiness workflow run by hand or on a schedule?** Suggested: by hand in January, then weekly until
  publication.
- **Is a carry-over worth a decision of its own,** after the numbers are in?
