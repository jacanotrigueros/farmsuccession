import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";

import { loadSnapshots } from "../src/snapshots.ts";
import { actionAddressesIn, addressesIn, hostOf, loadSourceTerms, readingFor, refuses, refusesActionLink } from "../src/source-terms.ts";
import type { SourceTerms } from "../src/types/source-terms.ts";

/**
 * The site tells a reader that an organisation which does not want to appear can
 * ask to be taken out. These are what stands behind that sentence. A register nobody checks is a
 * promise nobody keeps, and the first time this came up the answer was to delete the record and the
 * trace of having looked along with it.
 */

const register = loadSourceTerms();

/**
 * Everywhere a published page puts an address in front of a reader, from the same function the
 * validator uses. A copy here would be a second answer to the same question, and the first version of
 * this test had one: it walked resources only, so thirty-three news addresses answered to nothing.
 */
function citedUrls(): { where: string; url: string }[] {
  const { snapshots, problems } = loadSnapshots();
  assert.deepEqual(problems, [], "an edition file that will not load cannot be checked against the register");
  return snapshots.flatMap(({ file, data }) => addressesIn(data).map((url) => ({ where: file, url })));
}

test("the register is readable, and no host is read twice", () => {
  assert.ok(register.sources.length > 0, "an empty register proves nothing: it is the same as not having one");
  for (const reading of register.sources) {
    if (reading.ground !== "TERMS") continue;
    assert.ok(reading.quote, `${reading.host}: a reading of a document has to quote it, or nobody can check it`);
    assert.ok(reading.termsUrl, `${reading.host}: a reading of a document has to name it`);
  }
});

test("no published record sends a reader to a source this project may not quote", () => {
  const cited = citedUrls();
  assert.ok(cited.length > 900, `only ${cited.length} addresses were checked; the corpus is larger than that`);
  const broken = cited.map(({ where, url }) => ({ where, url, reading: refuses(register, url) })).filter(({ reading }) => reading !== null);
  assert.deepEqual(
    broken.map(({ where, url }) => `${where} cites ${url}`),
    [],
    "a record cites a host whose own terms do not permit the quoting every record here rests on",
  );
});

test("the check is not vacuous: it finds a host the corpus really does cite", () => {
  const cited = citedUrls();
  const someHost = hostOf(cited[0]!.url);
  assert.ok(someHost, "the first cited address has no host, so this test cannot prove anything");
  const pretend: SourceTerms = {
    purpose: register.purpose,
    sources: [
      {
        host: someHost,
        uses: { quote: "NOT_PERMITTED", link: "NOT_PERMITTED", extract: "UNKNOWN" },
        ground: "REQUEST_WITHDRAWAL",
        finding: "A host invented for this test only.",
        readOn: "2026-10-18",
      },
    ],
  };
  const caught = cited.filter(({ url }) => refuses(pretend, url) !== null);
  assert.ok(caught.length > 0, `a register refusing ${someHost} caught nothing, so the real one would catch nothing either`);
});

test("a permission is not a refusal, and a refusal reaches a subdomain", () => {
  const pretend: SourceTerms = {
    purpose: register.purpose,
    sources: [
      {
        host: "allowed.example",
        uses: { quote: "PERMITTED", link: "PERMITTED", extract: "UNKNOWN" },
        ground: "PERMISSION_GRANTED",
        finding: "Both uses permitted, for this test only.",
        readOn: "2026-10-18",
      },
      {
        host: "refused.example",
        uses: { quote: "NOT_PERMITTED", link: "NOT_PERMITTED", extract: "UNKNOWN" },
        ground: "REQUEST_WITHDRAWAL",
        finding: "Quoting permitted and linking refused, which is the shape a single verdict could not say.",
        readOn: "2026-10-18",
      },
    ],
  };
  assert.equal(refuses(pretend, "https://allowed.example/a"), null, "a host that permits both uses was treated as a refusal");
  assert.ok(
    refuses(
      {
        purpose: register.purpose,
        sources: [{ ...pretend.sources[0]!, uses: { quote: "UNKNOWN", link: "PERMITTED", extract: "UNKNOWN" } }],
      },
      "https://allowed.example/a",
    ),
    "a use nobody read is not permission, and must not pass as one",
  );
  assert.ok(refuses(pretend, "https://www.refused.example/a"), "a leading www made a refused host look like a different one");
  assert.ok(refuses(pretend, "https://news.refused.example/a"), "a refusal of a site has to reach the subdomains of that site");
  assert.equal(
    refuses(pretend, "https://refused.example.org/a"),
    null,
    "a host that merely starts the same way is a different organisation",
  );
  assert.equal(refuses(pretend, "not a url"), null, "an unparseable address should be ignored here, not treated as refused");
});

test("one host, one reading", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "terms-"));
  const file = path.join(dir, "source-terms.json");
  writeFileSync(
    file,
    JSON.stringify({
      purpose: register.purpose,
      sources: [
        {
          host: "twice.example",
          uses: { quote: "PERMITTED", link: "PERMITTED", extract: "UNKNOWN" },
          ground: "PERMISSION_GRANTED",
          finding: "Read once, for this test only.",
          readOn: "2026-10-18",
        },
        {
          host: "twice.example",
          uses: { quote: "NOT_PERMITTED", link: "NOT_PERMITTED", extract: "UNKNOWN" },
          ground: "REQUEST_WITHDRAWAL",
          finding: "Read again, for this test only.",
          readOn: "2026-10-18",
        },
      ],
    }),
  );
  assert.throws(() => loadSourceTerms(file), /read twice/u, "two readings of one host leave it ambiguous which one governs");
});

test("a news item's own sources are walked, because it is published on the same pages", () => {
  const { snapshots } = loadSnapshots();
  const fromNews = snapshots.flatMap(({ data }) =>
    ((data as { news?: { sources?: { url?: string }[] }[] }).news ?? []).flatMap((item) =>
      (item.sources ?? []).map((source) => source.url).filter((url): url is string => typeof url === "string"),
    ),
  );
  assert.ok(fromNews.length > 20, `only ${fromNews.length} news addresses exist; the edition carries more than that`);
  const walked = new Set(citedUrls().map(({ url }) => url));
  const missed = fromNews.filter((url) => !walked.has(url));
  assert.deepEqual(missed, [], "a news source is an address a reader can follow, and the check has to see it");
});

test("a host with no permission on record is kept out, and cannot be recorded as permitted", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "terms-"));
  const silent = {
    host: "silent.example",
    uses: { quote: "UNKNOWN", link: "UNKNOWN", extract: "UNKNOWN" },
    ground: "NO_PERMISSION",
    finding: "No permission on record, for this test only.",
    readOn: "2026-11-26",
  } as const;
  const file = path.join(dir, "source-terms.json");
  writeFileSync(file, JSON.stringify({ purpose: register.purpose, sources: [silent] }));
  const loaded = loadSourceTerms(file);
  assert.ok(refuses(loaded, "https://www.silent.example/page"), "silence is not permission: a host nobody permitted reached a page");
  const contradiction = path.join(dir, "contradiction.json");
  writeFileSync(
    contradiction,
    JSON.stringify({
      purpose: register.purpose,
      sources: [{ ...silent, uses: { quote: "PERMITTED", link: "PERMITTED", extract: "UNKNOWN" } }],
    }),
  );
  assert.throws(
    () => loadSourceTerms(contradiction),
    /source-terms register/u,
    "a host kept out for want of a permission was recorded as permitting both uses, and the register accepted it",
  );
});

test("a host whose notice reserves nothing lets a record through, and cannot be recorded as refusing (decision 052)", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "terms-"));
  const unreserved = {
    host: "unreserved.example",
    uses: { quote: "UNKNOWN", link: "UNKNOWN", extract: "UNKNOWN" },
    ground: "UNRESERVED",
    finding: "The notice states no reuse terms, for this test only.",
    readOn: "2026-12-14",
    termsUrl: "https://unreserved.example/imprint",
  } as const;
  const file = path.join(dir, "source-terms.json");
  writeFileSync(file, JSON.stringify({ purpose: register.purpose, sources: [unreserved] }));
  assert.equal(
    refuses(loadSourceTerms(file), "https://www.unreserved.example/page"),
    null,
    "a notice that reserves nothing kept a record out, which decision 052 no longer does",
  );
  const contradiction = path.join(dir, "contradiction.json");
  writeFileSync(
    contradiction,
    JSON.stringify({
      purpose: register.purpose,
      sources: [{ ...unreserved, uses: { quote: "NOT_PERMITTED", link: "UNKNOWN", extract: "UNKNOWN" } }],
    }),
  );
  assert.throws(
    () => loadSourceTerms(contradiction),
    /source-terms register/u,
    "a notice read as reserving nothing was recorded as refusing quotes, and the register accepted it",
  );
});

test("a permission for one page opens that page and nothing else on its host", () => {
  const host = {
    host: "example.org",
    ground: "NO_PERMISSION",
    finding: "Kept out for want of a permission.",
    readOn: "2026-12-23",
  } as const;
  const pretend: SourceTerms = {
    purpose: register.purpose,
    sources: [
      {
        ...host,
        path: "/granted/page.html",
        ground: "PERMISSION_GRANTED",
        uses: { quote: "PERMITTED", link: "PERMITTED", extract: "UNKNOWN" },
      },
      { ...host, uses: { quote: "NOT_PERMITTED", link: "UNKNOWN", extract: "UNKNOWN" } },
    ],
  };
  assert.equal(refuses(pretend, "https://www.example.org/granted/page.html"), null);
  for (const url of [
    "https://www.example.org/granted/other.html",
    "https://www.example.org/granted/page.html/more",
    "https://example.org/",
  ]) {
    assert.equal(refuses(pretend, url)?.ground, "NO_PERMISSION", url);
  }
});

test("link-only action targets require a terms reading but do not claim permission to quote them", () => {
  const reading = {
    host: "forms.example.test",
    ground: "TERMS" as const,
    termsUrl: "https://forms.example.test/terms",
    quote: "Links to the forms are permitted",
    finding: "This notice permits links, but does not state a quotation permission.",
    readOn: "2026-09-20",
    uses: { link: "PERMITTED" as const, quote: "UNKNOWN" as const, extract: "UNKNOWN" as const },
  };
  const terms: SourceTerms = { purpose: register.purpose, sources: [reading] };
  const url = "https://forms.example.test/form";
  assert.equal(refusesActionLink(terms, url), null);
  assert.ok(refuses(terms, url), "the same host must remain refused as a quoted source");
  assert.deepEqual(actionAddressesIn({ resources: [{ officialActions: [{ url }] }] }), [url]);
  const denied: SourceTerms = { ...terms, sources: [{ ...reading, uses: { ...reading.uses, link: "NOT_PERMITTED" } }] };
  assert.ok(refusesActionLink(denied, url));
});

test("every linked action destination has an allowed or unreserved terms reading", () => {
  const { snapshots, problems } = loadSnapshots();
  assert.deepEqual(problems, []);
  const targets = snapshots.flatMap(({ file, data }) => actionAddressesIn(data).map((url) => ({ file, url })));
  const unread = targets.filter(({ url }) => readingFor(register, url) === null);
  const refused = targets.filter(({ url }) => refusesActionLink(register, url) !== null);
  assert.deepEqual(unread, [], "read the destination's linking terms before adding an action");
  assert.deepEqual(refused, [], "do not link a destination that reserves or refuses linking");
});
