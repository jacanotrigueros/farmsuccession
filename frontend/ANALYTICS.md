# Minimal GoatCounter analytics

FarmSuccession measures pageviews and external referring sites without visitor profiles or analytics consent prompts. This change reduces the data read and sent by the browser; it does **not** by itself establish a legal consent exemption.

## Browser request

`SiteLayout.astro` loads `/goatcounter-minimal.js` from the same origin only when the manual publication workflow sets `PUBLIC_GOATCOUNTER_ENDPOINT` through `GOATCOUNTER_ENDPOINT`. Without an endpoint, no analytics script is included.

The first-party client sends only these four parameters to the validated HTTPS GoatCounter `/count` endpoint:

- `p`: current page **pathname only**, without search parameters or fragment.
- `r`: external referring **origin only**, if available, without path, parameters or fragment.
- `ns=1`: suppresses session grouping for this request.
- `rnd`: request-scoped random cache buster, not an identifier for a visitor.

The client does **not** send `q`, `s`, `t`, `e` or `b`: campaigns, screen size, title, events or client bot signals. It does not access `screen`, cookies, localStorage, sessionStorage or WebDriver indicators. It honours DNT and GPC signals without writing an opt-out identifier. It sends a beacon with a 1×1 image fallback.

A separate network request still reaches GoatCounter. The service receives the source IP and ordinary HTTP headers, including `User-Agent` and `Accept-Language` when the browser transmits them. Disabling their statistical storage does not prevent receipt. The site applies `strict-origin-when-cross-origin` to prevent transmission of the current page's full URL as the HTTP `Referer` to external origins.

## Data collection settings

The current implementation is intended to store pageviews and external referrals. Keep Sessions and Individual pageviews disabled in Settings → Data collection, with `ns=1` as an additional safeguard. Keep Screen size, Location regions, and campaigns disabled.

**Potential additions based on normal HTTP request metadata:** browser and operating system family from `User-Agent`, and country inferred from the IP address. These categories appear in the AEPD guidance on consent-exempt, aggregate audience measurement (browser, device type and geographic area). Their collection still requires the legal and contractual checks below. The proposed privacy disclosure must not describe these statistics as enabled until the GoatCounter dashboard settings have actually been updated.

Do not enable the GoatCounter Language metric merely because `Accept-Language` is ordinarily present: language is not expressly listed in the Spanish AEPD guide's catalogue of permitted exemption metrics. The requested content language is already visible from paths such as `/es/` and `/de/`.

The privacy text is published in twelve languages through `frontend/src/lib/words.ts`. Match that text to the actual deployed collection settings, including the aggregated retention period (currently stated as 400 days).

## Legal release gate

The AEPD's January 2024 guidance allows specified consent-exempt audience measurements subject to purpose limitation, aggregation and safeguards. Eliminating JavaScript reads and visitor identifiers does **not** guarantee an EU-wide exemption. The EDPB Guidelines 2/2023 examine asynchronous JavaScript requests and tracking pixels under ePrivacy Article 5(3).

Before publishing as consent-exempt analytics, document:

1. Applicable ePrivacy exemption and Article 6 GDPR lawful basis.
2. An Article 28 GDPR processor agreement with GoatCounter hosted service, permitted purposes, subprocessors, retention and international transfers. Its public privacy policy alone does not establish this.
3. The actual dashboard settings, privacy disclosures in all supported languages and retention.
4. A production-equivalent network capture verifying the complete `/count` request, no unnecessary parameters, no analytics cookies/storage writes and no duplicate pageviews.

If these cannot be established, leave this PR unmerged or build with the endpoint unset. Do not describe it as legally certified banner-free solely on the basis of technical minimisation.

## Primary sources

- https://github.com/arp242/goatcounter/blob/main/handlers/count.go
- https://github.com/arp242/goatcounter/blob/main/settings.go
- https://www.goatcounter.com/help/privacy
- https://www.goatcounter.com/help/sessions
- https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf
- https://www.edpb.europa.eu/documents/guideline/guidelines-22023-on-technical-scope-of-art-53-of-eprivacy-directive_en
