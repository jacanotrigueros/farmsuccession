import assert from "node:assert/strict";
import { test } from "node:test";

import { citedCalls, memoryIn, radar, REGISTERS } from "../scripts/radar-calls.ts";
import { newCalls, relevant } from "../src/sources/bdns.ts";
import { SCOPE } from "../src/sources/radar-scope.ts";
import type { Api } from "../src/sources/watch-issue.ts";

const call = (numeroConvocatoria: string, descripcion: string) => ({
  numeroConvocatoria,
  descripcion,
  fechaRecepcion: "2026-12-01",
  nivel2: "REGION",
});
const answering =
  (content: unknown): typeof fetch =>
  () =>
    Promise.resolve(Response.json({ content, totalPages: 1 }));
const WANTED = "Ayudas a la incorporación de jóvenes agricultores 2027";

test("a title is proposed only when it is about farming and about entering or handing over", () => {
  assert.ok(relevant(WANTED, SCOPE));
  assert.ok(relevant("Bases de ayudas para personas agricultoras jóvenes", SCOPE));
  assert.ok(!relevant("Premio de poesía para jóvenes", SCOPE));
  assert.ok(!relevant("Sector Agrícola, incorporación de jóvenes cumpliendo medidas judiciales", SCOPE));
  assert.ok(!relevant("Ayuda por el coste de fertilizantes para agricultores", SCOPE));
});

test("a call already cited or proposed is not proposed again, and each only once", async () => {
  const send = answering([call("1", WANTED), call("2", WANTED)]);
  const found = await newCalls(SCOPE, "2026-12-01", new Set(["1"]), send);
  assert.deepEqual(
    found.map((item) => item.number),
    ["2"],
  );
  assert.deepEqual(citedCalls(['"https://www.infosubvenciones.es/bdnstrans/GE/es/convocatoria/931561"']), new Set(["931561"]));
});

test("an answer in another shape, or an error, stops the run instead of reading as no calls", async () => {
  await assert.rejects(newCalls(SCOPE, "2026-12-01", new Set(), answering(undefined)), /unexpected shape/u);
  await assert.rejects(
    newCalls(SCOPE, "2026-12-01", new Set(), () => Promise.resolve(new Response("", { status: 503 }))),
    /503/u,
  );
});

test("the radar remembers on its issue what it has proposed", async () => {
  let body = "";
  const posted: string[] = [];
  const api: Api = (method, path, sent) => {
    const text = sent && "body" in sent ? String(sent.body) : "";
    if (method === "GET") return Promise.resolve(body ? [{ number: 7, body, user: { login: "github-actions[bot]" } }] : []);
    if (path.endsWith("/comments")) posted.push(text);
    else body = text;
    return Promise.resolve({ number: 7 });
  };
  const send = answering([call("5", WANTED)]);
  await radar(api, "2026-12-30", new Set(), send, REGISTERS.slice(0, 1));
  await radar(api, "2027-01-06", new Set(), send, REGISTERS.slice(0, 1));
  assert.equal(posted.length, 1);
  assert.deepEqual(memoryIn(body), { until: "2027-01-06", seen: ["5"] });
});

test("a register that cannot be read fails the run, keeps the others and does not move the date", async () => {
  let body = "";
  const api: Api = (method, path, sent) => {
    if (method === "GET") return Promise.resolve(body ? [{ number: 7, body, user: { login: "github-actions[bot]" } }] : []);
    if (!path.endsWith("/comments") && sent && "body" in sent) body = String(sent.body);
    return Promise.resolve({ number: 7 });
  };
  const broken = { name: "Broken", find: () => Promise.reject(new Error("down")) };
  const run = radar(api, "2026-12-30", new Set(), answering([call("5", WANTED)]), [...REGISTERS.slice(0, 1), broken]);
  await assert.rejects(run, /Broken: down/u);
  assert.deepEqual(memoryIn(body), { until: "2026-12-07", seen: ["5"] });
});
