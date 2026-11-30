# Privacy and aggregate audience measurement

FarmSuccession is a personal, independent public directory of European farm-succession resources. We **do measure aggregate use of the website** to understand which resources are consulted and improve the directory. We do **not** seek to identify readers, build profiles, recognise recurring visitors or correlate their journeys across pages.

The public privacy notice is rendered on each country's **About → Privacy** page, in the language of that page, from `frontend/src/lib/words.ts`. This repository document describes the implementation and intended limits. See also [frontend/ANALYTICS.md](frontend/ANALYTICS.md) for the exact request format and the release checks.

## Controller and contact

FarmSuccession is maintained by José Antonio Cano Trigueros. Privacy requests and corrections can be sent to [contact@farmsuccession.eu](mailto:contact@farmsuccession.eu).

## What is collected

When `GOATCOUNTER_ENDPOINT` is supplied by the manual publishing workflow, a minimal script served by FarmSuccession sends a request to the hosted GoatCounter service:

| Information         | What is sent or received                                                   | Purpose and retention                                                                                  |
| ------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Page                | Path and query, excluding `q`, `looking` and fragment                      | Aggregate pageview counts                                                                              |
| External referrer   | External referring URL, excluding credentials, `q`, `looking` and fragment | Aggregate referring-site counts                                                                        |
| Request time        | Recorded by the receiving server                                           | Aggregate counts over time                                                                             |
| IP address          | Received by the provider as part of the network request                    | Server-side request processing; the provider says it does not retain IPs in aggregate visit statistics |
| `User-Agent`        | An ordinary HTTP header, when sent by the browser                          | Received by the provider. Browser/OS statistics are currently **disabled** in GoatCounter              |
| `Accept-Language`   | An ordinary HTTP header, when sent by the browser                          | Received by the provider. Language statistics are currently **disabled**                               |
| Approximate country | Can be derived server-side from IP metadata                                | Currently **disabled** in GoatCounter; may be considered later after proper review                     |
| Cache buster        | A random request-scoped `rnd` query field                                  | Avoid caching an individual pageview, not visitor recognition                                          |
| Session flag        | `ns=1`                                                                     | Instructs GoatCounter not to correlate requests into sessions                                          |

The client also sends the static public page title to label the aggregate page counts. It does not send search queries or client-side bot signals. No custom search events are sent. Other URL parameters and external referring paths may contain personal data; excluding known search-text fields does not guarantee anonymisation. GoatCounter retains its server-side bot detection.

**No analytics cookie, localStorage, sessionStorage, persistent visitor ID, individual pageview record, screen-size read, separate campaign field, or session-tracking ID is created by our analytics script.** The script also honours Do Not Track and Global Privacy Control signals. The provider may still handle standard HTTP connection metadata and technical logs; absence from aggregate statistics must not be confused with absence of processing.

The public privacy notices describe **400 days** as the intended aggregate retention period, not a verified account setting. Confirm the actual GoatCounter setting and provider retention terms before presenting that period as verified.

## Purpose and legal conditions

The only analytics purpose is to measure resource usage and improve the publicly available directory. The intended GDPR lawful basis for necessary, proportionate processing of technical request data is **legitimate interest** (Article 6(1)(f)), subject to balancing and documentation. This basis does not by itself exempt an analytics request from the separate ePrivacy rules on access to terminal equipment.

A consent-free deployment requires a documented assessment of the applicable audience-measurement exemption and, for hosted GoatCounter, the data-processing arrangements required by Article 28 GDPR, including subcontractors and international transfers. These checks are **not yet evidenced by the repository documentation**; integrating work in `develop` is not approval to publish it. This repository does not assert that the implementation is automatically exempt throughout the EU.

The editor has selected aggregate browser/operating-system and country dimensions as the intended scope (30 November 2026). They use HTTP request metadata already reaching the provider. They are **not enabled by changes to GitHub**. The notice in all twelve languages now explains these conditional dimensions and the technical receipt of IP and HTTP headers. Confirm the dashboard settings and complete the compliance checks before activation; the intended scope is not a claim that the options are already enabled. Session correlation, individual pageviews, screen sizes, regional geolocation and marketing profiles remain outside the chosen scope.

## Other services

External providers may receive IP addresses and ordinary HTTP headers, including browser information, when a connection is made. They may process technical logs for delivery and security. This applies to hosting, analytics and explicitly requested form delivery; it does not mean that every provider is contacted on each page load.

- **GitHub Pages** serves the website and may process ordinary technical connection information for delivery and security.
- **Formspree** receives information and request metadata only when someone explicitly submits the public correction/removal form. The site explains the destination and related privacy details beside that form.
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
