# Privacy and aggregate audience measurement

FarmSuccession is a personal, independent public directory of European farm-succession resources. We **do measure aggregate use of the website** to understand which resources are consulted and improve the directory. We do **not** seek to identify readers, build profiles, recognise recurring visitors or correlate their journeys across pages.

The public privacy notice is rendered on each country's **About → Privacy** page, in the language of that page, from `frontend/src/lib/words.ts`. This repository document describes the implementation and intended limits. See also [frontend/ANALYTICS.md](frontend/ANALYTICS.md) for the exact request format and the release checks.

## Controller and contact

FarmSuccession is maintained by José Antonio Cano Trigueros. Privacy requests and corrections can be sent to [contact@farmsuccession.eu](mailto:contact@farmsuccession.eu).

## What is collected

When `GOATCOUNTER_ENDPOINT` is supplied by the manual publishing workflow, a minimal script served by FarmSuccession sends a request to the hosted GoatCounter service:

| Information         | What is sent or received                                                             | Purpose and retention                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Page                | Path, plus filter choices offered by the page's search form; no other URL parameters | Aggregate pageview counts                                                                              |
| External referrer   | On page load, the referring site only (for example `https://example.org`)            | Aggregate referring-site counts                                                                        |
| Request time        | Recorded by the receiving server                                                     | Aggregate counts over time                                                                             |
| IP address          | Received by the provider as part of the network request                              | Server-side request processing; the provider says it does not retain IPs in aggregate visit statistics |
| `User-Agent`        | An ordinary HTTP header, when sent by the browser                                    | Received by the provider. Aggregate browser and system statistics are **enabled** in GoatCounter       |
| `Accept-Language`   | An ordinary HTTP header, when sent by the browser                                    | Received by the provider. Language statistics are currently **disabled**                               |
| Approximate country | Can be derived server-side from IP metadata                                          | Aggregate country statistics are **enabled** in GoatCounter                                            |
| Cache buster        | A random request-scoped `rnd` query field                                            | Avoid caching an individual pageview, not visitor recognition                                          |
| Session flag        | `ns=1`                                                                               | Instructs GoatCounter not to correlate requests into sessions                                          |

The client also sends the static public page title to label the aggregate page counts. A changed filter selection counts under the same address format as a page load, after three seconds without a filter change or when the page is hidden if a count is pending. These counts omit the referrer and require a nonempty filter selection that differs from the last count. Search text, other URL parameters, and the path and parameters of external referrers stay in the browser. GoatCounter retains its server-side bot detection.

**No analytics cookie, localStorage, sessionStorage, persistent visitor ID, individual pageview record, screen-size read, separate campaign field, or session-tracking ID is created by our analytics script.** The script also honours Do Not Track and Global Privacy Control signals. The provider may still handle standard HTTP connection metadata and technical logs; absence from aggregate statistics must not be confused with absence of processing.

The GoatCounter account keeps aggregate statistics for **400 days** (setting checked on 4 December 2026).

## Purpose and legal conditions

The only analytics purpose is to measure resource usage and improve the publicly available directory. The intended GDPR lawful basis for necessary, proportionate processing of technical request data is **legitimate interest** (Article 6(1)(f)), subject to balancing and documentation. This basis does not by itself exempt an analytics request from the separate ePrivacy rules on access to terminal equipment.

A consent-free deployment requires a documented assessment of the applicable audience-measurement exemption and, for hosted GoatCounter, the data-processing arrangements required by Article 28 GDPR, including subcontractors and international transfers. These checks are **not yet evidenced by the repository documentation**. This repository does not assert that the implementation is automatically exempt throughout the EU.

The editor has selected aggregate browser/operating-system and country dimensions as the intended scope (30 November 2026). They use HTTP request metadata already reaching the provider. They are enabled in the GoatCounter account (checked on 4 December 2026), and the notice in all twelve languages explains them and the technical receipt of IP and HTTP headers. Session correlation, individual pageviews, screen sizes, regional geolocation and marketing profiles remain outside the chosen scope.

## Other services

External providers may receive IP addresses and ordinary HTTP headers, including browser information, when a connection is made. They may process technical logs for delivery and security. This applies to hosting, analytics and explicitly requested form delivery; it does not mean that every provider is contacted on each page load.

- **GitHub Pages** serves the website and may process ordinary technical connection information for delivery and security.
- **Formspree** receives information and request metadata only when someone explicitly submits the public correction/removal form. The site explains the destination and related privacy details beside that form. An optional contact email is included only when supplied, for replies or clarification of that report. It is not published, used for marketing or included in analytics. Retain it only as long as needed to resolve the report, including copies in the receiving mailbox; provider history and technical logs follow the provider's own retention rules.
- **Google Search Console** and **Bing Webmaster Tools** provide search-engine performance and indexing reports through DNS-verified site ownership, without adding their tracking scripts to pages.

The website itself does not use a user-account system or advertising cookies. An opt-in service used on an external linked site has its own privacy terms.

## Rights and changes

Readers can contact the maintainer to ask about the processing of their personal data and exercise applicable GDPR rights, including access, erasure, objection and complaint to a competent supervisory authority. For data that the website does not retain in an identifiable form, it may not be possible to associate an aggregate counter with a specific reader.

The public notice must be updated whenever collection purposes, provider settings, categories of stored data, retention or providers change. Actual traffic figures, visitors and campaign results are not committed to this public repository.

## References

- [GoatCounter privacy statement](https://www.goatcounter.com/help/privacy)
- [GoatCounter sessions documentation](https://www.goatcounter.com/help/sessions)
- [AEPD guidance on audience-measurement tools](https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf)
- [EDPB Guidelines 2/2023 on ePrivacy Article 5(3)](https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-22023-technical-scope-art-53-eprivacy-directive_en)
