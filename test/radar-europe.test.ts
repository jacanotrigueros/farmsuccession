import assert from "node:assert/strict";
import { test } from "node:test";

import { france, germany, greece, netherlands, slovakia } from "../src/sources/europe.ts";
import { EUROPE } from "../src/sources/radar-scope.ts";

const answering =
  (body: string): typeof fetch =>
  () =>
    Promise.resolve(new Response(body));
const keys = (found: { calls: { number: string }[] }) => found.calls.map((call) => call.number);
const none = new Set<string>();
const scheme = (id: string, title: string, created: string) => ({ id, title, created, intro: "", url: `/s/${id}` });
const aid = (slug: string, name: string) => ({ slug, name, url: `/aides/${slug}/`, time_create: "2026-12-01T10:00:00+01:00" });
const act = (ada: string, subject: string) => ({ ada, subject, issueDate: Date.parse("2026-12-01") });

test("a new Dutch scheme in scope is proposed once", async () => {
  const send = answering(
    JSON.stringify([
      scheme("a", "Vestigingssteun jonge landbouwers", "2026-12-01"),
      scheme("b", "Subsidie zonnepanelen", "2026-12-01"),
      scheme("c", "Vestigingssteun jonge landbouwers", "2020-01-01"),
    ]),
  );
  assert.deepEqual(keys(await netherlands(EUROPE.netherlands, "2026-11-01", none, send)), ["nl:a"]);
  assert.deepEqual(keys(await netherlands(EUROPE.netherlands, "2026-11-01", new Set(["nl:a"]), send)), []);
});

test("the German feed is read, and says when it may have left entries behind", async () => {
  const item =
    "<item><title>Förderung für Junglandwirte und Fischerei</title><link>https://example.org/p/x.html?a=1&amp;b=2</link><pubDate>Fri, 18 Dec 2026 14:21:45 +0100</pubDate><description></description></item>";
  const send = answering(`<rss><channel>${item}</channel></rss>`);
  const found = await germany(EUROPE.germany, "2026-12-01", none, send);
  assert.deepEqual(keys(found), ["de:/p/x.html"]);
  assert.match(found.warnings.join(), /may have gone by/u);
  assert.deepEqual((await germany(EUROPE.germany, "2026-12-20", none, send)).warnings, []);
});

test("only a Greek act headed as a call is proposed", async () => {
  const send = answering(
    JSON.stringify({
      info: { total: 2 },
      decisions: [
        act("A1", "Πρόσκληση για την εγκατάσταση νέων γεωργών"),
        act("A2", "Ολοκλήρωση του έργου εγκατάστασης νέων γεωργών της περιφέρειας, 3η πρόσκληση"),
      ],
    }),
  );
  assert.deepEqual(keys(await greece(EUROPE.greece, "2026-11-01", none, send)), ["gr:A1"]);
});

test("an answer in another shape stops the run instead of reading as nothing new", async () => {
  await assert.rejects(netherlands(EUROPE.netherlands, "2026-11-01", none, answering("[]")), /unexpected shape/u);
  await assert.rejects(germany(EUROPE.germany, "2026-11-01", none, answering("<html></html>")), /unexpected shape/u);
  await assert.rejects(greece(EUROPE.greece, "2026-11-01", none, answering("{}")), /unexpected shape/u);
});

test("France asks for a token with the key and proposes what is new and in scope", async () => {
  const name = "Dotation jeunes agriculteurs";
  const send: typeof fetch = (url, init) => {
    const address = url instanceof Request ? url.url : url.toString();
    if (address.endsWith("/api/connexion/")) {
      assert.equal(new Headers(init?.headers).get("X-AUTH-TOKEN"), "k");
      return Promise.resolve(Response.json({ token: "t" }));
    }
    assert.equal(new Headers(init?.headers).get("Authorization"), "Bearer t");
    return Promise.resolve(Response.json({ results: [aid("a", name), aid("b", "Rénover une mairie")], count: 2 }));
  };
  const found = await france(EUROPE.france, "2026-11-01", none, "k", send);
  assert.deepEqual(keys(found), ["fr:a"]);
  assert.equal(found.calls[0]?.url, "https://aides-territoires.beta.gouv.fr/aides/a/");
  assert.deepEqual(keys(await france(EUROPE.france, "2026-11-01", new Set(["fr:a"]), "k", send)), []);
  await assert.rejects(france(EUROPE.france, "2026-11-01", none, "k", answering("{}")), /no token/u);
});

const vyzva = (id: number, nazovSk: string) => ({ id, nazovSk, createdAt: Date.parse("2026-12-01"), zrusena: false });

test("a new Slovak call in scope is proposed, and a partial answer stops the run", async () => {
  const results = [vyzva(1, "Podpora mladých poľnohospodárov"), vyzva(2, "Miestne podporné služby")];
  const send = answering(JSON.stringify({ results, size: 2 }));
  assert.deepEqual(keys(await slovakia(EUROPE.slovakia, "2026-11-01", none, send)), ["sk:1"]);
  await assert.rejects(slovakia(EUROPE.slovakia, "2026-11-01", none, answering(JSON.stringify({ results, size: 3 }))), /page the query/u);
  await assert.rejects(slovakia(EUROPE.slovakia, "2026-11-01", none, answering("{}")), /unexpected shape/u);
});
