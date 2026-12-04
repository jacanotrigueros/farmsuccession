import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

import { FACETS } from "../public/search-scope.js";

const client = readFileSync(new URL("../public/goatcounter-minimal.js", import.meta.url), "utf8");

type Options = {
  path?: string;
  referrer?: string;
  dnt?: string;
  gpc?: boolean;
  beaconWorks?: boolean;
  title?: string | null;
  query?: string;
  disabled?: boolean;
};

function run(options: Options = {}) {
  const beacons: string[] = [];
  const images: Array<{ src: string }> = [];
  const document = {
    referrer: options.referrer ?? "https://www.example.org/some/path?ref=newsletter&q=private#secret",
    title: "Reader-controlled title (must not be sent)",
    querySelector: (selector: string) => {
      if (selector === 'meta[property="og:title"]') {
        return options.title === null ? null : { content: options.title ?? "Public page title" };
      }
      return options.disabled ? null : { getAttribute: () => "https://farmsuccession.goatcounter.com/count" };
    },
    createElement: () => ({
      src: "",
      alt: "",
      style: {} as Record<string, string>,
      setAttribute: () => {},
      remove: () => {},
    }),
    body: {
      appendChild(pixel: { src: string }) {
        images.push(pixel);
      },
    },
  };
  const navigator = {
    doNotTrack: options.dnt ?? "0",
    globalPrivacyControl: options.gpc ?? false,
    sendBeacon(url: string) {
      beacons.push(url);
      return options.beaconWorks ?? true;
    },
  };

  runInNewContext(client, {
    URL,
    document,
    navigator,
    location: {
      href: `https://farmsuccession.eu${options.path ?? "/es/recursos/test/"}${options.query ?? "?q=private&kind=GRANT&looking=secret"}#private`,
    },
    Math,
  });

  return { beacons, images };
}

test("sends the page with its filters and the referring site, without search text or session", () => {
  const { beacons, images } = run();
  assert.equal(beacons.length, 1);
  assert.equal(images.length, 0);
  const url = new URL(beacons[0]!);
  assert.equal(url.origin, "https://farmsuccession.goatcounter.com");
  assert.equal(url.pathname, "/count");
  assert.equal(url.searchParams.get("p"), "/es/recursos/test/?kind=GRANT");
  assert.equal(url.searchParams.get("r"), "https://www.example.org");
  assert.equal(url.searchParams.get("ns"), "1");
  assert.equal(url.searchParams.get("t"), "Public page title");
  assert.deepEqual([...url.searchParams.keys()].sort(), ["ns", "p", "r", "rnd", "t"]);
  assert.doesNotMatch(url.href, /private|secret/);
});

test("does not transmit an internal or malformed referrer", () => {
  for (const referrer of ["https://www.farmsuccession.eu/es/?email=private", "not-a-url", ""]) {
    const { beacons } = run({ referrer });
    const url = new URL(beacons[0]!);
    assert.equal(url.searchParams.has("r"), false);
  }
});

test("respects DNT and GPC without persisting an opt-out", () => {
  assert.equal(run({ dnt: "1" }).beacons.length, 0);
  assert.equal(run({ gpc: true }).beacons.length, 0);
  assert.doesNotMatch(client, /localStorage|sessionStorage|document\.cookie|screen\./u);
  assert.doesNotMatch(client, /navigator\.webdriver|navigator\.userAgent|document\.title/u);
});

test("falls back to a tracking pixel when sendBeacon declines the request", () => {
  const { beacons, images } = run({ beaconWorks: false });
  assert.equal(beacons.length, 1);
  assert.equal(images.length, 1);
  const url = new URL(images[0]!.src);
  assert.equal(url.searchParams.get("p"), "/es/recursos/test/?kind=GRANT");
  assert.equal(url.searchParams.get("t"), "Public page title");
  assert.equal(url.searchParams.get("ns"), "1");
});

test("sends only static multilingual page titles and tolerates a missing title", () => {
  for (const title of ["Νέα γεωργών · FarmSuccession", "Młodzi rolnicy · FarmSuccession", "", null]) {
    const { beacons } = run({ title });
    const url = new URL(beacons[0]!);
    assert.equal(url.searchParams.get("t"), title || null);
    assert.doesNotMatch(url.href, /Reader-controlled/u);
    assert.equal(url.searchParams.has("b"), false);
  }
});

test("nothing in an address leaves the browser except the site's own filters", () => {
  const { beacons } = run({
    path: "/es/buscar/",
    query:
      "?%71=private&q=secret&looking=private&kind=GRANT&kind=LAND&territory=ES%2Fla-palma&fbclid=private&email=private%40example.org&from=%2Fes%2Fbuscar%2F%3Fq%3Dsecret&status=private%40example.org",
    referrer: "https://user:secret@search.example/private/article?p=secret&query=private#secret",
  });
  const url = new URL(beacons[0]!);
  assert.equal(url.searchParams.get("p"), "/es/buscar/?kind=GRANT&kind=LAND&territory=ES%2Fla-palma");
  assert.equal(url.searchParams.get("r"), "https://search.example", "a referring address can carry search text: only its site is sent");
  assert.doesNotMatch(url.href, /private|secret|fbclid|email/u);
});

test("the filters the client keeps are the search's own", () => {
  const listed = JSON.parse(/var FILTERS = (\[[^\]]*\])/u.exec(client)![1]!) as string[];
  assert.deepEqual(listed, FACETS, "a new search filter must be added to the analytics client, or left out on purpose");
});

test("disabled analytics makes no request", () => {
  const { beacons, images } = run({ disabled: true });
  assert.equal(beacons.length + images.length, 0);
});
