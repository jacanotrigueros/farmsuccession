/**
 * What each source's own terms permit, and which hosts no record may cite.
 *
 * The site promises that an organisation may ask not to appear, and until now
 * nothing stood behind that promise: a source that looked restrictive was deleted, and the lead,
 * its reason and the record of having searched there went with it. The next pass would have found
 * it again and decided the same thing from nothing.
 *
 * So a reading is written down once, per use, because a notice answers one use at a time: a site may permit
 * the quoting and reserve the linking, and a record needs both. A host nobody has read is not in this file,
 * and silence here is not permission.
 *
 * Both answers are worth the same. A permission read today
 * is what stops somebody reading the same notice next year; a refusal is what stops a record
 * citing that host again. Only the refusal stops a build — `test/source-terms.test.ts` is where
 * the promise is actually kept, because a label in a file guarantees nothing on its own.
 */
import { readFileSync } from "node:fs";
import path from "node:path";

import { ROOT } from "./paths.ts";
import { compileSchema } from "./schema.ts";
import type { Reading, SourceTerms } from "./types/source-terms.ts";

export const SOURCE_TERMS_PATH = path.join(ROOT, "config/source-terms.json");

/** The committed register, validated against its schema before anything reads a single entry. */
export function loadSourceTerms(registerPath = SOURCE_TERMS_PATH): SourceTerms {
  const schema = compileSchema<SourceTerms>("schema/source-terms.schema.json");
  const data: unknown = JSON.parse(readFileSync(registerPath, "utf8"));
  if (!schema.accepts(data)) {
    throw new Error(`${path.relative(ROOT, registerPath)} is not a source-terms register: ${schema.errors(data).join("; ")}`);
  }
  const seen = new Set<string>();
  for (const { host, path: page } of data.sources) {
    const key = `${host}${page ?? ""}`;
    if (seen.has(key)) throw new Error(`${key} is read twice in config/source-terms.json; one host or page, one reading`);
    seen.add(key);
  }
  return data;
}

/**
 * Everywhere a published page puts an address in front of a reader.
 *
 * The first version of this walked resources only. A news item cites its own sources and is published
 * on the same pages, so thirty-three addresses answered to nothing while the commit that opened the
 * hole said they were being walked. One function now, so a caller cannot walk half of them.
 */
/** The shape this reads, named rather than asserted: every place an edition file puts an address. */
type Addressed = {
  resources?: readonly {
    accessUrl?: string;
    sources?: readonly { url?: string }[];
    calls?: readonly { sourceUrl?: string }[];
    officialActions?: readonly { url?: string }[];
  }[];
  news?: readonly { sources?: readonly { url?: string }[] }[];
};

export function addressesIn(snapshot: Addressed): string[] {
  const urls: string[] = [];
  const add = (value: string | undefined): void => {
    if (value !== undefined && value !== "") urls.push(value);
  };
  for (const resource of snapshot.resources ?? []) {
    add(resource.accessUrl);
    for (const source of resource.sources ?? []) add(source.url);
    for (const call of resource.calls ?? []) add(call.sourceUrl);
  }
  for (const item of snapshot.news ?? []) {
    for (const source of item.sources ?? []) add(source.url);
  }
  return urls;
}

/** Action destinations are linked, not quoted: their evidence is a separate cited source. */
export function actionAddressesIn(snapshot: Addressed): string[] {
  return (snapshot.resources ?? []).flatMap((resource) =>
    (resource.officialActions ?? []).flatMap((action) => (action.url ? [action.url] : [])),
  );
}

/** A link-only destination still needs a reading and must not be reserved or refused. */
export function refusesActionLink(register: SourceTerms, url: string): Reading | null {
  const reading = readingFor(register, url);
  if (reading === null) return null;
  if (reading.ground === "UNRESERVED") return null;
  return reading.uses.link === "PERMITTED" ? null : reading;
}

/** A host without its www, which is how a register entry is written and how an address is compared. */
export function hostOf(url: string): string | null {
  try {
    return new URL(url).host.replace(/^www\./u, "").toLowerCase();
  } catch {
    return null;
  }
}

/**
 * The hosts no record may cite, as a set that answers for a subdomain too.
 *
 * A reading of `example.org` is a reading of what that organisation published about its own site,
 * so `terms.example.org` is covered by it. The reverse is not true: a permission read on one
 * subdomain says nothing about the parent, which is why only the suffix direction is walked.
 *
 * An entry with a `path` answers for that one page only and wins over its host's entry.
 */
/** The most specific host and optional exact-path reading governs each address. */
export function readingFor(register: SourceTerms, url: string): Reading | null {
  const host = hostOf(url);
  if (host === null) return null;
  const { pathname } = new URL(url);
  return (
    register.sources
      .filter((entry) => host === entry.host || host.endsWith(`.${entry.host}`))
      .filter((entry) => entry.path === undefined || entry.path === pathname)
      .toSorted((a, b) => b.host.length - a.host.length || Number(b.path !== undefined) - Number(a.path !== undefined))[0] ?? null
  );
}

export function refuses(register: SourceTerms, url: string): Reading | null {
  const reading = readingFor(register, url);
  if (reading === null) return null;
  // A notice that reserves nothing lets a record quote briefly and link (decision 052); the shape keeps
  // both uses UNKNOWN there, so nothing below has to be read for it.
  if (reading.ground === "UNRESERVED") return null;
  // A record quotes the page and sends the reader to it; either one refused is a record that cannot
  // stand. Extracting a listing is read here and never blocks a record, because a record never does it.
  return reading.uses.quote === "PERMITTED" && reading.uses.link === "PERMITTED" ? null : reading;
}
