# Minimal GoatCounter analytics

FarmSuccession measures pageviews and external referring sites without visitor profiles or analytics consent prompts. This change reduces the data read and sent by the browser; it does **not** by itself establish a legal consent exemption.

## Browser request

`SiteLayout.astro` loads `/goatcounter-minimal.js` from the same origin only when the manual publication workflow sets `PUBLIC_GOATCOUNTER_ENDPOINT` through `GOATCOUNTER_ENDPOINT`. Without an endpoint, no analytics script is included.

The first-party client sends only these parameters to the validated HTTPS GoatCounter `/count` endpoint:

- `p`: current page pathname, plus URL filter pairs that match checkboxes in that page's search form. See the 2.7.12 entry below.
- `t`: static public page title from the build-time `og:title` metadata, if present; never a search query or reader input.
- `r`: on page load, the origin of the external referring site, never its path or parameters.
- `ns=1`: suppresses session grouping for this request.
- `rnd`: request-scoped random cache buster, not an identifier for a visitor.

The client does **not** send separate campaign, screen size, event or client bot fields (`q`, `s`, `e`, `b`). GoatCounter retains its server-side bot detection. It does not access `screen`, cookies, localStorage, sessionStorage or WebDriver indicators. It honours DNT and GPC signals without writing an opt-out identifier. It sends a beacon with a 1×1 image fallback.

A separate network request still reaches GoatCounter. The service receives the source IP and ordinary HTTP headers, including `User-Agent` and `Accept-Language` when the browser transmits them. Disabling their statistical storage does not prevent receipt. The site applies `strict-origin-when-cross-origin` to prevent transmission of the current page's full URL as the HTTP `Referer` to external origins.

## Data collection settings

The current implementation is intended to store pageviews and external referrals. Keep Sessions and Individual pageviews disabled in Settings → Data collection, with `ns=1` as an additional safeguard. Keep Screen size, Location regions, and campaigns disabled.

**Potential additions based on normal HTTP request metadata:** browser and operating system family from `User-Agent`, and country inferred from the IP address. These categories appear in the AEPD guidance on consent-exempt, aggregate audience measurement (browser, device type and geographic area). Their collection still requires the legal and contractual checks below. Both are enabled in the account (checked on 4 December 2026).

Do not enable the GoatCounter Language metric merely because `Accept-Language` is ordinarily present: language is not expressly listed in the Spanish AEPD guide's catalogue of permitted exemption metrics. The requested content language is already visible from paths such as `/es/` and `/de/`.

The privacy text is published in twelve languages through `frontend/src/lib/words.ts`. Match that text to the actual deployed collection settings. The account keeps aggregate statistics for 400 days (checked on 4 December 2026).

## Compliance audit — 29 November 2026

**Release decision for hosted GoatCounter: NO-GO for
claiming a proven no-consent exemption across the EU.** The minimal client is
technically verified and the desired dimensions are available, but the
contractual and cross-border legal requirements are not fully evidenced. This
is not a finding that the current site is necessarily unlawful.

### Verified from primary sources

- **Spain / AEPD:** the January 2024 audience-measurement guidance, pages 3–5,
  explicitly includes pageviews, daily aggregated referrers, browser/device
  type, and daily aggregated origin geography among statistics potentially
  exempt from consent. Language from `Accept-Language`, raw session tracking,
  and individual user profiles are not included in that list. The provider
  must act solely for the site's purposes, keep data separate between
  publishers, and be bound by the GDPR Article 28 terms set out on page 4–5.
  The site operator must document its assessment. Retention of data obtained
  through exempt tools is limited to 25 months.
- **EDPB:** final Guidelines 2/2023 (7 October 2024), paragraphs 33, 43,
  47–51 and 54–56, state that asynchronous JavaScript requests, pixel
  tracking, and some collection via IP/HTTP headers can fall within Article
  5(3) ePrivacy. The guidance does **not** conclude that consent is always
  required: national exemptions still have to be assessed. Avoid claiming
  that a first-party script or no cookies automatically removes ePrivacy.
- **GoatCounter hosted service:** official privacy statement (8 June 2025)
  says per-day/per-hour tables are aggregated, the original full User-Agent
  and IP are not stored in statistical records, the operator is Martin
  Tournoij in Ireland, and the service's infrastructure is hosted at
  Hetzner in Finland and Germany. Its terms (16 January 2020) state that
  each site owner is responsible for complying with applicable laws.
  Its source (`settings.go`, `handlers/count.go`) shows that one
  `User-Agent` toggle governs **both** browser and OS family/version, while
  `Country` separately uses an IP-to-geolocation lookup.
- **France / CNIL:** April 2026 official FAQ Q9–10 confirms a conditional
  audience-measurement exemption but requires an **easily accessible
  objection mechanism** when processing is based on legitimate interests.
  DNT/GPC support alone does not amount to a directly accessible opt-out
  on the website. This PR has no site-visible objection control.
- **Germany / Niedersachsen supervisory authority:** the §25 TDDDG
  exemption for terminal access is interpreted narrowly, including
  embedded third-party services. The Spanish exemption list cannot be
  extrapolated to all EU member states.
- **Italy / Garante:** third-party audience analytics can be treated as
  technically necessary only under special conditions, including aggregated
  single-site statistics, IP minimisation, and no joining with other datasets.

### What cannot be verified from public records

1. **No public GoatCounter-hosted Article 28 DPA found** in the operator's
   published Terms of Use, Privacy Policy or GDPR consent documentation,
   or independent targeted searches. This is NOT proof no private
   agreement exists, but a public privacy policy is not a substitute for
   binding Article 28 processor terms. Therefore this check **fails as
   an evidentiary gate**, not as a conclusion that the provider is unlawful.
2. **Private dashboard settings are not accessible** through the GitHub
   repository. The `GOATCOUNTER_ENDPOINT` build variable does not reveal
   which dashboard metrics are enabled, nor whether the site's configured
   `data_retention` is **400 days**. Do not assert these settings have been
   inspected. A failed attempt to read connected browser tabs confirmed
   that the originating local browser context is not accessible here.
3. **No final cross-EU exemption certification.** EDPB explicitly leaves
   the application of national exceptions to the competent authorities,
   including different implementations in France, Germany and Italy.

### Configuration decision

| GoatCounter setting            | Decision now                                            | Technical/legal grounds                                                                    |
| ------------------------------ | ------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Pageviews                      | Keep intended                                           | Core audience measurement, aggregated                                                      |
| Referrer                       | Keep intended                                           | Origins only, never referring paths/queries                                                |
| User-Agent (browser + OS)      | **Do not enable in hosted account on this audit alone** | Technically eligible under the AEPD guide; processor and national compliance not evidenced |
| Country                        | **Do not enable in hosted account on this audit alone** | IP-based geography potentially permitted; same remaining blockers                          |
| Language                       | Keep off                                                | Not expressly on AEPD exemption list                                                       |
| Screen size, Regions           | Keep off                                                | More granular data not required for this directory                                         |
| Sessions, Individual pageviews | Keep off                                                | Correlation/personal-journey data unnecessary                                              |
| Campaigns                      | Keep off                                                | Purpose limitation; URL parameter risks                                                    |

The decision here is to **limit integration to the develop branch**, not to activate additional
account settings or publish a claim of EU-wide consent exemption. The precise
blockers have now been investigated, not merely deferred: a missing
demonstrable Article 28 agreement for hosted GoatCounter and no accessible
objection mechanism for French users. A legitimate-interest assessment
also needs documenting. Without these, the editor cannot honestly certify
the configured service as meeting the listed requirements.

### Audited sources

- https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf
- https://www.aepd.es/preguntas-frecuentes/2-rgpd/12-encargados-de-tratamiento
- https://www.edpb.europa.eu/system/files/documents/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf
- https://www.goatcounter.com/help/privacy
- https://www.goatcounter.com/help/terms
- https://www.goatcounter.com/help/gdpr
- https://github.com/arp242/goatcounter/blob/main/settings.go
- https://github.com/arp242/goatcounter/blob/main/handlers/count.go
- https://cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ
- https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience
- https://www.lfd.niedersachsen.de/faq/faq-telekommunikation-digitale-dienste-datenschutzgesetz-tdddg-206449.html
- https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9677876

## European public-site benchmark and free options — 29 November 2026

The project specifically evaluated whether important public-sector sites provide
a free, low-maintenance pattern that can be copied without adding a consent
banner. **Result: retain the current GoatCounter implementation for now; do
not add another analytics service or change GitHub Pages, DNS, or billing.**
The EEA/CNIL model supports our commitment to aggregate, minimized
statistics, but does not document hosted GoatCounter's Article 28 contract.

Observed official site policies:

- **EEA** (eea.europa.eu/en/privacy): Matomo operated by EEA inside EU/EEA,
  aggregate statistics by default, masks two IP bytes, honors DNT.
- **CNIL** (cnil.fr/fr/gestion-des-cookies): Matomo audience measurement
  without a home-page consent banner, with a directly accessible objection
  control; the provider must demonstrate that the configured product meets
  the French audience-measurement exemption.
- **EFSA** (efsa.europa.eu/es/personal-data-protection): Piwik PRO's
  short-lived, country-level basic audience measurement without consent;
  consent enables more detailed recurring-visitor measurement.
- **European Commission**, **EDPB**, **European Parliament**, **Council of
  the EU**, **ECB**, and **ENISA**: explicit consent models for richer
  analytics/cookies, often with visitor IDs, sessions, more detailed
  geolocation or marketing metrics. These are not technically equivalent
  to FarmSuccession's minimized client.

Verified no-cost candidates for our existing static GitHub Pages deployment:

- **Cloudflare Web Analytics:** Free. Cloudflare explicitly documents use on
  an unproxied site by adding a JS snippet, without moving DNS or hosting.
  Dashboard dimensions include page paths, referrers, browser, OS, device
  type, and country; six months of reports, sampling after the first seven
  days. Cloudflare publishes a DPA. But the beacon also performs real-user
  performance measurement, introduces a new service/provider (including
  relevant international transfer analysis), and vendor privacy claims alone
  do **not** establish an exemption under all applicable national ePrivacy
  rules. Requires a new Cloudflare account and unique site token, neither
  accessible from this repository. No change is justified under the owner's
  no-new-service preference.
- **Umami Cloud Hobby:** Free for one site, 100,000 events/month and six
  months of history, with an expressly incorporated DPA. But its official
  documentation says it creates anonymous **session IDs from website ID,
  visitor IP, User-Agent and rotating salt**. This is more correlation than
  our `ns=1` model; not chosen.
- **Matomo self-hosted:** Free source software with official CNIL-compatible
  configuration guidance. It requires a long-running application server,
  database, upgrades and operational monitoring outside GitHub Pages. Not
  zero-maintenance or necessarily zero-cost; not chosen.
- **Piwik PRO Core:** Official Piwik community confirmation says its formerly
  free Core tier **ended in February 2026**. Not a free option.

**Implementation decision:** Reuse the already implemented DNT/GPC handling,
path-only URLs, origin-only referrals and disabled sessions from the EEA-style
aggregate approach. Do not enable browser/OS/country on the hosted GoatCounter
account based merely on other websites' disclosures. Do not substitute a
Cloudflare/Umami snippet until a definite service and account have been chosen
and legal obligations have been checked. Preserve existing production
analytics; this change must remain unpublished until the release checks pass.

Sources:

- https://www.eea.europa.eu/en/privacy
- https://www.cnil.fr/fr/gestion-des-cookies
- https://www.cnil.fr/fr/cookies-solutions-pour-les-outils-de-mesure-daudience
- https://www.efsa.europa.eu/es/personal-data-protection
- https://commission.europa.eu/cookies-policy_en
- https://www.edpb.europa.eu/edpb-cookie-policy_en
- https://www.europarl.europa.eu/privacy-policy/en/cookies-policy
- https://www.consilium.europa.eu/es/about-site/cookies/
- https://www.ecb.europa.eu/services/data-protection/privacy-statements/html/ecb.privacy_statement_cookiepolicy.en.html
- https://www.enisa.europa.eu/about-enisa/cookies
- https://developers.cloudflare.com/web-analytics/about/
- https://developers.cloudflare.com/web-analytics/get-started/
- https://developers.cloudflare.com/web-analytics/data-metrics/dimensions/
- https://developers.cloudflare.com/web-analytics/faq/
- https://www.cloudflare.com/cloudflare-customer-dpa/
- https://umami.is/pricing
- https://docs.umami.is/docs/metric-definitions
- https://umami.is/terms
- https://community.piwik.pro/t/will-the-free-piwik-pro-remain-active-after-february-2026/5300

## Legal release gate

The AEPD's January 2024 guidance allows specified consent-exempt audience measurements subject to purpose limitation, aggregation and safeguards. Eliminating JavaScript reads and visitor identifiers does **not** guarantee an EU-wide exemption. The EDPB Guidelines 2/2023 examine asynchronous JavaScript requests and tracking pixels under ePrivacy Article 5(3).

Before publishing as consent-exempt analytics, document:

1. Applicable ePrivacy exemption and Article 6 GDPR lawful basis.
2. An Article 28 GDPR processor agreement with GoatCounter hosted service, permitted purposes, subprocessors, retention and international transfers. Its public privacy policy alone does not establish this.
3. The actual dashboard settings, privacy disclosures in all supported languages and retention.
4. A production-equivalent network capture verifying the complete `/count` request, no unnecessary parameters, no analytics cookies/storage writes and no duplicate pageviews.

Status on 4 December 2026: the third point is checked; the first two remain open. The maintainer has decided to publish with the endpoint set meanwhile. If they cannot be established, build with the endpoint unset. Do not describe it as legally certified banner-free solely on the basis of technical minimisation.

## Primary sources

- https://github.com/arp242/goatcounter/blob/main/handlers/count.go
- https://github.com/arp242/goatcounter/blob/main/settings.go
- https://www.goatcounter.com/help/privacy
- https://www.goatcounter.com/help/sessions
- https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf
- https://www.edpb.europa.eu/documents/guideline/guidelines-22023-on-technical-scope-of-art-53-of-eprivacy-directive_en

## Selected statistical scope — 30 November 2026

The editor selected the existing hosted GoatCounter integration with aggregate pageviews, public titles, external referring origins, country and browser/OS statistics as the intended scope, with no banner or infrastructure change. The latter two dimensions use IP and User-Agent metadata already received by the provider. This supersedes the earlier narrower _target_, not the evidentiary release gate or the currently unverified dashboard configuration. The public notice describes the dimensions conditionally, explains technical connection data for external providers, and attributes the non-retention of full IP and User-Agent in visit statistics to GoatCounter's privacy statement. No new browser reads or request parameters are needed for these dimensions. Keep sessions, individual pageviews, screen size, regional location, language and campaigns off.

Comparable public disclosures and source code provide implementation precedents, not regulatory approval or evidence of a private DPA:

- NetSec: https://netsec-cost.eu/privacy.html and https://github.com/EISSeuropa/netsec.github.io/blob/main/privacy.html — research-network site on GitHub Pages with the official GoatCounter client, country and browser/OS statistics and declared interest in measuring research communication.
- openESM: https://openesmdata.org/privacy/ and https://github.com/openesm-project/openesm/blob/main/website/layouts/partials/extend_head.html — static GitHub Pages project acknowledging external providers' receipt of technical metadata.
- SimulaCiencia: https://simulaciencia.es/aviso-legal/ and https://github.com/jrgrijota/simulaciencia/blob/main/src/analytics.js — Spanish educational project declaring country and browser statistics.

No new evidence of the hosted service's Article 28 agreement or a cross-EU exemption was established by these examples. The earlier legal release gate remains in force.

## Simplified URL measurement — 30 November 2026

The editor selected ordinary pageview measurement instead of custom search events or a manually maintained referring-URL allowlist. The search interface is unchanged. The client removes every `q` and `looking` parameter: the latter carries the same search text into the report form. Other URL parameters and external referring paths are sent when available. Fragments and referring URL credentials are excluded. Internal referrals are omitted. No search events are generated; filters are visible only when present at page load, not while the search changes in the browser. GoatCounter may normalize paths and remove campaign parameters; the client does not send its separate campaign field.

Other arbitrary parameters or referring paths can contain personal data. This narrower exclusion is not a guarantee of anonymous data or a legal exemption. Review actual URL contents, purpose limitation, provider settings and the existing legal release gate before activation.

This section describes releases up to 2.7.10. See the next one for what the client sends now.

## Only known filters and referring sites — 4 December 2026

Excluding two known fields still let any other parameter through: an email address in a newsletter link, an
advertising click identifier, the search text nested in a report link, or the query of another search engine in a
referring address. The client now works the other way round and sends only what it knows: the page path, the site's
own search filters with code-like values, and the origin of the referring site. A test keeps its list of filters equal
to the search's.

The account settings read that day: retention 400 days; Referrer, User-Agent and Country enabled; Individual
pageviews, Sessions, Size, Region and Language disabled. The legal points above that remain open are not settled by this change.

## Count search filter choices — 4 December 2026 (2.7.12)

Only a search page contributes filters to `p`. The client matches each URL name and value against
the checkboxes rendered in that page's search form and emits matching pairs once, in form order.
Search text and every other URL parameter stay in the browser.

After the search updates its address, it dispatches a local `searchchange` event. A changed filter
selection counts as an ordinary pageview, under the same `p` format as a page load and without `r`.
The client waits three seconds without a filter change and sends any pending count on `pagehide`.
Typing does not schedule or delay a count. Clearing all filters cancels a pending count, and returning
to the last counted selection before another one is counted avoids a repeat. The local event itself
never goes to GoatCounter.

The tests cover the outgoing request and check that national and European search pages render
unique filter pairs. The account settings and legal assessment above still apply.
