# 056 — Machines read the same pages, and one open data set built from the same corpus

**Status:** adopted
**Date:** 2026-12-22

## Question

Search engines with AI answers and other automated readers could be given something made for them: a page
shown only to them, a Markdown copy of every page, one long text file, or a data set. Which of these helps a
reader find and cite the directory correctly, and which only creates a second version that can disagree with
the first?

## Evidence

- Google's own page on AI features in Search says a site needs no new machine-readable files, AI text files,
  markup or Markdown to appear in them, and that `llms.txt` is ignored. Read on 22 December 2026.
- No documentation of another search engine we found asks for a Markdown copy of each page or for a long
  text file. Bing's documents ask for clear structure, claims backed by evidence, and IndexNow to announce
  changes.
- Showing a crawler different content from a reader is cloaking. Even without the penalty, a second copy of a
  record is a second place where a date or a status can differ from the page.
- The site already published `llms.txt`, `robots.txt`, a dated sitemap, WebPage and breadcrumb structured
  data, and announced changes through IndexNow.

## Decision

- No page is served differently to a machine. There is no Markdown copy of each page and no single long text
  file of the whole corpus.
- A record's structured data states what the page already shows and nothing else: its address as `@id`, the
  day its file was published as `dateModified` (the day its sitemap entry gives), the latest day a source's
  quotations were found again as `lastReviewed`, and its sources as `citation`. A territory page states
  `dateModified` only. None of these is the day of a build (decisions/053).
- The open data is one JSON file per country and one for the European Union, a manifest, and a page, `/data/`,
  that describes them as a `Dataset`. `src/lib/open-data.ts` writes the files and the page lists them, so the
  page cannot offer a file the build did not write. The files hold each record as the corpus holds it, with the
  address of its page and its sources with the dates they were read and checked.
- They hold no quotation: those are other people's words, shown beside their source on the record's page. They
  write no absent field as `null`, `false` or an empty list.
- `llms.txt` stays, because it costs nothing and is generated from the corpus, and now names the data. No
  search engine is known to rely on it.
- Tests compare the files, the structured data, the sitemap and the pages: same addresses, same dates, same
  sources (`frontend/test/open-data.test.ts`).

## What it costs

Each build writes about 14 more files. A new field in the schema reaches the data files without anybody
choosing it, so a field that must not be published needs to be removed in `open-data.ts`.

## What would overturn it

A search engine or an AI service documenting that it reads Markdown copies or a long text file, with a
measured effect on how records are found or cited. Then the copy would be generated from the same module that
writes the data files, and its canonical address would be the record's page.
