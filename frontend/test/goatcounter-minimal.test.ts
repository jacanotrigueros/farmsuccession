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
  title?: string;
  webdriver?: boolean;
  windowSignals?: Record<string, boolean>;
  documentSignals?: Record<string, boolean>;
};

function run(options: Options = {}) {
  const beacons: string[] = [];
  const images: Array<{ src: string }> = [];
  const document = {
    referrer: options.referrer ?? "https://www.example.org/some/path?email=private",
    ...options.documentSignals,
    title: "Reader-controlled title (must not be sent)",
    querySelector: () => ({
      getAttribute: (name: string) =>
        name === "data-goatcounter-title" ? (options.title ?? "Public page title") : "https://farmsuccession.goatcounter.com/count",
    }),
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
    webdriver: options.webdriver ?? false,
    sendBeacon(url: string) {
      beacons.push(url);
      return options.beaconWorks ?? true;
    },
  };

  runInNewContext(client, {
    URL,
    document,
    navigator,
    window: options.windowSignals ?? {},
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
  assert.equal(run({ dnt: "1", webdriver: true }).beacons.length, 0);
  assert.equal(run({ gpc: true, webdriver: true }).beacons.length, 0);
  assert.doesNotMatch(client, /localStorage|sessionStorage|document\.cookie|screen\.|navigator\.userAgent|document\.title/u);
});

test("falls back to a tracking pixel when sendBeacon declines the request", () => {
  const { beacons, images } = run({ beaconWorks: false });
  assert.equal(beacons.length, 1);
  assert.equal(images.length, 1);
  assert.equal(new URL(images[0]!.src).searchParams.get("p"), "/es/recursos/test/");
});

test("sends public multilingual titles but not reader-controlled document titles", () => {
  for (const title of ["Νέα γεωργών · FarmSuccession", "Młodzi rolnicy · FarmSuccession", ""]) {
    const { beacons } = run({ title });
    const url = new URL(beacons[0]!);
    assert.equal(url.searchParams.get("t"), title || null);
    assert.doesNotMatch(url.href, /Reader-controlled/u);
  }
});

test("sends automated visits with the official positive bot codes, never b=1", () => {
  const cases: [Options, string][] = [
    [{ windowSignals: { callPhantom: true } }, "150"],
    [{ windowSignals: { _phantom: true } }, "150"],
    [{ windowSignals: { phantom: true } }, "150"],
    [{ windowSignals: { __nightmare: true } }, "151"],
    [{ documentSignals: { __selenium_unwrapped: true } }, "152"],
    [{ documentSignals: { __webdriver_evaluate: true } }, "152"],
    [{ documentSignals: { __driver_evaluate: true } }, "152"],
    [{ webdriver: true }, "153"],
  ];
  for (const [options, code] of cases) {
    for (const beaconWorks of [true, false]) {
      const { beacons, images } = run({ ...options, beaconWorks });
      assert.equal(beacons.length, 1);
      const url = new URL(beaconWorks ? beacons[0]! : images[0]!.src);
      assert.equal(url.searchParams.get("b"), code);
      assert.equal(url.searchParams.get("ns"), "1");
      assert.deepEqual([...url.searchParams.keys()].sort(), ["b", "ns", "p", "r", "rnd", "t"]);
    }
  }
});
