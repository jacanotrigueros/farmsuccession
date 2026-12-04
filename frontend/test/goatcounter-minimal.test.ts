import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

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
  filters?: Record<string, string[]>;
};

function run(options: Options = {}) {
  const beacons: string[] = [];
  const images: Array<{ src: string }> = [];
  const events = new EventTarget();
  const window = new EventTarget();
  const location = new URL(
    `https://farmsuccession.eu${options.path ?? "/es/recursos/test/"}${options.query ?? "?q=private&kind=GRANT&looking=secret"}#private`,
  );
  const document = {
    addEventListener: events.addEventListener.bind(events),
    querySelectorAll(selector: string) {
      assert.equal(selector, "[data-search] input[type=checkbox][name]");
      return Object.entries(options.filters ?? {}).flatMap(([name, values]) => values.map((value) => ({ name, value })));
    },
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
    location,
    window,
    URLSearchParams,
    setTimeout,
    clearTimeout,
  });

  return {
    beacons,
    images,
    change(query: string) {
      location.search = query;
      events.dispatchEvent(new Event("searchchange"));
    },
    hide() {
      window.dispatchEvent(new Event("pagehide"));
    },
  };
}

test("sends the page with its filters and the referring site, without search text or session", () => {
  const { beacons, images } = run({ path: "/es/buscar/", filters: { kind: ["GRANT"] } });
  assert.equal(beacons.length, 1);
  assert.equal(images.length, 0);
  const url = new URL(beacons[0]!);
  assert.equal(url.origin, "https://farmsuccession.goatcounter.com");
  assert.equal(url.pathname, "/count");
  assert.equal(url.searchParams.get("p"), "/es/buscar/?kind=GRANT");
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
  assert.equal(url.searchParams.get("p"), "/es/recursos/test/");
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
    filters: { kind: ["GRANT", "LAND"], territory: ["ES/la-palma"], status: ["ACTIVE"] },
    query:
      "?%71=private&q=secret&looking=private&kind=LAND&kind=INVENTED&kind=GRANT&kind=GRANT&territory=ES%2Fla-palma&territory=PT%2Facores&country=ES&fbclid=private&email=private%40example.org&from=%2Fes%2Fbuscar%2F%3Fq%3Dsecret&status=private%40example.org",
    referrer: "https://user:secret@search.example/private/article?p=secret&query=private#secret",
  });
  const url = new URL(beacons[0]!);
  assert.equal(url.searchParams.get("p"), "/es/buscar/?kind=GRANT&kind=LAND&territory=ES%2Fla-palma");
  assert.equal(url.searchParams.get("r"), "https://search.example", "a referring address can carry search text: only its site is sent");
  assert.doesNotMatch(url.href, /private|secret|fbclid|email|INVENTED|acores|country/u);
});

test("does not count even known filter values on a record or home page", () => {
  for (const path of ["/es/recursos/test/", "/es/", "/"]) {
    const { beacons } = run({ path, query: "?kind=TRAINING&territory=ES%2Fla-palma" });
    assert.equal(new URL(beacons[0]!).searchParams.get("p"), path);
  }
});

test("counts the latest filters after three seconds without a filter change", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { beacons, change, hide } = run({
    path: "/es/buscar/",
    query: "?q=private",
    filters: { kind: ["TRAINING"], territory: ["ES/la-palma"] },
  });

  change("?q=secret");
  t.mock.timers.tick(3000);
  assert.equal(beacons.length, 1, "search text alone must not count");

  change("?kind=TRAINING");
  t.mock.timers.tick(2000);
  change("?territory=ES%2Fla-palma&kind=TRAINING");
  t.mock.timers.tick(2000);
  change("?q=secret&kind=TRAINING&territory=ES%2Fla-palma");
  t.mock.timers.tick(999);
  assert.equal(beacons.length, 1);
  t.mock.timers.tick(1);
  assert.equal(beacons.length, 2, "text and URL parameter order must not restart the filter timer");

  const url = new URL(beacons[1]!);
  const loaded = run({
    path: "/es/buscar/",
    query: "?territory=ES%2Fla-palma&kind=TRAINING",
    filters: { kind: ["TRAINING"], territory: ["ES/la-palma"] },
  });
  assert.equal(url.searchParams.get("p"), "/es/buscar/?kind=TRAINING&territory=ES%2Fla-palma");
  assert.equal(url.searchParams.get("p"), new URL(loaded.beacons[0]!).searchParams.get("p"));
  assert.deepEqual([...url.searchParams.keys()].sort(), ["ns", "p", "rnd", "t"]);
  assert.equal(url.searchParams.get("ns"), "1");
  assert.equal(url.searchParams.get("t"), "Public page title");
  assert.doesNotMatch(url.href, /secret/u);

  hide();
  assert.equal(beacons.length, 2, "pagehide must not count a filter already sent by the timer");
});

test("flushes a pending change on pagehide exactly once", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { beacons, change, hide } = run({ path: "/search/", query: "?country=ES", filters: { country: ["ES", "PT"] } });

  change("?country=ES&q=private");
  hide();
  assert.equal(beacons.length, 1, "the initial search must not be counted again");
  change("?country=PT&q=secret");
  hide();
  assert.equal(beacons.length, 2);
  assert.equal(new URL(beacons[1]!).searchParams.get("p"), "/search/?country=PT");
  assert.equal(new URL(beacons[1]!).searchParams.has("r"), false);
  hide();
  t.mock.timers.tick(3000);
  assert.equal(beacons.length, 2, "neither another pagehide nor the timer may repeat the count");
});

test("clearing all filters cancels the pending count and does not count the unfiltered search", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { beacons, change, hide } = run({
    path: "/es/buscar/",
    query: "?kind=GRANT",
    filters: { kind: ["GRANT", "TRAINING"] },
  });

  change("?kind=TRAINING");
  t.mock.timers.tick(2000);
  change("?q=secret");
  t.mock.timers.tick(3000);
  hide();
  assert.equal(beacons.length, 1);

  change("?q=secret&kind=TRAINING");
  hide();
  assert.equal(beacons.length, 2, "clearing filters must not disable later counts");
});

test("disabled analytics makes no request", () => {
  const { beacons, images } = run({ disabled: true });
  assert.equal(beacons.length + images.length, 0);
});
