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
};

function run(options: Options = {}) {
  const beacons: string[] = [];
  const images: Array<{ src: string }> = [];
  const document = {
    referrer: options.referrer ?? "https://www.example.org/some/path?email=private",
    title: "Reader-controlled title (must not be sent)",
    querySelector: (selector: string) => {
      if (selector === 'meta[property="og:title"]') {
        return options.title === null ? null : { content: options.title ?? "Public page title" };
      }
      return { getAttribute: () => "https://farmsuccession.goatcounter.com/count" };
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

  return { beacons, images };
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
