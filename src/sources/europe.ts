/**
 * The registers outside Spain that a machine can read (docs/review-month.md names the rest). Only France asks for a key.
 * Like the Spanish radar they only propose. An answer in another shape stops that register's run.
 */
import { type Candidate, plain, relevant, type Scope } from "./bdns.ts";

export type Match = Pick<Scope, "topic" | "signal">;
export type EuropeScope = {
  netherlands: Match;
  germany: Match;
  greece: Match & { subjects: readonly string[] };
  france: Match & { keywords: readonly string[] };
  slovakia: Match;
};
export type Found = { calls: Candidate[]; warnings: string[] };

const RVO = "https://www.rvo.nl";
const FDB = "https://www.foerderdatenbank.de/FDB/DE/Service/RSS/Functions/foerderprogram_rssnewsfeed.xml";
const DIAVGEIA = "https://diavgeia.gov.gr/luminapi/opendata/search.json";

async function get(register: string, url: string, send: typeof fetch): Promise<Response> {
  const response = await send(url, { signal: AbortSignal.timeout(60_000) });
  if (!response.ok) throw new Error(`${register} answered ${response.status}`);
  return response;
}

/** RVO (Netherlands) lists every scheme it runs, 50 a page and in no order of date, so all pages are read. */
export async function netherlands(scope: Match, since: string, known: ReadonlySet<string>, send: typeof fetch = fetch): Promise<Found> {
  const calls: Candidate[] = [];
  for (let page = 0, size = 50; size === 50; page += 1) {
    if (page === 100) throw new Error("RVO: more than 100 pages");
    // oxlint-disable-next-line no-await-in-loop -- one request at a time to one public register
    const response = await get("RVO", `${RVO}/api/v1/opendata/subsidies?page=${page}`, send);
    // oxlint-disable-next-line no-await-in-loop -- as above
    const answer: unknown = await response.json();
    if (!Array.isArray(answer) || (page === 0 && answer.length === 0)) throw new Error("RVO answered in an unexpected shape");
    size = answer.length;
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- each field is checked below
    for (const { id, title, created, intro, url } of answer as Record<string, unknown>[]) {
      if (typeof id !== "string" || typeof title !== "string" || typeof created !== "string" || typeof url !== "string") {
        throw new Error("RVO answered a scheme without its id, title, date or address");
      }
      const number = `nl:${id}`;
      const text = `${title} ${typeof intro === "string" ? intro : ""}`;
      if (created.slice(0, 10) >= since && !known.has(number) && relevant(text, scope)) {
        calls.push({ number, title, registered: created.slice(0, 10), body: "RVO", url: `${RVO}${url}` });
      }
    }
  }
  return { calls, warnings: [] };
}

const unescaped = (text: string): string =>
  text
    .replaceAll(/&#(x?)([0-9a-f]+);/giu, (_, hex: string, code: string) => String.fromCodePoint(Number.parseInt(code, hex ? 16 : 10)))
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&amp;", "&");
const tag = (item: string, name: string): string => unescaped(new RegExp(`<${name}>([^<]*)</${name}>`, "u").exec(item)?.[1] ?? "").trim();

/** The German funding database only feeds its ten latest entries, so a run says when some may have gone by. */
export async function germany(scope: Match, since: string, known: ReadonlySet<string>, send: typeof fetch = fetch): Promise<Found> {
  const response = await get("Förderdatenbank", FDB, send);
  const items = [...(await response.text()).matchAll(/<item>([\s\S]*?)<\/item>/gu)].map((match) => {
    const item = match[1]!;
    const link = tag(item, "link");
    const date = new Date(tag(item, "pubDate"));
    const title = tag(item, "title");
    if (!link.startsWith("https://") || !title || Number.isNaN(date.getTime())) {
      throw new Error("Förderdatenbank answered an entry without its title, address or date");
    }
    return { url: link.split("?")[0]!, title, registered: date.toISOString().slice(0, 10), text: `${title} ${tag(item, "description")}` };
  });
  if (items.length === 0) throw new Error("Förderdatenbank answered in an unexpected shape");
  const calls = items
    .map(({ url, title, registered, text }) => ({ number: `de:${new URL(url).pathname}`, url, title, registered, text }))
    .filter(({ number, registered, text }) => registered >= since && !known.has(number) && relevant(text, scope))
    .map(({ number, url, title, registered }) => ({ number, url, title, registered, body: "Förderdatenbank" }));
  const oldest = items.map((item) => item.registered).toSorted()[0]!;
  const warnings = oldest > since ? [`Förderdatenbank feeds only back to ${oldest}: entries from ${since} may have gone by unread.`] : [];
  return { calls, warnings };
}

/** Diavgeia publishes every administrative act in Greece; only those headed as a call are proposed. */
export async function greece(
  scope: EuropeScope["greece"],
  since: string,
  known: ReadonlySet<string>,
  send: typeof fetch = fetch,
): Promise<Found> {
  const calls = new Map<string, Candidate>();
  for (const subject of scope.subjects) {
    for (let page = 0, total = 1; page * 100 < total; page += 1) {
      const query = new URLSearchParams({ subject, from_date: since, size: "100", page: String(page), sort: "recent" });
      // oxlint-disable-next-line no-await-in-loop -- one request at a time to one public register
      const response = await get("Diavgeia", `${DIAVGEIA}?${query.toString()}`, send);
      // oxlint-disable-next-line no-await-in-loop, typescript/no-unsafe-type-assertion -- the shape is checked below
      const answer = (await response.json()) as { info?: { total?: unknown }; decisions?: unknown };
      if (!Array.isArray(answer.decisions) || typeof answer.info?.total !== "number") {
        throw new Error("Diavgeia answered in an unexpected shape");
      }
      total = answer.info.total;
      if (total > 1000) throw new Error(`Diavgeia: ${total} acts for "${subject}" since ${since}; narrow the query`);
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- each field is checked below
      for (const { ada, subject: title, issueDate } of answer.decisions as Record<string, unknown>[]) {
        if (typeof ada !== "string" || typeof title !== "string" || typeof issueDate !== "number") {
          throw new Error("Diavgeia answered an act without its number, subject or date");
        }
        const number = `gr:${ada}`;
        if (!known.has(number) && relevant(plain(title), scope)) {
          const url = `https://diavgeia.gov.gr/decision/view/${encodeURIComponent(ada)}`;
          calls.set(number, { number, url, title, registered: new Date(issueDate).toISOString().slice(0, 10), body: "Diavgeia" });
        }
      }
    }
  }
  return { calls: [...calls.values()], warnings: [] };
}

const AIDES = "https://aides-territoires.beta.gouv.fr";

/**
 * Aides-Territoires (France). The key only buys a token that lasts a day, so each run asks for its own.
 * The data is under Licence Ouverte 2.0.
 */
export async function france(
  scope: EuropeScope["france"],
  since: string,
  known: ReadonlySet<string>,
  key: string,
  send: typeof fetch = fetch,
): Promise<Found> {
  const login = await send(`${AIDES}/api/connexion/`, {
    method: "POST",
    headers: { "X-AUTH-TOKEN": key, "Content-Type": "application/json" },
    body: "{}",
    signal: AbortSignal.timeout(60_000),
  });
  if (!login.ok) throw new Error(`Aides-Territoires refused the key with ${login.status}`);
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- the token is checked below
  const { token } = (await login.json()) as { token?: unknown };
  if (typeof token !== "string") throw new Error("Aides-Territoires answered no token");
  const calls = new Map<string, Candidate>();
  for (const keyword of scope.keywords) {
    for (let page = 1, read = 0, total = 1; read < total; page += 1) {
      if (page > 20) throw new Error(`Aides-Territoires: more than 20 pages for "${keyword}"; narrow the query`);
      const query = new URLSearchParams({ keyword, published_after: since, page: String(page) });
      // oxlint-disable-next-line no-await-in-loop -- one request at a time to one public register
      const response = await send(`${AIDES}/api/aids/?${query.toString()}`, {
        headers: { Authorization: `Bearer ${token}`, Accept: "application/ld+json" },
        signal: AbortSignal.timeout(60_000),
      });
      if (!response.ok) throw new Error(`Aides-Territoires answered ${response.status}`);
      // oxlint-disable-next-line no-await-in-loop, typescript/no-unsafe-type-assertion -- the shape is checked below
      const answer = (await response.json()) as Record<string, unknown>;
      // The live API answers {count, previous, next, results}, not the Hydra shape its own documentation describes.
      const { results: members, count } = answer;
      if (!Array.isArray(members) || typeof count !== "number" || (members.length === 0 && read < count)) {
        const got = Array.isArray(members) ? `${members.length} aids of ${String(count)}` : "no list of aids";
        throw new Error(`Aides-Territoires answered in an unexpected shape: ${got}, page ${page}, keys ${Object.keys(answer).join(", ")}`);
      }
      total = count;
      read += members.length;
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- each field is checked below
      for (const { slug, name, url, time_create: created } of members as Record<string, unknown>[]) {
        if (typeof slug !== "string" || typeof name !== "string" || typeof url !== "string" || typeof created !== "string") {
          throw new Error("Aides-Territoires answered an aid without its slug, name, address or date");
        }
        const number = `fr:${slug}`;
        if (!known.has(number) && relevant(plain(name), scope)) {
          const address = new URL(url, AIDES).href;
          calls.set(number, { number, url: address, title: name, registered: created.slice(0, 10), body: "Aides-Territoires" });
        }
      }
    }
  }
  return { calls: [...calls.values()], warnings: [] };
}

const ITMS = "https://api.itms21.sk/public/v1";

/** ITMS21+ (Slovakia) answers every call of the EU funds it manages in one page. */
export async function slovakia(scope: Match, since: string, known: ReadonlySet<string>, send: typeof fetch = fetch): Promise<Found> {
  const response = await get("ITMS21+", `${ITMS}/vyzva?limit=1000`, send);
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- the shape is checked below
  const { results, size } = (await response.json()) as { results?: unknown; size?: unknown };
  if (!Array.isArray(results) || results.length === 0 || typeof size !== "number") {
    throw new Error("ITMS21+ answered in an unexpected shape");
  }
  if (size > results.length) throw new Error(`ITMS21+: ${size} calls and ${results.length} read; page the query`);
  const calls: Candidate[] = [];
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- each field is checked below
  for (const { id, nazovSk: title, createdAt, zrusena } of results as Record<string, unknown>[]) {
    if (typeof id !== "number" || typeof title !== "string" || typeof createdAt !== "number") {
      throw new Error("ITMS21+ answered a call without its number, name or date");
    }
    const number = `sk:${id}`;
    const registered = new Date(createdAt).toISOString().slice(0, 10);
    if (zrusena !== true && registered >= since && !known.has(number) && relevant(plain(title), scope)) {
      calls.push({ number, title, registered, body: "ITMS21+", url: `${ITMS}/vyzva/id/${id}` });
    }
  }
  return { calls, warnings: [] };
}
