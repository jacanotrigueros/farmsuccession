import assert from "node:assert/strict";
import { test } from "node:test";

import { germany, greece, netherlands } from "../src/sources/europe.ts";
import { EUROPE } from "../src/sources/radar-scope.ts";

const answering =
  (body: string): typeof fetch =>
  () =>
    Promise.resolve(new Response(body));
const keys = (found: { calls: { number: string }[] }) => found.calls.map((call) => call.number);
const none = new Set<string>();
const scheme = (id: string, title: string, created: string) => ({ id, title, created, intro: "", url: `/s/${id}` });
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
