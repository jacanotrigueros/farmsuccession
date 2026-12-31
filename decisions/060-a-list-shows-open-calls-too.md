# 060 — A list shows open calls, not only closed ones

**2026-12-31.** Extends [049](049-filter-search-by-documented-open-calls.md) to the lists of a country page.

## The question

How does a list of first-establishment aid say where each call stands, briefly, without the static page
claiming that something is open?

## What the evidence said

- The list named a call only when a record had a single one and it was closed. On 31 December 2026 the Spanish
  page of FarmSuccession labelled most grants closed and said nothing about Galicia, La Rioja or Bizkaia, whose
  dated calls were open or about to open. Read together, the page suggested that everything was closed.
- Some territory summaries said "open until" a date already past. The summary is hand-written prose, so nothing
  refreshes it.

## The decision

- Each listed grant shows its leading call as an icon and a date: an open padlock and the closing date, a clock and
  the opening date, or a closed padlock and the word for closed. The word or date always accompanies the icon.
- The HTML carries the documented dates with a neutral icon. The browser chooses the line for the reader's day.
- On the closing day the neutral icon stays: several sources close at midday or in the afternoon, and the call
  records a day, not an hour.
- A call without documented dates never gets an open padlock.
- A summary keeps its calls and dates, because readers and search engines use them, but states them as a dated
  window ("from … to …"), which stays true afterwards, instead of saying that a call is open.

## What it costs

The list no longer prints the day the source was read; the record it links to does. A summary can still describe an
older call once a newer one exists.

## What would overturn it

Closing hours recorded as data, or evidence that readers miss the consultation date in the list.
