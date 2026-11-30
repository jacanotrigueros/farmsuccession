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
  search?: boolean;
  disabled?: boolean;
};

function run(options: Options = {}) {
  const catalogue = JSON.stringify({
    options: {
      country: { ES: "Spain" },
      territory: { "ES/CM": "Castilla-La Mancha" },
      kind: { GRANT: "Grant" },
      openCalls: { OPEN: "Open" },
      status: { ACTIVE: "Active" },
      scope: { NATIONAL: "National" },
      profile: { YOUNG: "Young farmer" },
    },
  });
  const beacons: string[] = [];
  const images: Array<{ src: string }> = [];
  let listener: ((event: { detail: unknown }) => void) | undefined;
  const document = {
    referrer: options.referrer ?? "https://www.example.org/some/path?email=private",
    title: "Reader-controlled title (must not be sent)",
    querySelector: (selector: string) => {
      if (selector === 'meta[property="og:title"]') {
        return options.title === null ? null : { content: options.title ?? "Public page title" };
      }
      if (selector === "[data-search]") return options.search ? { dataset: { labels: catalogue } } : null;
      return options.disabled ? null : { getAttribute: () => "https://farmsuccession.goatcounter.com/count" };
    },
    addEventListener(_name: string, handler: (event: { detail: unknown }) => void) {
      listener = handler;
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
      pathname: options.path ?? "/es/recursos/test/",
      hostname: "farmsuccession.eu",
      search: "?email=private&campaign=tracking",
      hash: "#private",
    },
    Math,
  });

  return { beacons, images, emit: (detail: unknown) => listener?.({ detail }) };
}

test("sends path, external origin and no session, but no query, size or visitor identifier", () => {
  const { beacons, images } = run();
  assert.equal(beacons.length, 1);
  assert.equal(images.length, 0);
  const url = new URL(beacons[0]!);
  assert.equal(url.origin, "https://farmsuccession.goatcounter.com");
  assert.equal(url.pathname, "/count");
  assert.equal(url.searchParams.get("p"), "/es/recursos/test/");
  assert.equal(url.searchParams.get("r"), "https://www.example.org/");
  assert.equal(url.searchParams.get("ns"), "1");
  assert.equal(url.searchParams.get("t"), "Public page title");
  assert.deepEqual([...url.searchParams.keys()].sort(), ["ns", "p", "r", "rnd", "t"]);
  assert.doesNotMatch(url.href, /private|tracking/);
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

test("only reviewed public referrer paths survive; queries and fragments never do", () => {
  const publicPath = "https://www.dvs-gap-netzwerk.de/service/unsere-publikationen/newsletter-landaktuell/";
  const url = new URL(run({ referrer: publicPath + "?email=private#secret" }).beacons[0]!);
  assert.equal(url.searchParams.get("r"), publicPath);
  const unknown = new URL(run({ referrer: "https://example.org/account/private-name?token=secret" }).beacons[0]!);
  assert.equal(unknown.searchParams.get("r"), "https://example.org/");
});

test("search events accept catalogue codes only, deduplicate and never join dimensions", () => {
  const { beacons, emit } = run({ search: true });
  const detail = {
    empty: true,
    selected: { country: ["ES", "private@example.org", "constructor"], territory: ["ES/CM"], kind: ["GRANT"], openCalls: ["OPEN"] },
    q: "private@example.org",
  };
  emit(detail);
  emit(detail);
  const events = beacons.slice(1).map((value) => new URL(value));
  assert.deepEqual(
    events.map((url) => url.searchParams.get("p")).sort(),
    [
      "/search-statistics/filter/country/ES",
      "/search-statistics/filter/kind/GRANT",
      "/search-statistics/filter/openCalls/OPEN",
      "/search-statistics/filter/territory/ES/CM",
      "/search-statistics/no-results",
      "/search-statistics/used",
    ],
  );
  for (const url of events) {
    assert.equal(url.searchParams.get("e"), "1");
    assert.equal(url.searchParams.get("ns"), "1");
    assert.deepEqual([...url.searchParams.keys()].sort(), ["e", "ns", "p", "rnd", "t"]);
    assert.doesNotMatch(url.href, /private|constructor|tracking/u);
  }
});

test("search events are inert with analytics disabled, DNT or GPC", () => {
  for (const options of [{ disabled: true }, { dnt: "1" }, { gpc: true }]) {
    const { beacons, images, emit } = run({ search: true, ...options });
    emit({ empty: true, selected: { country: ["ES"] } });
    assert.equal(beacons.length + images.length, 0);
  }
});

test("event fallback retains session suppression and the bounded payload", () => {
  const { images, emit } = run({ search: true, beaconWorks: false });
  emit({ empty: false, selected: {} });
  assert.equal(images.length, 2);
  const event = new URL(images[1]!.src);
  assert.equal(event.searchParams.get("p"), "/search-statistics/used");
  assert.equal(event.searchParams.get("ns"), "1");
  assert.equal(event.searchParams.get("e"), "1");
});

test("each allowed facet is counted independently and invalid event shapes are ignored", () => {
  const { beacons, emit } = run({ search: true });
  emit(null);
  emit({ empty: "true", selected: {} });
  assert.equal(beacons.length, 1);
  emit({ empty: false, selected: { status: ["ACTIVE"], scope: ["NATIONAL"], profile: ["YOUNG"], q: ["private"] } });
  const events = beacons.slice(1).map((value) => new URL(value));
  assert.deepEqual(
    events.map((url) => url.searchParams.get("p")).sort(),
    [
      "/search-statistics/filter/profile/YOUNG",
      "/search-statistics/filter/scope/NATIONAL",
      "/search-statistics/filter/status/ACTIVE",
      "/search-statistics/used",
    ],
  );
});
