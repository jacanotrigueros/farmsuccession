# Security policy

## What there is to attack

This project publishes a static site and a public dataset. It has no accounts, no
cookies and no server of its own, so the usual surface is mostly absent. Two outside
services can receive a request from it: Formspree, only when a reader sends the report
form, and GoatCounter, when the publishing build configures it (see
[`PRIVACY.md`](PRIVACY.md)). What it does do is **read public pages from
the open internet and store what they said**, which is where the real risks are:

- a cited page returning something hostile to whatever parses it;
- a dependency of the checks being compromised;
- the published data being altered to say something a source never said;
- the site shipping a third-party request it never promised.

Reports about any of these are welcome.

## Reporting

Use GitHub's private vulnerability reporting on this repository (Security →
Report a vulnerability). Please do not open a public issue for something
exploitable.

Include what you did, what happened, and what you expected. A proof of concept is
welcome; please do not run anything against third-party portals on this project's
behalf — their pages are read politely, one request at a time, and a burst of
traffic traced back here costs the project the access it depends on.

This is a single-maintainer project. Expect an acknowledgement within a few days
rather than within hours.

## What the checks already do about it

Stated so a reviewer can see where the lines are:

- **Certificate verification is never disabled.** Two official portals serve an
  incomplete TLS chain; the missing public intermediates are committed, pinned by
  fingerprint, and each is installed only after it is shown to be a real
  intermediate, not self-signed, issued and signed by a root the runtime already
  trusts, and unexpired. See [`decisions/008`](decisions/008-complete-a-tls-chain.md).
- **A fetched page is never executed.** It is read as text or as PDF text, and
  nothing in it is evaluated, rendered or followed except redirects.
- **A response body is bounded** and a larger one is cancelled rather than held in
  memory.
- **The checker identifies itself** rather than posing as a browser, and visits one
  host at a time with a pause between requests.
- **Dependencies are pinned to exact versions** and kept few on purpose. The
  production dependencies are a JSON Schema validator, its format package, an HTML
  entity decoder and a PDF text extractor; the site adds Astro and Tailwind.
- **No advisory is open.** `npm audit` answers with zero for the root project and the site as of
  23 December 2026. The one that was open, CVE-2026-93748 in `http-cache-semantics`, no longer
  appears with the release the lock file now holds; [`decisions/017`](decisions/017-an-advisory-with-no-patch.md)
  keeps how it was assessed. Remote images stay switched off, and a test keeps them off.
- **What builds the site cannot publish it.** Every action is pinned to a commit, only the deploy
  job may write to Pages, and tests in `test/workflows.test.ts` fail when either stops being true.
- **The published site is cookie-free**, and reading it contacts no third party except
  the optional, minimized GoatCounter count. A change that introduced another request
  would be a bug of the same seriousness as a security defect.

## Out of scope

Reports that a cited third-party portal is itself insecure, or that its page is
wrong, belong with that portal. If one of them publishes something that makes our
record wrong, that is a data correction and the fastest route is an issue with the
page and the date.
