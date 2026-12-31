import assert from "node:assert/strict";
import { test } from "node:test";

import { compileDefinition } from "../src/schema.ts";
import type { Call, Snapshot, Metric, Resource } from "../src/types/snapshot.ts";
import { checkSemantics } from "../src/validate-snapshot.ts";
import { FAKE_EDITION_FILE, fakeCountryEdition, fakeEdition, fakeResource, fakeSource, fakeTerritories } from "./fixtures.ts";

const TODAY = "2026-10-02";
const territories = fakeTerritories();

/** The errors of one file, as one string, so a test asserts on what a researcher would read. */
function errorsOf(data: Snapshot, file = FAKE_EDITION_FILE): string {
  return checkSemantics(file, data, territories, TODAY)
    .errors.map((finding) => finding.message)
    .join(" | ");
}

function warningsOf(data: Snapshot, file = FAKE_EDITION_FILE): string {
  return checkSemantics(file, data, territories, TODAY)
    .warnings.map((finding) => finding.message)
    .join(" | ");
}

/** The fixture with one resource replaced, which is what most rules are about. */
const withResource = (overrides: Partial<Resource>): Snapshot => fakeEdition({ resources: [fakeResource(overrides)] });
const withCall = (call: Partial<Call>): Snapshot =>
  withResource({
    calls: [
      { id: "2026", consultedOn: "2026-09-20", name: "2026 call", state: "OPEN", sourceUrl: "https://example.test/land-bank", ...call },
    ],
  });
const withMetric = (metric: Partial<Metric>): Snapshot =>
  withResource({
    metrics: [
      {
        measure: "BUDGET_TOTAL",
        label: "Budget of the 2026 call",
        value: 1500000,
        unit: "EUR",
        asOf: "2026-09-01",
        sourceUrl: "https://example.test/land-bank",
        ...metric,
      },
    ],
  });

test("a file that agrees with itself reports nothing", () => {
  assert.equal(errorsOf(fakeEdition()), "");
  assert.equal(warningsOf(fakeEdition()), "");
});

test("the fixture every rule here is measured against is a file the schema accepts", () => {
  const schema = compileDefinition("schema/snapshot.schema.json", "regionalSnapshot");
  assert.deepEqual(schema.errors(fakeEdition()), [], "a semantic rule proved against a file the schema rejects proves nothing");
});

test("a file is about the territory its path, its fields and the catalogue all name", () => {
  assert.match(errorsOf(fakeEdition({ region: "south-isle" })), /region "south-isle" does not match its location \(north-isle\)/u);
  assert.match(errorsOf(fakeEdition({ country: "XB" }), "regions/xb/north-isle.json"), /"XB" is not a jurisdiction/u);
  assert.match(errorsOf(fakeEdition({ officialName: "Northern Isle" })), /officialName "Northern Isle" must be "North Isle"/u);
  assert.match(errorsOf(fakeEdition({ metadata: { ...fakeEdition().metadata, language: "es" } })), /language "es" must be "en"/u);
});

test("a hub file must be a hub of several regions, and a region file must not name one", () => {
  const hub = { ...fakeEdition(), schemaId: "hub-snapshot", hub: "mainland", region: undefined, officialName: "Mainland" };
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- a deliberately wrong shape is what this rule exists to reject
  assert.match(errorsOf(hub as unknown as Snapshot, "hubs/xa/mainland.json"), /groups a single region; write its resources/u);
  assert.match(
    errorsOf(fakeEdition({ region: "archipelago", officialName: "Archipelago" }), "regions/xa/archipelago.json"),
    /is not a region of XA; it is a hub, use one of: north-isle, south-isle/u,
  );
});

test("a resource may not be wider or narrower than the file it sits in", () => {
  assert.match(errorsOf(withResource({ scope: { level: "NATIONAL" } })), /scope NATIONAL does not belong in a regional-snapshot/u);
  assert.equal(errorsOf(withResource({ scope: { level: "LOCAL", area: "Port village" } })), "");
});

test("nothing may be dated after the day the file was written, or the day it was read", () => {
  assert.match(errorsOf(fakeEdition({ published: "2026-11-01" })), /published 2026-11-01 is in the future/u);
  assert.match(errorsOf(withResource({ lastEvidenceDate: "2026-11-01" })), /lastEvidenceDate 2026-11-01 is in the future/u);
  assert.match(errorsOf(withMetric({ asOf: "2026-11-01" })), /asOf 2026-11-01 is in the future/u);
  const late = withResource({ sources: [fakeSource({ consultedOn: "2026-09-30" })] });
  assert.match(errorsOf(late), /consultedOn 2026-09-30 is after published 2026-09-27/u);
});

const verified = (checkedOn: string): Snapshot =>
  withResource({ sources: [fakeSource({ consultedOn: "2026-09-20", verification: { checkedOn, method: "FETCH" } })] });

test("a page is verified after it was read and before the file was published", () => {
  assert.equal(errorsOf(verified("2026-09-25")), "", "a verification between reading and publication holds");
  assert.match(errorsOf(verified("2026-09-19")), /verification.checkedOn 2026-09-19 is before consultedOn 2026-09-20/u);
  assert.match(errorsOf(verified("2026-09-28")), /verification.checkedOn 2026-09-28 is after published 2026-09-27/u);
});

test("what the file says it searched has to match what it carries", () => {
  const coverage = fakeEdition().coverage;
  assert.match(
    errorsOf(fakeEdition({ coverage: { ...coverage, status: "NOT_STARTED" } })),
    /NOT_STARTED cannot carry resources or news.*NOT_STARTED cannot list discovery methods/su,
  );
  assert.equal(errorsOf(fakeEdition({ coverage: { ...coverage, status: "NOT_STARTED", methods: [] }, resources: [], news: [] })), "");
  assert.match(errorsOf(fakeEdition({ coverage: { ...coverage, methods: [] } })), /PARTIAL requires at least one discovery method/u);
});

test("an identifier is used once in a file", () => {
  assert.match(errorsOf(fakeEdition({ resources: [fakeResource(), fakeResource()] })), /resource "north-isle-land-bank": duplicate id/u);
});

test("every page a resource leans on is one of its own sources", () => {
  assert.match(errorsOf(withResource({ accessUrl: "https://example.test/elsewhere" })), /accessUrl must be one of its sources/u);
  assert.match(
    errorsOf(withResource({ sources: [fakeSource(), fakeSource()] })),
    /source https:\/\/example.test\/land-bank is listed twice/u,
  );
  assert.match(
    errorsOf(withMetric({ sourceUrl: "https://example.test/elsewhere" })),
    /cites https:\/\/example.test\/elsewhere, which is not/u,
  );
  assert.match(
    errorsOf(withCall({ sourceUrl: "https://example.test/elsewhere" })),
    /cites https:\/\/example.test\/elsewhere, which is not/u,
  );
});

test("a contact detail is published by the source that is cited for it", () => {
  const contact = {
    channel: "PHONE",
    label: "Land office",
    value: "+34 900 000 000",
    sourceUrl: "https://example.test/land-bank",
  } as const;
  assert.match(errorsOf(withResource({ contactPoints: [contact] })), /value is not present in the cited source quotes/u);
  const quoted = withResource({
    contactPoints: [contact],
    sources: [fakeSource({ quotes: ["Call the land office on +34 900 000 000."] })],
  });
  assert.equal(errorsOf(quoted), "", "a quote that carries the number is what makes it citable");
  const form = withResource({
    contactPoints: [
      { channel: "FORM", label: "Request form", value: "https://example.test/land-bank", sourceUrl: "https://example.test/land-bank" },
    ],
  });
  assert.equal(errorsOf(form), "", "a form is published by being the page itself, so no quote can show it");
});

test("an office's areas, an intervention code and an act are quoted from the source cited for them", () => {
  const page = "https://example.test/land-bank";
  const said = fakeSource({
    quotes: ["The North Coast office handles requests under measure SRE01 of Land Act 4/2020, article 12."],
  });
  const office = { channel: "PHONE", label: "Land office", value: "+34 900 000 000", sourceUrl: page } as const;
  const withPhone = fakeSource({
    quotes: [...said.quotes, "North Coast and Islands: call the land office on +34 900 000 000.", "South Valley: +34 900 111 111."],
  });

  assert.equal(
    errorsOf(withResource({ sources: [withPhone], contactPoints: [{ ...office, areas: ["North Coast", "Islands"] }] })),
    "",
    "areas the source gives with this office make it an answer to where a reader lives",
  );
  assert.match(
    errorsOf(withResource({ sources: [withPhone], contactPoints: [{ ...office, areas: ["South Valley"] }] })),
    /area "South Valley" is not in a quote of the cited source that also gives its value/u,
    "an area the page gives to another office's row would send the reader to the wrong office",
  );

  const code = { code: "SRE01", sourceUrl: page } as const;
  assert.equal(errorsOf(withResource({ sources: [said], interventionCodes: [code] })), "");
  assert.match(
    errorsOf(withResource({ sources: [said], interventionCodes: [{ ...code, code: "SRE02" }] })),
    /intervention code "SRE02" is not present/u,
    "a code is never inferred from a resemblance",
  );
  assert.match(
    errorsOf(withResource({ sources: [said], interventionCodes: [{ ...code, sourceUrl: "https://example.test/elsewhere" }] })),
    /intervention code "SRE01" cites https:\/\/example.test\/elsewhere, which is not one of its sources/u,
  );

  const act = { title: "Land Act 4/2020", provisions: ["article 12"] as [string, ...string[]], sourceUrl: page };
  assert.equal(errorsOf(withResource({ sources: [said], legalBasis: [act] })), "");
  assert.match(
    errorsOf(
      withResource({ sources: [said], legalBasis: [{ ...act, provisions: ["article 12", "article 13"] as [string, ...string[]] }] }),
    ),
    /provision "article 13" is not present/u,
  );
  assert.match(
    errorsOf(withResource({ sources: [said], legalBasis: [{ ...act, actUrl: "https://example.test/official-journal" }] })),
    /links its official text https:\/\/example.test\/official-journal, which is not one of its sources/u,
    "an official text nobody re-reads is a link that can rot unnoticed",
  );
  assert.match(
    errorsOf(withResource({ sources: [said], legalBasis: [{ ...act, title: "Land Act 5/2021" }] })),
    /legal act "Land Act 5\/2021" is not named in the cited source quotes/u,
  );
});

test("a record applies a higher measure only where its source names it", () => {
  const page = "https://example.test/land-bank";
  const said = fakeSource({ quotes: ["Installation aid under intervention SRE01 of the national CAP plan."] });
  const link = { resourceId: "terra-nostra-establishment-aid", named: "SRE01", sourceUrl: page } as const;
  assert.equal(errorsOf(withResource({ sources: [said], implements: [link] })), "");
  assert.match(
    errorsOf(withResource({ sources: [said], implements: [{ ...link, named: "PEPAC" }] })),
    /implements "terra-nostra-establishment-aid": "PEPAC" is not present in the cited source quotes/u,
    "a link to a measure is never inferred from a resemblance",
  );
  assert.match(
    errorsOf(withResource({ sources: [said], implements: [{ ...link, sourceUrl: "https://example.test/elsewhere" }] })),
    /implements "terra-nostra-establishment-aid" cites https:\/\/example.test\/elsewhere, which is not one of its sources/u,
  );
});

test("a record says a source is silent only about what it does not answer", () => {
  const page = "https://example.test/land-bank";
  assert.equal(errorsOf(withResource({ notPublished: [{ question: "CONTACT_CHANNEL", sourceUrl: page }] })), "");
  assert.match(
    errorsOf(withResource({ notPublished: [{ question: "CONTACT_CHANNEL", sourceUrl: "https://example.test/elsewhere" }] })),
    /not published CONTACT_CHANNEL cites https:\/\/example.test\/elsewhere, which is not one of its sources/u,
  );
  assert.match(
    errorsOf(withResource({ whoCanUseIt: "Anyone farming on the island.", notPublished: [{ question: "WHO_CAN_USE", sourceUrl: page }] })),
    /not published WHO_CAN_USE, yet the record answers it/u,
    "a record cannot say both who it is for and that the source does not say",
  );
  assert.match(
    errorsOf(
      withResource({
        notPublished: [
          { question: "ACCESS_COST", sourceUrl: page },
          { question: "ACCESS_COST", sourceUrl: page },
        ],
      }),
    ),
    /not published ACCESS_COST is listed twice/u,
  );
});

test("a record describes itself with its own evidence, not with the file's", () => {
  assert.match(
    errorsOf(withResource({ whoCanUseIt: "Applicants may apply for the 25.000 euro payment." })),
    /whoCanUseIt states 25\.000 euro, which no quote, metric, date or URL of the resource supports/u,
  );
  // The other record of the same file carries the figure; this one still may not borrow it, because a
  // paraphrase that needs another record's evidence is a paraphrase about another instrument.
  const two = fakeEdition({
    resources: [
      fakeResource({ whoCanUseIt: "Applicants may apply for the 25.000 euro payment." }),
      fakeResource({
        id: "north-isle-establishment-aid",
        name: "Establishment aid of North Isle",
        kind: "FINANCIAL_SUPPORT",
        accessUrl: "https://example.test/north-aid",
        sources: [fakeSource({ url: "https://example.test/north-aid", quotes: ["The payment is 25.000 euros."] })],
      }),
    ],
  });
  assert.match(errorsOf(two), /whoCanUseIt states 25\.000 euro/u);
});

test("a measure keeps its unit, so the same figure compares across territories", () => {
  assert.match(errorsOf(withMetric({ unit: "HECTARES" })), /is in HECTARES; use EUR/u);
  assert.equal(errorsOf(withMetric({ measure: "LAND_AREA", unit: "HECTARES", label: "Area offered" })), "");
  assert.match(errorsOf(withMetric({ measure: "LAND_AREA", unit: "PARCELS", label: "Area offered" })), /is in PARCELS; use HECTARES/u);
  const other = withMetric({ measure: "OTHER", unit: "PEOPLE", label: "Something no listed measure describes" });
  assert.equal(errorsOf(other), "", "OTHER takes any unit, which is the price of having an escape hatch");
  assert.match(warningsOf(other), /uses OTHER; check whether/u);
});

test("a call's state is what its source showed on the day it was read", () => {
  assert.equal(errorsOf(withCall({ opens: "2026-09-01", closes: "2026-09-25" })), "", "open on the consultation date");
  assert.match(errorsOf(withCall({ opens: "2026-09-25", closes: "2026-09-01" })), /closes before it opens/u);
  assert.match(errorsOf(withCall({ opens: "2026-09-25" })), /OPEN but opens on 2026-09-25, after the consultation \(2026-09-20\)/u);
  assert.match(errorsOf(withCall({ closes: "2026-09-10" })), /OPEN but closed on 2026-09-10, before the consultation/u);
  assert.match(errorsOf(withCall({ state: "UPCOMING" })), /UPCOMING and needs its opening date/u);
  assert.match(errorsOf(withCall({ state: "UPCOMING", opens: "2026-09-10" })), /UPCOMING but opened on 2026-09-10/u);
  assert.equal(errorsOf(withCall({ state: "UPCOMING", opens: "2026-09-25" })), "");
  assert.match(errorsOf(withCall({ state: "NOT_PUBLISHED", closes: "2026-09-25" })), /NOT_PUBLISHED but carries dates/u);
  assert.match(errorsOf(withCall({ state: "CLOSED", opens: "2026-09-25" })), /CLOSED but opens on 2026-09-25/u);
});

test("an OPEN call cannot sit on a resource that is not operating", () => {
  const unknown = fakeEdition({
    resources: [
      fakeResource({
        status: "UNKNOWN",
        calls: [{ id: "2026", consultedOn: "2026-09-20", name: "2026 call", state: "OPEN", sourceUrl: "https://example.test/land-bank" }],
      }),
    ],
  });
  assert.match(errorsOf(unknown), /is OPEN, which requires status ACTIVE/u);
});

test("a call that closed before its published deadline is asked about, not rejected", () => {
  assert.match(
    warningsOf(withCall({ state: "CLOSED", closes: "2026-09-25" })),
    /CLOSED although it closes on 2026-09-25.*confirm the page says it closed early/u,
  );
  assert.equal(errorsOf(withCall({ state: "CLOSED", closes: "2026-09-25" })), "");
});

test("the date a page shows is not the date it was read", () => {
  assert.match(warningsOf(withResource({ lastEvidenceDate: "2026-09-20" })), /equals a consultation or publication date/u);
  assert.match(warningsOf(withResource({ lastEvidenceDate: "2026-09-27" })), /equals a consultation or publication date/u);
  assert.equal(warningsOf(withResource({ lastEvidenceDate: "2026-09-15" })), "");
});

test("a resource called ACTIVE whose page has shown nothing for years is asked about", () => {
  assert.match(warningsOf(withResource({ lastEvidenceDate: "2024-09-26" })), /ACTIVE, but the latest date its page shows is 2024-09-26/u);
  assert.equal(warningsOf(withResource({ lastEvidenceDate: "2024-09-28" })), "", "two years is the line");
  assert.equal(
    warningsOf(withResource({ status: "HISTORICAL", lastEvidenceDate: "2024-09-26" })),
    "",
    "a historical record is meant to be old",
  );
});

test("a repeated quote in one source is worth a look", () => {
  const repeated = withResource({ sources: [fakeSource({ quotes: ["The same line", "The same line"] })] });
  assert.match(warningsOf(repeated), /repeats a quote/u);
});

test("country context observations keep their own date and consistent age denominators", () => {
  const sourceUrl = "https://example.test/statistics";
  const context = {
    consultedOn: TODAY,
    land: { year: 2023, hectares: 100, sourceUrl },
    economy: { year: 2025, sectorValueAdded: 25, gdp: 1000, sectorSourceUrl: sourceUrl, gdpSourceUrl: sourceUrl },
    succession: { year: 2023, holdings: 100, under25: 1, from25To34: 4, from35To39: 5, atLeast65: 40, sourceUrl },
  };
  const edition = fakeCountryEdition({ countryContext: context });
  const file = "countries/xa.json";
  assert.deepEqual(compileDefinition("schema/snapshot.schema.json", "countrySnapshot").errors(edition), []);
  assert.equal(errorsOf(edition, file), "");
  assert.match(errorsOf({ ...edition, countryContext: { ...context, consultedOn: "2026-10-03" } }, file), /consultation date/u);
  assert.match(errorsOf({ ...edition, countryContext: { ...context, land: { ...context.land, year: 2027 } } }, file), /observation year/u);
  assert.match(
    errorsOf({ ...edition, countryContext: { ...context, succession: { ...context.succession, atLeast65: 99 } } }, file),
    /age groups exceed/u,
  );
});

test("a call carries its own figures and conditions, held to the same evidence as the record's", () => {
  const sourceUrl = fakeResource().sources[0]?.url;
  const amount = {
    measure: "AID_PER_BENEFICIARY_BASE" as const,
    label: "Premium of this call",
    value: 1,
    unit: "EUR" as const,
    asOf: "2026-09-01",
    sourceUrl,
  };
  const call = (extra: object) =>
    withResource({ calls: [{ id: "first", consultedOn: "2026-09-20", name: "First call", state: "NOT_PUBLISHED", sourceUrl, ...extra }] });
  assert.match(
    errorsOf(call({ amounts: [{ ...amount, sourceUrl: "https://example.test/elsewhere" }] })),
    /call "First call": metric .* not one of its sources/u,
  );
  assert.match(errorsOf(call({ terms: "Holdings of at least 87 hectares." })), /call "First call" terms states 87/u);
});

const yearCall = (year: number, terms: string, id = String(year)) => ({
  id,
  consultedOn: "2026-09-20",
  name: `Call ${year}`,
  state: "NOT_PUBLISHED" as const,
  sourceUrl: `https://example.test/call-${year}`,
  terms,
});

test("a call keeps its own id, reading date and figures", () => {
  const sources = [2025, 2026].map((year) =>
    fakeSource({
      url: `https://example.test/call-${year}`,
      quotes: [`The ${year} call pays ${year === 2025 ? "40000" : "60000"} euros.`],
    }),
  ) as [ReturnType<typeof fakeSource>, ReturnType<typeof fakeSource>];
  const record = (second: ReturnType<typeof yearCall>) =>
    errorsOf(withResource({ sources, calls: [yearCall(2025, "Pays 40000 euros."), second] }));
  assert.doesNotMatch(record(yearCall(2026, "Pays 60000 euros.")), /40000|60000|repeats the id/u);
  assert.match(record(yearCall(2026, "Pays 40000 euros.")), /call "Call 2026" terms.*40000/u);
  assert.match(record(yearCall(2026, "Pays 60000 euros.", "2025")), /repeats the id "2025"/u);

  // A notice no call names is not common to all of them: it vouches only for the call that cites it.
  const notice = fakeSource({ url: "https://example.test/notice", quotes: ["The budget is 27000000 euros."] });
  const withNotice = (termsSources: [string] | undefined) =>
    errorsOf(
      withResource({
        sources: [...sources, notice],
        calls: [{ ...yearCall(2025, "Budget of 27000000 euros."), ...(termsSources && { termsSources }) }],
      }),
    );
  assert.match(withNotice(undefined), /call "Call 2025" terms.*27000000/u);
  assert.doesNotMatch(withNotice([notice.url]), /27000000/u);
});

test("official actions require the record's exact source quote and a valid verification date", () => {
  const action = {
    label: "Open the form",
    url: "https://forms.example.test/application",
    sourceUrl: "https://example.test/land-bank",
    sourceQuote: "The land bank lists plots offered for rent.",
    verifiedOn: "2026-09-25",
  };
  assert.equal(errorsOf(withResource({ officialActions: [action] })), "");
  assert.match(
    errorsOf(withResource({ officialActions: [{ ...action, sourceUrl: "https://elsewhere.test/" }] })),
    /action sourceUrl must be one of its sources/u,
  );
  assert.match(
    errorsOf(withResource({ officialActions: [{ ...action, sourceQuote: "Not in the cited source" }] })),
    /action sourceQuote must be an exact quote/u,
  );
  assert.match(errorsOf(withResource({ officialActions: [{ ...action, verifiedOn: "2026-09-19" }] })), /verification predates/u);
  assert.match(
    errorsOf(withResource({ officialActions: [{ ...action, verifiedOn: "2026-09-28" }] })),
    /verification date is after publication/u,
  );
  assert.match(
    errorsOf(withResource({ officialActions: [action, { ...action, label: "Another label" }] })),
    /destination is listed twice/u,
  );
  assert.match(
    errorsOf(
      withResource({
        officialActions: [action, ...Array.from({ length: 5 }, (_, index) => ({ ...action, url: `https://forms.example.test/${index}` }))],
      }),
    ),
    /no more than five/u,
  );
  assert.match(errorsOf(withResource({ status: "HISTORICAL", officialActions: [action] })), /historical or discontinued/u);
});
