# Minimal GoatCounter integration

FarmSuccession aims to measure **pageviews and external referring sites** without
building visitor profiles or prompting for analytics consent. This is a technical
minimisation measure, **not a legal certification of consent exemption**.

## Implementation

`SiteLayout.astro` loads `/goatcounter-minimal.js` from the same origin, and only
if `PUBLIC_GOATCOUNTER_ENDPOINT` is set at build time. The existing build
variable `GOATCOUNTER_ENDPOINT` is passed through by the manual publication
workflow. No other infrastructure or publishing step changes.

The first-party script sends to the validated HTTPS GoatCounter `/count` URL:

| Field | Sent | Source |
| --- | --- | --- |
| `p` | Yes, **path only** | `location.pathname`, without query/fragment |
| `r` | External **origin only**, if known | `document.referrer`, stripped to scheme/host |
| `ns` | Always `1` | Suppress session processing for this hit |
| `rnd` | Random, request-scoped cache buster | Not a stable visitor identifier |
| `q`, `s`, `t`, `e`, `b` | **Never** | Campaigns, size, title, events, client bot signals |

It does not query `screen`, `localStorage`, `sessionStorage`, cookies,
`navigator.webdriver`, or history. It honours DNT/GPC signals without saving
an opt-out cookie. It uses `sendBeacon`, with a 1×1 image fallback. The
analytics endpoint is a separate browser request, so the provider still receives
the source IP and ordinarily transmitted HTTP headers such as User-Agent and
Accept-Language. Disabling their statistical storage in GoatCounter does not
prevent their arrival at the server.

The page uses `strict-origin-when-cross-origin` referrer policy so the browser
will not include the full current URL when contacting an external service.

## GoatCounter dashboard requirements

Keep **Sessions** and **Individual pageviews** disabled in
Settings → Data collection even though `ns=1` additionally suppresses sessions
for requests from this script. Initially keep **Screen size**, **Locations**,
**Languages**, and **Browser/System** statistics disabled; the current privacy
text describes those dimensions as disabled. The script itself does not send
screen size or campaigns. If any server-derived dimension is enabled later,
update the published privacy text **in every language** and re-assess the
processor arrangements and legal basis. Pageviews and Referrers are the only
statistics intended by this change.

Without `GOATCOUNTER_ENDPOINT`, no analytics script is included in built pages.
No new secrets or subscriptions are required.

## Legal release gate

The AEPD guidance on audience measurement permits some consent-exempt analytics
when its conditions are met. Removing terminal reads and reducing fields does
**not** establish a pan-EU exception on its own: the collection request is still
initiated in the visitor's browser, and the EDPB examines tracking pixels and
similar mechanisms under ePrivacy Article 5(3).

Before publishing this change as **no-consent analytics**, verify and document:
1. The applicable ePrivacy exemption and an Article 6 GDPR lawful basis.
2. A GDPR Article 28 processor agreement with the hosted GoatCounter operator,
   including permitted purposes, subprocessors and transfers. The public privacy
   statement does not itself prove that an appropriate agreement is in place.
3. Accuracy of the multilingual privacy disclosures and of the actual
   dashboard collection settings.
4. A network capture confirming the intended `/count` request, absence of
   unnecessary query parameters, cookies and storage writes, and no duplicate
   tracking in production.

If these conditions cannot be established, do not represent this integration as
guaranteed banner-free. Leave the PR unmerged, or publish with the endpoint
unset until they are satisfied.

References:
- https://www.goatcounter.com/help/pixel
- https://www.goatcounter.com/help/sessions
- https://www.goatcounter.com/help/privacy
- https://www.aepd.es/guias/guia-cookies-analiticas-externas.pdf
- https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-22023-technical-scope-art-53-eprivacy_en
