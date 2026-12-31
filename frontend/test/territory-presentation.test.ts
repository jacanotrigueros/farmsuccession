import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";

import { decodeHTML } from "entities";

import { published } from "./public-corpus.ts";
import { ancestorLayers, layerKey, leafLayers, snapshotLayer, excludedFrom } from "../../src/layers.ts";
import { loadTerritories } from "../../src/territories.ts";
import { recordSlug, regionSlug, searchPath } from "../public/search-scope.js";
import { isAppliedFor, isFirstEstablishmentAid } from "../src/lib/goals.ts";
import { counted, words } from "../src/lib/words.ts";

const DIST = path.join(import.meta.dirname, "..", "dist");
const catalogue = loadTerritories();
const snapshots = published.map(({ data }) => ({ data, layer: snapshotLayer(data) }));
const byLayer = new Map(snapshots.map((entry) => [layerKey(entry.layer), entry]));
const htmlAt = (url: string) => decodeHTML(readFileSync(path.join(DIST, url, "index.html"), "utf8"));
const resourceUrl = (id: string, country?: string) =>
  country ? `/${country.toLowerCase()}/${recordSlug(country)}/${id}/` : `/resources/${id}/`;
const allRecords = new Set(
  snapshots.flatMap(({ data }) => data.resources.map((r) => resourceUrl(r.id, "country" in data ? data.country : undefined))),
);
// A European card may also lead to its national counterpart; that cross-reference is not one of the lists.
const links = (html: string) =>
  [...html.replace(/<p[^>]*data-counterpart[^>]*>[\s\S]*?<\/p>/gu, "").matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/gu)].map((m) => m[1]!);

test("every regional and grouping page retains exactly its own and inherited resource destinations, including empty and large regions", () => {
  let checked = 0;
  for (const { layer } of snapshots) {
    if (layer.level !== "REGION" && layer.level !== "HUB") continue;
    const slug = layer.level === "REGION" ? layer.region : layer.hub;
    const route = `/${layer.country.toLowerCase()}/${regionSlug(layer.country)}/${slug}/`;
    const scopes = [...ancestorLayers(layer, catalogue), layer].flatMap((l) => byLayer.get(layerKey(l)) ?? []);
    const expected = scopes
      .flatMap(({ data }) =>
        data.resources
          .filter((r) => !excludedFrom(r.scope.except, layer))
          .map((r) => resourceUrl(r.id, "country" in data ? data.country : undefined)),
      )
      .toSorted();
    const actual = links(htmlAt(route))
      .filter((url) => allRecords.has(url))
      .toSorted();
    assert.deepEqual(actual, expected, `${route}: density changes must not omit, repeat or widen resource destinations`);
    checked++;
  }
  assert.ok(checked > 100, "the check must cover the territorial corpus, not only a selected region");
});

test("inherited-only pages put applicable resources before discovery controls and omit the empty local list", () => {
  let checked = 0;
  for (const { data, layer } of snapshots) {
    if ((layer.level !== "REGION" && layer.level !== "HUB") || data.resources.length > 0) continue;
    const slug = layer.level === "REGION" ? layer.region : layer.hub;
    const route = `/${layer.country.toLowerCase()}/${regionSlug(layer.country)}/${slug}/`;
    const html = htmlAt(route);
    const nearestFirst = ancestorLayers(layer, catalogue)
      .toReversed()
      .flatMap((above) => byLayer.get(layerKey(above)) ?? [])
      .filter(({ data }) => data.resources.some((r) => !excludedFrom(r.scope.except, layer)));
    assert.doesNotMatch(
      html,
      /id="own"|href="#own"|id="only"|data-filter\b|aria-label="[^"]*"[^>]*data-figure/u,
      `${route}: an empty local list must not offer its jump, count or filter`,
    );
    const language = data.metadata.language;
    const search = html.indexOf('role="search"');
    const firstSection = html.indexOf('aria-labelledby="inherited"');
    const nearby = html.slice(search, firstSection >= 0 ? firstSection : html.indexOf('id="needs"'));
    assert.ok(search >= 0, `${route}: the shortcut belongs with the territorial search`);
    const shortcut = /<a href="#needs" class="([^"]+)"[^>]*>\s*([^<]+)\s*<\/a>/u.exec(nearby);
    assert.ok(
      shortcut?.[1]?.includes("min-h-(--spacing-target)") && shortcut[2]?.trim() === words(language).navNeeds,
      `${route}: readers need a visible, tappable shortcut to the topics beside the territorial search, before the long inherited list`,
    );
    assert.ok(html.includes('id="needs"'), `${route}: the shortcut must lead to the topic block`);
    assert.ok(
      !html.includes(`aria-label="${words(language).statsLabel}"`),
      `${route}: an inherited-only page needs no zero local statistic`,
    );
    // One contributing layer is not grouped: the section heading is its fold.
    if (nearestFirst.length > 1) {
      const inherited = html.indexOf('id="inherited"');
      assert.ok(inherited >= 0 && inherited < html.indexOf('id="needs"'), `${route}: the usable records precede topic shortcuts`);
      const layerNames = [...html.matchAll(/<h[23]\b[^>]*data-layer[^>]*>\s*([^<]+)/gu)].map(([, name]) => name!.trim());
      assert.deepEqual(
        layerNames,
        nearestFirst.map(({ layer, data }) => (layer.level === "EU" ? words(language).euName : data.officialName)),
        `${route}: the closest contributing layer must be open first`,
      );
      assert.equal(
        [...html.matchAll(/<details\b[^>]*data-record-group[^>]*\bopen(?:\s|>)/gu)].length,
        nearestFirst.length,
        `${route}: readers should not have to disclose groups to see what applies`,
      );
    }
    if (nearestFirst.length === 1) {
      assert.match(html, /<details\b[^>]*data-record-group[^>]*\bopen(?:\s|>)/u, `${route}: the single layer must be open`);
    }
    checked++;
  }
  assert.ok(checked > 0, "the regression needs at least one inherited-only territory");
});

test("Europe-wide discovery and the EU layer have distinct entry points", () => {
  const home = htmlAt("/");
  const header = home.slice(0, home.indexOf("</header>"));
  assert.match(
    header,
    /<a\b[^>]*href="\/eu\/"[^>]*>[\s\S]*?European Union\s*<\/span>/u,
    "the selector must identify the EU layer by its institutional name",
  );
  assert.match(
    home,
    /<a\b(?=[^>]*href="\/eu\/#own")(?=[^>]*min-h-\(--spacing-target\))[^>]*>\s*See all European Union resources\s*<\/a>/u,
    "the home page needs a visible, tappable shortcut to the EU layer's documented resources",
  );
  assert.match(htmlAt("eu"), /id="own"/u, "the shortcut must reach the EU resource list");
});

test("documentary groupings show their children and pin every local search to all and only those children", () => {
  const hubs = snapshots.filter(({ layer }) => layer.level === "HUB");
  assert.ok(hubs.length > 0, "no grouping pages to inspect");
  for (const { data, layer } of hubs) {
    if (layer.level !== "HUB") continue;
    const cc = layer.country.toLowerCase();
    const route = `/${cc}/${regionSlug(layer.country)}/${layer.hub}/`;
    const html = htmlAt(route);
    const members = leafLayers(layer, catalogue).flatMap((leaf) => (leaf.level === "REGION" ? [leaf.region] : []));
    const expected = members.map((member) => `${layer.country}/${member}`).toSorted();
    for (const member of members) {
      assert.ok(html.includes(`href="/${cc}/${regionSlug(layer.country)}/${member}/"`), `${route}: missing child ${member}`);
    }
    const form = /<form\b[^>]*role="search"[^>]*>([\s\S]*?)<\/form>/u.exec(html)?.[1];
    assert.ok(form, `${route}: missing scoped search form`);
    const pins = [...form.matchAll(/name="territory" value="([^"]+)"/gu)].map((m) => m[1]!).toSorted();
    assert.deepEqual(pins, expected, `${route}: a grouping search must not leave its member regions`);
    for (const link of links(html).filter((url) => url.startsWith(searchPath("/", layer.country)) && url.includes("?"))) {
      assert.deepEqual(
        new URL(link, "https://farmsuccession.eu").searchParams.getAll("territory").toSorted(),
        expected,
        `${route}: ${link} loses grouping scope`,
      );
    }
    const country = htmlAt(cc);
    const groupStart = country.indexOf(`href="${route}"`);
    assert.ok(groupStart >= 0, `${route}: country page is missing the grouping link`);
    const firstMember = Math.min(...members.map((member) => country.indexOf(`href="/${cc}/${regionSlug(layer.country)}/${member}/"`)));
    assert.ok(firstMember > groupStart, `${route}: member links must follow the grouping title`);
    for (const { id } of data.resources) {
      const position = country.indexOf(`href="${resourceUrl(id, layer.country)}"`);
      assert.ok(position > groupStart && position < firstMember, `${route}: shared record ${id} must appear above the members`);
    }
    const scopes = [...ancestorLayers(layer, catalogue), layer, ...leafLayers(layer, catalogue)].flatMap(
      (l) => byLayer.get(layerKey(l)) ?? [],
    );
    const total = scopes.reduce((n, { data }) => n + data.resources.length, 0);
    const statsLabel = words(data.metadata.language).statsLabel;
    const ownTotal = byLayer.get(layerKey(layer))?.data.resources.length ?? 0;
    if (ownTotal === 0) {
      // A grouping with no records of its own (Romania's development regions) leads with what applies there from
      // the country and the EU, its counties' records stay on their own pages, and no headline figures show.
      assert.ok(
        !html.includes(`aria-label="${statsLabel}"`),
        `${route}: a grouping with no records of its own must not show headline figures`,
      );
      continue;
    }
    const stats = html.slice(html.indexOf(`aria-label="${statsLabel}"`));
    const displayed = /<span\b[^>]*tabular-nums[^>]*>(\d+)<\/span>/u.exec(stats)?.[1];
    assert.equal(Number(displayed), total, `${route}: headline total must match its complete search scope`);
  }
});

test("the kind filter cannot push a page wider than a 320px screen", () => {
  // German kind names made this select wider than the phone, and with it the whole page.
  const html = htmlAt("de/regionen/baden-wuerttemberg");
  assert.match(html, /<select[^>]*id="only"[^>]*max-w-full/u);
});

test("country pages expose each regional resource inside its territory rather than a duplicate section", () => {
  for (const iso of new Set(snapshots.flatMap(({ layer }) => (layer.level === "COUNTRY" ? [layer.country] : [])))) {
    if (iso === "EU") continue;
    const cc = iso.toLowerCase();
    const html = htmlAt(cc);
    assert.doesNotMatch(html, /id="all-records"/u, `${cc}: a second regional index duplicates territory navigation`);
    const regional = snapshots.filter(({ layer }) => (layer.level === "REGION" || layer.level === "HUB") && layer.country === iso);
    const local = regional.flatMap(({ data }) => data.resources);
    if (local.length === 0) continue;
    assert.match(html, /class="regional-resources /u, `${cc}: no in-place regional resources`);
    for (const resource of local) {
      const url = resourceUrl(resource.id, iso);
      assert.equal(links(html).filter((value) => value === url).length, 1, `${cc}: ${resource.id} must have exactly one direct index link`);
    }
  }
});

test("territory names lead to the territory and only separate disclosures open more resources", () => {
  for (const { data, layer } of snapshots) {
    if (layer.level !== "REGION") continue;
    const language = data.metadata.language;
    const country = htmlAt(layer.country.toLowerCase());
    const route = `/${layer.country.toLowerCase()}/${regionSlug(layer.country)}/${layer.region}/`;
    const start = country.indexOf(`href="${route}"`);
    // A country searched as one unit is its own only region, and offers no list of areas.
    const siblings = snapshots.filter((other) => other.layer.level === "REGION" && other.layer.country === layer.country);
    const whole = snapshots.find((other) => other.layer.level === "COUNTRY" && other.layer.country === layer.country);
    if (siblings.length === 1 && data.resources.length === 0 && data.officialName === whole?.data.officialName) {
      assert.equal(start, -1, `${route}: a country must not list itself as an area`);
      continue;
    }
    assert.ok(start >= 0, `${route}: every card needs the same primary destination`);
    const anchor = country.slice(start, country.indexOf("</a>", start));
    assert.match(anchor, /class="territory-link(?: grow)?"/u, `${route}: the link must use the shared full-width territory target`);
    assert.ok(anchor.includes(data.officialName), `${route}: the primary link names the territory`);
    assert.doesNotMatch(anchor, /<summary\b/u, `${route}: the resource disclosure must be a separate keyboard target`);
    if (data.resources.length === 0) {
      assert.match(anchor, /territory-coverage/u, `${route}: the inherited coverage label must meet the functional text size`);
      assert.ok(
        anchor.includes(words(language).inheritedResources) ||
          words(language)
            .inheritedFromGroup.split("{where}")
            .every((part) => anchor.includes(part)),
        `${route}: the inherited coverage note must describe its scope`,
      );
    }
  }
});

test("Spain points to its documented grants, puts loans inside the disclosure, and explains inherited island resources", () => {
  const html = htmlAt("es");
  assert.match(html, /<nav[^>]*\bpage-index\b[\s\S]*?href="#territories"/u, "the territories stay one link away, in the strip");
  assert.doesNotMatch(html, /href="#territories" class="btn/u, "no button claims to choose a territory: nothing is chosen or remembered");
  assert.match(html, /<h2[^>]*id="territories"[^>]*>[\s\S]*?Ayudas y recursos por comunidad autónoma<\/h2>/u);
  assert.doesNotMatch(html, /aria-label="El directorio en cifras"/u);
  const aragon = html.slice(html.indexOf('href="/es/regiones/aragon/"'), html.indexOf('href="/es/regiones/cantabria/"'));
  const disclosure = aragon.indexOf("<details");
  assert.ok(disclosure > 0);
  assert.match(aragon.slice(0, disclosure), /Subvención para el establecimiento de jóvenes agricultores/u);
  assert.match(aragon.slice(disclosure), /Préstamos garantizados IFGC para jóvenes agricultores/u);
  assert.match(html, /href="\/es\/regiones\/el-hierro\/"[^>]*>[\s\S]*?Recursos de Canarias y de otros ámbitos<\/span>\s*<\/a>/u);
  assert.match(html, /href="\/es\/regiones\/formentera\/"[^>]*>[\s\S]*?Recursos de Illes Balears y de otros ámbitos<\/span>\s*<\/a>/u);
  // A closed call says so in a word; an open one gives its dates, which the browser turns into the reader's answer.
  const andalucia = html.slice(html.indexOf('href="/es/regiones/andalucia/"'), html.indexOf('href="/es/regiones/aragon/"'));
  assert.match(andalucia, /<span data-when="closed"[^>]*>[\s\S]*?Cerrada/u);
  const rioja = html.slice(html.indexOf('href="/es/regiones/la-rioja/"'), html.indexOf('href="/es/regiones/asturias/"'));
  assert.match(rioja, /data-call-line=[\s\S]*?<time datetime="2027-02-26"/u);
  assert.match(rioja, /<span data-when="open" hidden/u, "the static page never asserts that a call is open");
});

test("country search metadata uses the optional title and description from data", () => {
  for (const { data } of snapshots) {
    if (data.schemaId !== "country-snapshot") continue;
    const html = htmlAt(data.country.toLowerCase());
    const title = data.metaTitle ?? words(data.metadata.language).countryMetaTitle.replace("{where}", data.officialName);
    assert.equal(/<title>([^<]+)<\/title>/u.exec(html)?.[1], title);
    assert.ok(title.includes(data.officialName), `${data.country}: a search title must name the country it is about`);
    assert.equal(
      decodeHTML(
        /<meta name="description" content="([^"]+)">/u.exec(
          readFileSync(path.join(DIST, data.country.toLowerCase(), "index.html"), "utf8"),
        )?.[1] ?? "",
      ),
      data.metaDescription ?? data.summary,
      `${data.country}: metadata must favour the short description when supplied`,
    );
  }
});

test("Austria, whose first-establishment aid is national, points to it before the search", () => {
  const html = htmlAt("at");
  const shortcut = html.indexOf('href="#own"');
  assert.ok(shortcut >= 0 && shortcut < html.indexOf("<form"), "the way to the national aid must come before the search");
  assert.match(html, /<a href="#own"[^>]*>\s*Niederlassungsförderung ansehen\s*<\/a>/u);
});

test("country context gives each observation its year and source after the resources", () => {
  for (const { data, layer } of snapshots) {
    if (layer.level === "EU") continue;
    const slug = layer.level === "COUNTRY" ? "" : layer.level === "HUB" ? layer.hub : layer.region;
    const route = slug ? `${layer.country.toLowerCase()}/${regionSlug(layer.country)}/${slug}` : layer.country.toLowerCase();
    const html = htmlAt(route);
    const block = /<section\b[^>]*aria-labelledby="country-context"[^>]*>([\s\S]*?)<\/section>/u.exec(html)?.[1];
    if (data.schemaId !== "country-snapshot" || !data.countryContext) {
      assert.equal(block, undefined, `${route}: only countries with observations show context`);
      continue;
    }
    const { land, economy, succession, consultedOn } = data.countryContext;
    assert.ok(block, `${route}: missing context`);
    assert.ok(html.indexOf('id="country-context"') > html.indexOf('id="inherited"'), `${route}: context precedes resources`);
    assert.deepEqual(
      [...block.matchAll(/data-year="(\d{4})"/gu)].map((match) => Number(match[1])).toSorted(),
      [land.year, economy.year, succession.year].toSorted(),
      `${route}: every figure states its year`,
    );
    // The API query is kept for audit; the reader's link opens the same table in Eurostat's data browser.
    for (const source of [land.sourceUrl, economy.sectorSourceUrl, economy.gdpSourceUrl, succession.sourceUrl]) {
      assert.ok(block.includes(source), `${route}: missing source ${source}`);
      const table = new URL(source).pathname.split("/").pop();
      assert.match(
        block,
        new RegExp(`href="https://ec\\.europa\\.eu/eurostat/databrowser/view/${table}/`, "u"),
        `${route}: no readable table for ${table}`,
      );
    }
    if (succession.europe) assert.match(block, /(?:UE|EU|EÚ|EL|ES|ΕΕ|ЕС)-27/u, `${route}: the age bars have no EU-27 reference`);
    assert.ok(block.includes(`<time datetime="${consultedOn}"`));
  }
});

test("Europe's page compares all 27 member states, links only the countries with a page, and keeps the EU-27 in the footer", () => {
  const html = htmlAt("eu");
  const block = /<section\b[^>]*aria-labelledby="age-comparison"[^>]*>([\s\S]*?)<\/section>/u.exec(html)?.[1];
  assert.ok(block, "/eu/: no age comparison");
  assert.equal([...block.matchAll(/<th scope="col"/gu)].length, 5, "/eu/: country, two age shares, farms and land");
  const body = /<tbody>([\s\S]*?)<\/tbody>/u.exec(block)?.[1] ?? "";
  // The founder asked for every member state, so a reader can place a country the site does not document yet
  // among the others; only a country with its own page is a link, so no row promises a page that is not there.
  assert.equal([...body.matchAll(/<tr\b/gu)].length, 27, "/eu/: one sortable row per EU member state");
  const countries = snapshots.flatMap(({ layer }) => (layer.level === "COUNTRY" ? [layer.country.toLowerCase()] : []));
  const linked = [...body.matchAll(/<th scope="row"[^>]*>\s*<a [^>]*href="\/([a-z]{2})\/"/gu)].map((m) => m[1]);
  assert.deepEqual(linked.toSorted(), countries.toSorted(), "/eu/: link exactly the countries that have a page");
  assert.match(block, /<tfoot>[\s\S]*(UE-27|EU-27)/u, "/eu/: the EU-27 reference must not be sorted with the countries");
});

test("a country page shows every grant to set up in a territory before its disclosure, with its whole name", () => {
  // Readers come to a country page for the grants to set up, and two grants of one territory usually differ
  // only at the end of their names (young farmers or young livestock farmers, a regional or a provincial
  // call). So none of them goes behind "other resources" and none of their names is cut short.
  let checked = 0;
  for (const { data, layer } of snapshots) {
    if (layer.level !== "REGION") continue;
    const aid = data.resources.filter(isFirstEstablishmentAid);
    if (aid.length === 0) continue;
    const cc = layer.country.toLowerCase();
    const html = htmlAt(cc);
    const start = html.indexOf(`href="/${cc}/${regionSlug(layer.country)}/${layer.region}/"`);
    assert.ok(start >= 0, `${cc}/${layer.region}: no territory card on the country page`);
    const next = html.indexOf('class="territory card', start);
    const card = html.slice(start, next >= 0 ? next : html.length);
    const disclosure = card.indexOf("<details");
    const shown = disclosure >= 0 ? card.slice(0, disclosure) : card;
    for (const resource of aid) {
      const url = resourceUrl(resource.id, layer.country);
      const link = shown.indexOf(`href="${url}"`);
      assert.ok(link >= 0, `${cc}/${layer.region}: ${resource.id} is not shown before the disclosure`);
      assert.ok(
        shown.slice(link, shown.indexOf("</a>", link)).includes(resource.name),
        `${cc}/${layer.region}: show the complete grant name so similarly named grants can be distinguished`,
      );
    }
    assert.doesNotMatch(shown, /line-clamp/u, `${cc}/${layer.region}: a grant's name is cut short`);
    checked += aid.length;
  }
  assert.ok(checked > 0, "no territory grant checked");
});

test("documented access stays with the offer and official PDF links disclose their format", () => {
  for (const { data } of snapshots) {
    for (const resource of data.resources) {
      const url = resourceUrl(resource.id, "country" in data ? data.country : undefined);
      const html = htmlAt(url);
      const start = html.indexOf('data-pagefind-meta="summary"');
      const end = html.indexOf("</header>", start);
      const overview = html.slice(start, end);
      if (resource.howToAccess) {
        assert.match(overview, /id="access"/u, `${url}: readers need the documented next step beside the offer`);
        assert.ok(
          overview.replace(/<[^>]*>/gu, "").includes(resource.howToAccess),
          `${url}: the header must present the documented access instructions`,
        );
      }
      const official = overview.indexOf(`href="${resource.accessUrl}"`);
      assert.ok(official >= 0, `${url}: the header must lead to its cited official address`);
      const label = overview.slice(official, overview.indexOf("</a>", official));
      assert.equal(
        label.includes(" (PDF)"),
        resource.accessFormat === "PDF" || new URL(resource.accessUrl).pathname.toLowerCase().endsWith(".pdf"),
        `${url}: label a PDF destination from its URL or its declared format, without guessing the format of other documents`,
      );
    }
  }
});

test("the shared header follows its visible order at both breakpoints", () => {
  for (const route of ["/", "at", "es/regiones/el-hierro", "es/buscar"]) {
    const header = /<header\b[\s\S]*?<\/header>/u.exec(htmlAt(route))?.[0] ?? "";
    const picker = header.indexOf('class="territory-picker relative"');
    const searches = [...header.matchAll(/<a href="([^"]+)" class="btn btn-quiet ([^"]+)"/gu)];
    assert.equal(searches.length, 2, `${route}: each layout needs a search link at its own visible position`);
    const [mobile, desktop] = searches;
    assert.ok(
      mobile && desktop && mobile.index < picker && picker < desktop.index,
      `${route}: Tab must follow the top-row search on mobile and the picker first on desktop`,
    );
    assert.match(mobile[2] ?? "", /\bsm:hidden\b/u, `${route}: the mobile link must leave desktop keyboard order`);
    assert.match(desktop[2] ?? "", /^hidden\b.*\bsm:inline-flex\b/u, `${route}: the desktop link must leave mobile keyboard order`);
    assert.equal(mobile[1], desktop[1], `${route}: both header layouts must search the same territory`);
  }
});

test("each on-page index link keeps a full tap target even if its label is short", () => {
  // Only records carry the strip now; an Austrian record exercises its short links.
  const austria = snapshots.find(({ data }) => "country" in data && data.country === "AT" && !("region" in data))!;
  const html = htmlAt(resourceUrl(austria.data.resources[0]!.id, "AT"));
  const index = /<nav\b[^>]*class="page-index border-y border-line bg-page"[^>]*>([\s\S]*?)<\/nav>/u.exec(html)?.[1] ?? "";
  const links = [...index.matchAll(/<a href="(#[^"]+)" class="([^"]+)"/gu)];
  assert.ok(links.length > 0, "an Austrian record must exercise the index links");
  for (const [, href, classes] of links) {
    assert.ok(
      classes?.includes("min-h-(--spacing-target)") && classes.includes("min-w-(--spacing-target)"),
      `${href}: text width alone can leave a section jump under the 44px tap target`,
    );
  }
});

test("the access instructions link only the literal emails they already contain", () => {
  let checked = 0;
  for (const { data } of snapshots) {
    for (const resource of data.resources) {
      if (!resource.howToAccess) continue;
      const url = resourceUrl(resource.id, "country" in data ? data.country : undefined);
      const html = htmlAt(url);
      const access = /<section\b[^>]*aria-labelledby="access"[^>]*>[\s\S]*?<\/section>/u.exec(html)?.[0] ?? "";
      const expected = resource.howToAccess.match(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/giu) ?? [];
      const links = [...access.matchAll(/<a href="mailto:([^"]+)"[^>]*>([^<]+)<\/a>/gu)];
      assert.deepEqual(
        links.map(([, href, label]) => [href, label?.trim()]),
        expected.map((email) => [email, email]),
        `${url}: only addresses present verbatim in the access instructions may become links`,
      );
      checked += expected.length;
    }
  }
  assert.ok(checked > 0, "the built records must exercise links inside access instructions");
});

test("the active-status note remains only where an active resource one applies to has no documented call", () => {
  for (const { data } of snapshots) {
    const note = words(data.metadata.language).statusExplained;
    for (const resource of data.resources) {
      const url = resourceUrl(resource.id, "country" in data ? data.country : undefined);
      const html = htmlAt(url);
      assert.equal(
        html.includes(note),
        resource.status === "ACTIVE" && !resource.calls?.length && isAppliedFor(resource),
        `${url}: keep the qualification when the active badge of something one applies to stands alone; dated calls speak for themselves, and tax or legal information has no call`,
      );
    }
  }
});

test("territory cards expose a separate, counted native show and hide action in each country", () => {
  for (const { data, layer } of snapshots) {
    if (layer.level !== "COUNTRY") continue;
    const html = htmlAt(layer.country.toLowerCase());
    const text = words(data.metadata.language);
    const headings = [...html.matchAll(/<details class="regional-resources[^>]*>\s*(<summary[^>]*>)([\s\S]*?)<\/summary>/gu)];
    const places = snapshots.filter(
      (entry) =>
        (entry.layer.level === "REGION" || entry.layer.level === "HUB") &&
        entry.layer.country === layer.country &&
        entry.data.resources.some((resource) => !isFirstEstablishmentAid(resource)),
    );
    assert.equal(headings.length, places.length, layer.country);
    for (const [, summary, body] of headings) {
      assert.match(summary!, /min-h-\(--spacing-target\).*min-w-\(--spacing-target\).*text-control/u);
      assert.doesNotMatch(summary!, /aria-expanded/u, "the browser must expose the native details state");
      const name = decodeHTML(/class="sr-only"[^>]*> · ([^<]+)</u.exec(body!)?.[1] ?? "");
      const place = places.find(({ data }) => data.officialName === name);
      assert.ok(place, name);
      const count = counted(
        place.data.resources.filter((resource) => !isFirstEstablishmentAid(resource)).length,
        text.record,
        data.metadata.language,
      );
      assert.ok(decodeHTML(body!).includes(text.showTerritoryRecords.replace("{count}", count)));
      assert.ok(decodeHTML(body!).includes(text.hideTerritoryRecords.replace("{count}", count)));
    }
  }
});

test("header actions sit in one wrapping row with a gap, so buttons never touch", () => {
  let rows = 0;
  for (const { layer } of snapshots) {
    if (layer.level !== "COUNTRY") continue;
    const html = htmlAt(layer.country.toLowerCase());
    const row = /<div class="header-actions[^"]*\bgap-3\b[^"]*"[^>]*>([\s\S]*?)<\/div>/u.exec(html)?.[1];
    const buttons = (html.match(/<a href="#(?:territories|own)" class="btn /gu) ?? []).length;
    if (buttons === 0) continue;
    assert.ok(row, `${layer.country}: header buttons must sit inside the shared actions row`);
    assert.equal((row.match(/class="btn /gu) ?? []).length, buttons, `${layer.country}: every header button belongs to that row`);
    rows += 1;
  }
  assert.ok(rows > 0, "no country shows a header action: this check would pass without checking anything");
});

const sectionOrder = (html: string): string[] =>
  [...html.matchAll(/<(?:section|div)\b[^>]*aria-labelledby="(territories|needs|handover|own|inherited|countries)"/gu)].map(
    (match) => match[1]!,
  );

test("every kind of page shows its sections in one order, the same in every country", () => {
  const expected: Record<string, string[]> = {
    COUNTRY: ["needs", "territories", "own", "inherited"],
    REGION: ["needs", "territories", "own", "inherited"],
    HUB: ["needs", "territories", "own", "inherited"],
    EU: ["own", "countries"],
  };
  let checked = 0;
  for (const { layer } of snapshots) {
    const route =
      layer.level === "EU"
        ? "eu"
        : layer.level === "COUNTRY"
          ? layer.country.toLowerCase()
          : `/${layer.country.toLowerCase()}/${regionSlug(layer.country)}/${layer.level === "REGION" ? layer.region : layer.hub}/`;
    const seen = sectionOrder(htmlAt(route));
    // Where a country has pages on handing over, what somebody taking over came for is not put under its regions.
    const levelOrder = seen.includes("handover")
      ? ["needs", "territories", "handover", "own", "inherited"]
      : (layer.level === "REGION" || layer.level === "HUB") && !seen.includes("own")
        ? ["territories", "inherited", "needs"]
        : expected[layer.level]!;
    const order = levelOrder.filter((id) => seen.includes(id));
    assert.deepEqual(seen, order, `${route}: sections out of the shared order (the order is the key)`);
    checked++;
  }
  assert.ok(checked > 100, "the order is checked on every published page, not on a sample");
});

test("a country header offers the same quiet actions in the same order, and the search is its one primary", () => {
  for (const { layer } of snapshots) {
    if (layer.level !== "COUNTRY") continue;
    const html = htmlAt(layer.country.toLowerCase());
    const header = html.slice(0, html.indexOf('id="here"'));
    assert.doesNotMatch(
      header,
      /<a href="#(?:territories|own)" class="btn btn-primary/u,
      `${layer.country}: the header's links are secondary; the search is primary`,
    );
    const order = [...header.matchAll(/<a href="#(territories|own)" class="btn btn-quiet/gu)].map((match) => match[1]);
    assert.deepEqual(
      order,
      order.toSorted((a, b) => (a === "territories" ? -1 : b === "territories" ? 1 : 0)),
      `${layer.country}: choosing a territory comes first`,
    );
  }
});

test("a sentence that counts records never repeats the noun the count brings", () => {
  for (const language of ["en", "es", "de", "fr", "it", "pt", "nl", "ro", "el", "pl", "hu", "hr"]) {
    const text = words(language);
    for (const template of [...text.alsoApplies, ...text.euAppliesIn]) {
      for (const noun of text.record) {
        const said = template.replace("{count}", `2 ${noun}`);
        assert.doesNotMatch(said, new RegExp(`${noun} ${noun}\\b`, "u"), `${language}: «${said}» («24 vermeldingen vermeldingen»)`);
      }
    }
  }
});

test("a record reads title, availability, what it offers, how to access, then the official button", () => {
  let withSteps = 0;
  for (const { data } of snapshots) {
    const note = words(data.metadata.language).statusExplained;
    for (const resource of data.resources) {
      const url = resourceUrl(resource.id, "country" in data ? data.country : undefined);
      const html = htmlAt(url);
      const title = html.indexOf("<h1");
      const offers = html.indexOf('data-pagefind-meta="summary"');
      const button = html.indexOf(`href="${resource.accessUrl}" rel="noopener" class="btn btn-primary`);
      assert.ok(title >= 0 && offers > title && button > offers, `${url}: title, then what it offers, then the official button`);
      const steps = html.indexOf('id="access"');
      if (steps >= 0) {
        assert.ok(steps > offers && steps < button, `${url}: the steps come before the way out to the official site`);
        withSteps++;
      }
      const explained = html.indexOf(note);
      if (explained >= 0) assert.ok(explained > title, `${url}: the note on «active» sits under the title, not between the tags and it`);
    }
  }
  assert.ok(withSteps > 500, `only ${withSteps} records with access steps were checked`);
});

test("several calls share one availability heading and each card leads with its call's name", () => {
  let checked = 0;
  for (const { data } of snapshots) {
    for (const resource of data.resources) {
      if ((resource.calls?.length ?? 0) < 2) continue;
      const html = htmlAt(resourceUrl(resource.id, "country" in data ? data.country : undefined));
      const headings = (html.match(/<h2 id="apply-title[^"]*"/gu) ?? []).length;
      if (!html.includes('id="apply-call-2"')) continue;
      assert.equal(headings, 1, `${resource.id}: one heading for all its calls, not one per card (the Italian land bank asked twice)`);
      checked++;
    }
  }
  assert.ok(checked > 0, "at least one record shows several calls");
});

test("country, territory and EU pages fold every list of resources from its heading and carry no index strip", () => {
  let checked = 0;
  for (const { layer } of snapshots) {
    const route =
      layer.level === "EU"
        ? "eu"
        : layer.level === "COUNTRY"
          ? layer.country.toLowerCase()
          : `/${layer.country.toLowerCase()}/${regionSlug(layer.country)}/${layer.level === "REGION" ? layer.region : layer.hub}/`;
    const html = htmlAt(route);
    assert.doesNotMatch(
      html,
      /<nav\b[^>]*class="page-index border-y border-line bg-page"[^>]*>\s*<div[^>]*>\s*<span/u,
      `${route}: the strip shows links only, without a visible «On this page» label`,
    );
    for (const id of ["own", "inherited"]) {
      const at = html.indexOf(`aria-labelledby="${id}"`);
      if (at < 0) continue;
      const section = html.slice(at, html.indexOf("</section>", at));
      assert.match(
        section,
        /<details\b[^>]*class="record-fold[^"]*"[^>]*\bopen/u,
        `${route}: #${id} folds from its heading like every other list`,
      );
      assert.match(section, /<summary\b[\s\S]*?<h[23]\b/u, `${route}: #${id}'s heading is the fold's own control`);
    }
    checked++;
  }
  assert.ok(checked > 100, "every published page is checked");
});

test("a country's EU list says what and how many once, not again in a second heading", () => {
  for (const { layer } of snapshots) {
    if (layer.level !== "COUNTRY") continue;
    const html = htmlAt(layer.country.toLowerCase());
    const at = html.indexOf('aria-labelledby="inherited"');
    if (at < 0) continue;
    const section = html.slice(at, html.indexOf("</section>", at));
    assert.equal(
      (section.match(/<h2\b/gu) ?? []).length + (section.match(/<h3\b[^>]*data-layer/gu) ?? []).length,
      1,
      `${layer.country}: one heading over the EU list («Unión Europea · 8 recursos» repeated it)`,
    );
  }
});

test("the sections of a page alternate background in one regular rhythm", () => {
  const css = readFileSync(path.join(DIST, "..", "src", "styles", "global.css"), "utf8");
  assert.match(
    css,
    /main > section\.band:nth-last-of-type\(even\)\s*\{[^}]*background: var\(--color-card\)/u,
    "counted from the last section, every other one is white, so a page ends on the tint above the white footer",
  );
  for (const route of ["es", "gr", "at", "eu"]) {
    const html = htmlAt(route);
    for (const [, classes] of html.matchAll(
      /<section\b[^>]*class="([^"]*)"[^>]*aria-labelledby="(?:territories|needs|own|inherited|countries|country-context|age-comparison|news|coverage)"/gu,
    )) {
      assert.match(classes!, /\bband\b/u, `${route}: every section takes part in the alternation`);
      assert.doesNotMatch(classes!, /\bbg-/u, `${route}: a section's own background would break the alternation`);
    }
  }
});

test("a record alternates like every other page: white body, tinted sources above the white footer", () => {
  const html = htmlAt(resourceUrl("at-niederlassung-junglandwirte", "AT"));
  assert.match(html, /<div class="band-card wrap grid/u, "the body with «who can use it» sits on white");
  assert.match(html, /<section class="border-t border-line"[^>]*aria-labelledby="evidence"/u, "the sources sit on the page tint");
});

test("a grouping names its own members: Canarias lists islands, not autonomous communities", () => {
  const html = htmlAt("es/regiones/canarias");
  assert.match(html, /id="territories"[^>]*>[\s\S]{0,400}Ayudas y recursos por isla/u, "Canarias's selector says islands");
  assert.doesNotMatch(html, /Ayudas y recursos por comunidad autónoma/u, "a grouping never borrows the country's level name");
  assert.match(htmlAt("es"), /Ayudas y recursos por comunidad autónoma/u, "Spain itself still lists autonomous communities");
});

test("every band folds from its heading: other scopes as a whole, and the sources", () => {
  for (const route of ["es/regiones/canarias", "es", "eu"]) {
    const html = htmlAt(route);
    assert.match(
      html,
      /<details class="record-fold"[^>]*open[^>]*>\s*<summary[^>]*>\s*<h2[^>]*id="coverage"/u,
      `${route}: sources and dates fold`,
    );
  }
  assert.match(
    htmlAt("es/regiones/canarias"),
    /<details class="record-fold"[^>]*open[^>]*>\s*<summary[^>]*>\s*<h2 id="inherited"/u,
    "several wider layers fold as one band, each still folding inside it",
  );
  assert.match(
    htmlAt(resourceUrl("at-niederlassung-junglandwirte", "AT")),
    /<details class="record-fold"[^>]*open[^>]*>\s*<summary[^>]*>\s*<h2[^>]*id="evidence"/u,
    "a record's sources fold too",
  );
});

test("a page with folds ships the script that opens the one a link leads to", () => {
  for (const route of ["es/regiones/canarias", "es", "eu", resourceUrl("at-niederlassung-junglandwirte", "AT")]) {
    assert.match(htmlAt(route), /<script[^>]*src="\/fold\.js"/u, `${route}: a jump to a folded section opens it`);
  }
});

test("the strip and the first band never share a background, and the home page ends on the tint", () => {
  const css = readFileSync(path.join(DIST, "..", "src", "styles", "global.css"), "utf8");
  assert.match(css, /main > nav\.page-index:has\(\+ section\.band:nth-last-of-type\(odd\)\)\s*\{[^}]*background: var\(--color-card\)/u);
  const home = htmlAt("");
  // The home page keeps its own bands, white hero then tinted countries, and its last band takes the same soft
  // green so it ends on the tint above the white footer.
  assert.match(home, /<section class="border-b border-line"[^>]*aria-labelledby="countries"/u);
  assert.doesNotMatch(
    home,
    /<section class="[^"]*bg-card[^"]*"[^>]*aria-labelledby="needs"/u,
    "and so ends on the tint above the white footer",
  );
});

test("a national search knows its groupings, so one started from Canarias names it", () => {
  const raw = readFileSync(path.join(DIST, "es", "buscar", "index.html"), "utf8");
  const strings = JSON.parse(decodeHTML(/data-strings="([^"]*)"/u.exec(raw)![1]!)) as { hubs: { name: string; regions: string[] }[] };
  const canarias = strings.hubs.find(({ name }) => name === "Canarias");
  assert.ok(canarias, "Spain's search carries Canarias as a grouping");
  assert.equal(canarias.regions.length, 7, "with its seven islands");
});
