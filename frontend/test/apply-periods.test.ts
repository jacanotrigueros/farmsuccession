import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { decodeHTML } from "entities";

import type { Call, Resource } from "../../src/types/snapshot.ts";
import { APPLY_RANK, applyKey } from "../public/apply.js";
import { recordSlug } from "../public/search-scope.js";
import { dateIn } from "../src/lib/language.ts";
import { callStateLabel, noKnownCallLabel, stateLabel } from "../src/lib/vocabulary.ts";
import { words } from "../src/lib/words.ts";
import { dataFiles } from "./data-files.ts";

const ROOT = path.join(import.meta.dirname, "..", "..");
const DIST = path.join(ROOT, "frontend", "dist");

type Snapshot = { country?: string; metadata: { language: string }; resources: Resource[] };
const records = dataFiles<Snapshot>().flatMap(({ data: snapshot }) =>
  snapshot.resources.map((resource) => ({ resource, country: snapshot.country, language: snapshot.metadata.language })),
);
const htmlOf = (resource: Resource, country?: string): string =>
  readFileSync(
    path.join(DIST, country ? `${country.toLowerCase()}/${recordSlug(country)}` : "resources", resource.id, "index.html"),
    "utf8",
  );
const blocksOf = (html: string) => [...html.matchAll(/<section\b([^>]*\bdata-apply-answers="[^"]*"[^>]*)>([\s\S]*?)<\/section>/gu)];
const attribute = (attributes: string, name: string): string | undefined => new RegExp(`\\b${name}="([^"]*)"`, "u").exec(attributes)?.[1];

test("there are documented periods to check, including records with several calls", () => {
  assert.ok(
    records.some(({ resource }) => (resource.calls?.length ?? 0) > 1),
    "no multi-call record: this regression would prove nothing",
  );
});

for (const { resource, country, language } of records.filter(({ resource }) => (resource.calls?.length ?? 0) > 1)) {
  test(`${resource.id}: every call gets its own named answer and browser payload`, () => {
    // The periods a reader can apply through come first, then upcoming, then closed; ties keep the file's
    // order (decisions/042). The build answers for its own day, as this test does.
    const today = new Date().toISOString().slice(0, 10);
    const rank = (call: Call) => APPLY_RANK[applyKey(call, resource.status, today) as keyof typeof APPLY_RANK];
    const calls = resource.calls!.toSorted((a, b) => rank(a) - rank(b));
    const blocks = blocksOf(htmlOf(resource, country));
    assert.equal(
      blocks.length,
      calls.length,
      `${resource.id}: ${calls.length} documented calls need ${calls.length} headline answers; array position must not hide a period`,
    );
    const carried = blocks.map((block) => JSON.parse(decodeHTML(attribute(block[1] ?? "", "data-apply-call") ?? "null")) as Call);
    assert.deepEqual(carried, calls, `${resource.id}: the browser must receive every call, open ones first, not a selected call`);

    for (const [index, call] of calls.entries()) {
      const attributes = blocks[index]?.[1] ?? "";
      const body = decodeHTML(blocks[index]?.[2] ?? "");
      assert.ok(body.includes(call.name), `${resource.id}: answer ${index + 1} does not name the call it answers`);
      const consulted = resource.sources.find((source) => source.url === call.sourceUrl)?.consultedOn;
      assert.ok(consulted, `${resource.id}: ${call.name} has no source consultation date`);
      const checked = words(language).checkedOn.replace("{date}", dateIn(consulted, language));
      assert.ok(
        body.replaceAll(/<[^>]*>/gu, "").includes(checked),
        `${resource.id}: ${call.name} must show its own source's consultation date`,
      );
      for (const date of [call.opens, call.closes].filter((date): date is string => date !== undefined)) {
        assert.ok(body.includes(`datetime="${date}"`), `${resource.id}: ${call.name} lost its own documented date ${date}`);
      }
      const answers = JSON.parse(decodeHTML(attribute(attributes, "data-apply-answers") ?? "null")) as Record<string, { text: string }>;
      assert.equal(
        answers.openByDates?.text,
        words(language).applyOpenByDates.replace("{date}", call.closes ? dateIn(call.closes, language) : ""),
        `${resource.id}: ${call.name} must refresh with its own translated deadline, not another call's`,
      );
    }
    assert.equal(
      [...htmlOf(resource, country).matchAll(/<script[^>]*\bsrc="\/apply\.js"/gu)].length,
      1,
      `${resource.id}: all answers share one date-refresh script, not one script per call`,
    );
  });
}

test("one-call records still render one answer and active records without calls invent none", () => {
  for (const { resource, country } of records) {
    const count = resource.calls?.length ?? 0;
    if (count === 1) assert.equal(blocksOf(htmlOf(resource, country)).length, 1, `${resource.id}: one call still needs one answer`);
    if (count === 0 && resource.status === "ACTIVE") {
      assert.equal(blocksOf(htmlOf(resource, country)).length, 0, `${resource.id}: no documented call must not become an invented answer`);
    }
  }
});

test("resources without a documented call describe availability rather than inventing an application question", () => {
  let checked = 0;
  for (const { resource, country, language } of records.filter(({ resource }) => !resource.calls?.length)) {
    const blocks = blocksOf(htmlOf(resource, country));
    if (blocks.length === 0) continue;
    const body = decodeHTML(blocks[0]![2]!);
    const heading = /<h2\b[^>]*>([\s\S]*?)<\/h2>/u.exec(body)?.[1]?.trim();
    assert.equal(heading, words(language).availabilityTitle, `${resource.id}: no call means no application-period question`);
    checked++;
  }
  assert.ok(checked > 0, "announced and unconfirmed records must be inspected too");
});

test("a record whose later call is open answers with it first", () => {
  // The Balearic FOGAIBA record lists its closed 2025 call before its 2026 one; a reader asking "can I apply?"
  // read "no" first while the same page documented an open period.
  const balearic = records.find(({ resource }) => resource.id === "illes-balears-fogaiba-creacion-empresas-jovenes-agricultores");
  assert.ok(balearic, "the Balearic FOGAIBA record is gone; choose another record with a closed call listed before an open one");
  const blocks = blocksOf(htmlOf(balearic.resource, balearic.country));
  const tones = blocks.map((block) => attribute(block[1] ?? "", "data-tone"));
  const firstNo = tones.indexOf("no");
  const lastYes = tones.lastIndexOf("yes");
  if (lastYes >= 0 && firstNo >= 0) assert.ok(lastYes < firstNo, `an open period must come before a closed one: ${tones.join(", ")}`);
});

test("the answer to whether a reader can apply comes before what the resource offers", () => {
  // On a phone the answer sat a screen below the title, after the summary and the buttons, while a green
  // "active" tag above the title read like a yes (decisions/042).
  let checked = 0;
  for (const { resource, country, language } of records) {
    const html = htmlOf(resource, country);
    const answer = html.search(/<section\b[^>]*\bdata-apply-answers=/u);
    if (answer < 0) continue;
    const offers = html.indexOf(`>${words(language).offersTitle}<`);
    assert.ok(offers > answer, `${resource.id}: the application answer must precede "${words(language).offersTitle}"`);
    checked++;
  }
  assert.ok(checked > 0, "no record answers whether a reader can apply, so this check proved nothing");
});

test("a record with one documented call names the call before the answer, so the answer reads as being about that call", () => {
  // A call can be for a different applicant than the people the record is for: an advisory body is the
  // applicant, the farmer is the reader. "No: the call is closed" under the question "Can I apply now?"
  // is then read as the farmer's answer by anyone who takes the headline without the page.
  const single = records.filter(({ resource }) => resource.calls?.length === 1);
  assert.ok(single.length > 0, "no single-call record: this regression would prove nothing");
  for (const { resource, country } of single) {
    const block = blocksOf(htmlOf(resource, country))[0];
    if (!block) continue;
    const body = decodeHTML(block[2] ?? "");
    const named = body.indexOf(resource.calls![0]!.name);
    const answered = body.indexOf("data-apply-text");
    assert.ok(named !== -1, `${resource.id}: the answer does not name its call`);
    assert.ok(
      named < answered,
      `${resource.id}: the call is named after its answer, so the answer comes first and reads as the resource's`,
    );
  }
});

test("a page gives one answer about a period: a state the dates already answer is not printed under it", () => {
  let checked = 0;
  for (const { resource, country, language } of records) {
    const dated = (resource.calls ?? []).filter(({ state, closes }) => state === "OPEN" && closes !== undefined);
    if (dated.length === 0) continue;
    const text = words(language);
    const others = (resource.calls ?? []).some((call) => call.state === "OPEN" && call.closes === undefined);
    const stated = decodeHTML(htmlOf(resource, country))
      .replaceAll(/<[^>]*>/gu, "")
      .replaceAll(/\s+/gu, " ");
    const open = `${text.asConsulted}${text.labelSeparator}`.replaceAll(/\s+/gu, " ").trimEnd() + ` ${callStateLabel("OPEN", language)}`;
    if (!others) {
      assert.ok(
        !stated.includes(open),
        `${resource.id}: "${open}" stays on the page after the closing date and contradicts the headline, which answers from the dates`,
      );
    }
    checked++;
  }
  assert.ok(checked > 0, "no open period with a closing date: this regression would prove nothing");
});

test("an operating record whose documented periods had ended when read says so in its tag", () => {
  let checked = 0;
  for (const { resource, country, language } of records.filter(({ resource }) => resource.status === "ACTIVE" && resource.calls?.length)) {
    const ended = resource.calls!.every((call) => ["closed", "deadlinePassed"].includes(applyKey(call, "ACTIVE", call.consultedOn) ?? ""));
    const tag = /<span class="tag tag-status[^>]*>([\s\S]*?)<\/span>/u
      .exec(htmlOf(resource, country))?.[1]
      ?.replaceAll(/<[^>]*>/gu, "")
      .trim();
    assert.equal(
      decodeHTML(tag ?? ""),
      ended ? noKnownCallLabel("NO_KNOWN_CALL", language) : stateLabel("ACTIVE", language),
      `${resource.id}: a green "active" over calls that have all closed was read as "you can apply"`,
    );
    if (ended) checked++;
  }
  assert.ok(checked > 0, "no active record with every period closed: this regression would prove nothing");
});

test("the regional installation aids give their amounts and a period, not only who can apply", () => {
  const html = decodeHTML(readFileSync(path.join(DIST, "es", "ayudas-jovenes-agricultores", "index.html"), "utf8")).replaceAll(
    /\s+/gu,
    " ",
  );
  const rioja = records.find(({ resource }) => resource.id === "la-rioja-establecimiento-jovenes-agricultores");
  assert.ok(rioja, "the La Rioja record is gone; choose another regional aid with an amount");
  const start = html.indexOf('href="/es/recursos/la-rioja-establecimiento-jovenes-agricultores/"');
  const card = html.slice(start, html.indexOf("</li></ul>", start) + 4000);
  assert.ok(start > 0, "the guide no longer links the La Rioja aid");
  assert.match(card, /data-amounts/u, "the guide leaves the reader without the amount the record already holds");
  assert.match(card, /data-period/u, "the guide leaves the reader without the dates the record already holds");
});

test("a static resource card shows its named period, dates and reading", () => {
  const sample = records.find(({ resource }) => resource.id === "es-programa-cultiva");
  assert.ok(sample?.resource.calls?.length);
  const call = sample.resource.calls[0]!;
  const html = readFileSync(path.join(DIST, "es", "index.html"), "utf8");
  const cards = [...html.matchAll(/<li\b[^>]*data-kind="[^"]+"[^>]*>([\s\S]*?)<\/li>/gu)];
  const card = cards.find((match) => match[1]?.includes(`/es-programa-cultiva/`))?.[1];
  assert.ok(card);
  assert.ok(card.includes("data-card-periods"));
  assert.ok(decodeHTML(card).includes(call.name));
  if (call.opens) assert.ok(card.includes(`datetime="${call.opens}"`));
  if (call.closes) assert.ok(card.includes(`datetime="${call.closes}"`));
  assert.ok(decodeHTML(card).includes(dateIn(call.consultedOn, "es")));
});

test("guide periods show the reading date of each documented call", () => {
  let count = 0;
  for (const relative of readdirSync(DIST, { recursive: true })) {
    if (typeof relative !== "string" || !relative.endsWith("index.html")) continue;
    const html = readFileSync(path.join(DIST, relative), "utf8");
    for (const match of html.matchAll(/<p\b[^>]*\bdata-period(?:\s|[=>])[^>]*>[\s\S]*?<\/p>/gu)) {
      assert.match(match[0], /<time\b[^>]*\bdata-call-checked\b[^>]*\bdatetime="\d{4}-\d{2}-\d{2}"/u, relative);
      count++;
    }
  }
  assert.ok(count > 0, "no guide period was checked");
});
