# The review month

The directory is watched all year by two workflows and corrected in the few months an assistant is paid
for. Start a session with this page and the latest comments, not with the whole history.

## All year, without a model

- **Source watch** (Monday and Tuesday): issue labelled `source-watch`. Read "Act now"; leave the rest.
- **Call radar** (daily): issue labelled `call-radar`, new entries in the registers a machine can read without
  a key: Spain (BDNS), the Netherlands (RVO), Germany (Förderdatenbank, ten latest only) and Greece (Diavgeia,
  acts headed as a call). No other country is watched by the radar: there a new call is found in the review month.
  Not added: Italy (incentivi.gov.it had an invalid certificate on
  2026-12-27), Finland (no working request found).
  Slovakia (ITMS21+, EU funds managed there; rural development calls are not in it) is read too.
  A register that cannot be read fails the run.
- **France** (Aides-Territoires, Licence Ouverte 2.0) is read once the repository has the secret
  `AIDES_TERRITOIRES_KEY`; until then each run says France was not read. Create an account at
  <https://aides-territoires.beta.gouv.fr/comptes/inscription/>, copy the key from "Mes paramètres → Ma clé API"
  and save it under Settings → Secrets and variables → Actions → New repository secret.
- A call past its closing date stops reading as open on the site by itself (`frontend/public/apply.js`).

A failed run is mailed by GitHub; a schedule that stops is not. To hear of that too, create a free
check in a heartbeat monitor such as healthchecks.io, expecting a ping at least every seven days, and
save its address as the repository secret `HEARTBEAT_URL`. Without the secret nothing is sent.

## In the month, in this order

1. `npm run watch:sources -- report` gives today's state of every cited page with its evidence in
   `reports/watch/report.md`, with no model and without reading old comments.
2. Correct "Act now": gone pages, changed quotes, periods past due.
3. Work through the unticked radar candidates: a record only from pages read and quoted.
4. Correct "Can wait" and read by hand what no machine could.
5. Where a record has a call and the page announcing the next one is known and not yet cited, record it
   as `nextCallAt`, so the watch reads it.
6. Once a year, run the research prompt (`npm run prompt`) territory by territory to look for new
   schemes and organisations.

## Choosing the months

Take them from what is piling up: open items in "Act now" and unticked candidates. Recorded calls have
clustered around October and December to February, which only reflects what had been found by then.
