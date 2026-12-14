# 053 — Every address in the sitemap carries a date somebody stated

**Status:** adopted
**Date:** 2026-12-14

## Question

A sitemap may date a page or say nothing. A date invented from the day of a build claims a freshness that is not
there; no date leaves a reader of the sitemap unable to tell that the words of a page changed. Which pages get one,
and from where?

## Evidence

On 14 December the published sitemap left the "about" page and the history page undated in every language, and
`/eu/` too. The European Union file's date had been given to `/`, so `/eu/` never received it. No territory file can
date a page whose words are written by hand.

## Decision

- A page built from data takes the date its territory file gives. `/eu/` takes the Union file's, and the home page,
  which counts and lists every file, takes the latest of them.
- A page written by hand takes the date stated in `frontend/page-dates.json`, beside a fingerprint of its words. When
  the words change and the date does not, a test fails and the sitemap leaves the date out. `npm run page-dates`
  restates it. A change of style or markup moves no date.
- No date is the day of a build.

## What it costs

A change of words in an "about" or history page needs a second command before the checks pass.

## What would overturn it

A source of truth that dates hand-written words by itself, such as their own data file with a publication date.
