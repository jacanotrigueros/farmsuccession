# 051 — Optional aggregate analytics with GoatCounter

**Status:** adopted
**Date:** 2026-11-28

## Decision

Use the hosted GoatCounter service to understand which pages are visited and which referrers
bring readers to FarmSuccession. The public endpoint is `https://farmsuccession.goatcounter.com/count`.
The publishing workflow reads it from the `GOATCOUNTER_ENDPOINT` repository variable and passes it
to the static build. If the variable is unset, the site emits no GoatCounter script and makes no
analytics request.

The script is loaded asynchronously from `https://gc.zgo.at/count.js`. The Content Security Policy
allows only that script host and the configured `/count` endpoint (including its image fallback).
No other external subresource or analytics connection is allowed.

The GoatCounter account is configured with sessions, individual pageviews, User-Agent, screen size,
country, region and language collection disabled. Referrer collection is enabled. Data retention is
400 days. The public privacy page describes these settings when the tracker is enabled and links to
GoatCounter's privacy policy. GoatCounter does not write cookies or browser storage for tracking.

## Consequences

- The site remains static and does not require DNS, hosting or a server-side change.
- The analytics script adds a small asynchronous request; page content and search do not depend on it.
- The repository variable is configuration, not a secret. Setting it and publishing a release is a
  separate maintainer action; creating this change alone does not activate tracking on the live site.
- Historical archived editions remain frozen and do not load the tracker.
- Analytics may be unavailable to visitors who block GoatCounter; this does not affect the site.

## Update, 4 December 2026

Since release 2.7.7 a first-party script replaces `count.js`, and no external script host is allowed. The account now
collects referrer, User-Agent (browser and system) and country; sessions, individual pageviews, screen size, region and
language stay disabled. `frontend/ANALYTICS.md` and `PRIVACY.md` describe the current request.
