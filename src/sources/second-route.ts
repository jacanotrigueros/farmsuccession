/**
 * A second way of reading a page the plain request could not check, for the scheduled watch.
 *
 * Two rules, and both are tests. A second route only ever clears quotes: it can turn a reading into a
 * PASS or shorten the list of what is left to look at, and it can never make a FAIL of a page. And it
 * is never used against a host that refused: a 403, a 429, a challenge or a 202 holding page is a host
 * declining automation, which is answered by a person reading the page and not by trying harder.
 */
import { evaluate, type CheckReport, type PlannedCheck } from "./check.ts";
import { looksLikeBotChallenge, normalizeHtml, type NormalizedDocument } from "./document.ts";
import type { FetchedPage } from "./fetch.ts";

/** Asks for a page in one language. */
export type CopyFetcher = (url: string, language: string) => Promise<FetchedPage>;

/** Renders a page as a browser would and returns its HTML, or null when it could not. */
export type Renderer = (url: string) => Promise<string | null>;

const LANGUAGES: Record<string, string> = {
  BG: "bul",
  CS: "ces",
  DA: "dan",
  DE: "deu",
  EL: "ell",
  EN: "eng",
  ES: "spa",
  ET: "est",
  FI: "fin",
  FR: "fra",
  GA: "gle",
  HR: "hrv",
  HU: "hun",
  IT: "ita",
  LT: "lit",
  LV: "lav",
  MT: "mlt",
  NL: "nld",
  PL: "pol",
  PT: "por",
  RO: "ron",
  SK: "slk",
  SL: "slv",
  SV: "swe",
};

/**
 * The Publications Office serves the text of an act to programs, which EUR-Lex's own pages do not.
 * Returns where to ask and in which language, or null for an address that is not an act by CELEX number.
 */
export function officialCopyOf(url: string): { url: string; language: string } | null {
  const parsed = new URL(url);
  if (parsed.hostname !== "eur-lex.europa.eu") return null;
  const celex = /^CELEX:([\w()-]+)$/u.exec(parsed.searchParams.get("uri") ?? "")?.[1];
  const language = LANGUAGES[/\/legal-content\/([A-Z]{2})\//u.exec(parsed.pathname)?.[1] ?? ""];
  if (celex === undefined || language === undefined) return null;
  return { url: `https://publications.europa.eu/resource/celex/${celex}`, language };
}

/** Whether rendering is allowed: the host answered 200, or nobody answered, or the host broke. */
export function mayRender(report: CheckReport): boolean {
  if (report.status === "PASS") return false;
  if (report.notes.some((note) => note.startsWith("host answered with a bot challenge"))) return false;
  if (/\.pdf$/iu.test(new URL(report.url).pathname)) return false;
  return report.httpStatus === null || report.httpStatus === 200 || report.httpStatus >= 500;
}

/** The report once another reading of the same page has been laid over it. */
function clearedBy(check: PlannedCheck, report: CheckReport, document: NormalizedDocument, route: string): CheckReport {
  const second = evaluate(check, {
    httpStatus: 200,
    finalUrl: check.url,
    contentType: "text/html",
    document,
    error: null,
    elapsedMs: 0,
  });
  // An UNCHECKED second reading is a shell or a challenge: it has read nothing.
  if (second.status === "UNCHECKED" || check.quotes.length === 0 || second.quotes.length !== check.quotes.length) return report;
  const earlier = new Map(report.quotes.map((match) => [match.quote, match]));
  const quotes = second.quotes.map((match) => {
    const first = earlier.get(match.quote);
    return first !== undefined && first.foundIn !== null ? first : match;
  });
  const missing = quotes.filter((match) => match.foundIn === null).length;
  if (missing === 0) return { ...report, status: "PASS", quotes, notes: [`every quote was found through ${route}`] };
  if (missing === quotes.length) return report;
  return { ...report, quotes, notes: [...report.notes, `${quotes.length - missing} of ${quotes.length} quote(s) found through ${route}`] };
}

/** The text with every space taken out and typographic quotes made plain: a split word or a curly apostrophe is not an edit. */
const squash = (text: string): string =>
  text
    .replaceAll(/[\u2018\u2019\u02BC]/gu, "'")
    .replaceAll(/[\u201C\u201D]/gu, '"')
    .replaceAll(/\s+/gu, "")
    .toLowerCase();

/** A word a PDF breaks at the end of a line comes out as "finan- cements". */
const rejoin = (text: string): string => text.replaceAll(/(?<=\p{L})-\s+(?=\p{Ll})/gu, "");

/**
 * A quote that differs from the page only in its spaces, or in a hyphen that breaks a word across two lines,
 * is still on the page: a reading artefact, not an edit. A changed word, figure or date still counts as missing.
 */
export function clearedIgnoringSpacing(report: CheckReport, document: NormalizedDocument): CheckReport {
  if (report.status === "PASS" || report.quotes.length === 0) return report;
  const pages = [squash(document.text), squash(rejoin(document.text))];
  const found = (quote: string): boolean => pages.some((page) => page.includes(squash(quote)));
  const quotes = report.quotes.map((match) =>
    match.foundIn === null && found(match.quote) ? { ...match, foundIn: "text" as const } : match,
  );
  const missing = quotes.filter((match) => match.foundIn === null).length;
  if (missing === report.quotes.filter((match) => match.foundIn === null).length) return report;
  const note = "found once the spaces are ignored (a PDF or ligature artefact)";
  return missing === 0 ? { ...report, status: "PASS", quotes, notes: [note] } : { ...report, quotes, notes: [...report.notes, note] };
}

/** The published address itself failed (404, 410, a not-found page): no other copy of the text makes the link work. */
const deadLink = (report: CheckReport): boolean => report.status === "FAIL" && report.quotes.length === 0;

export async function secondRoute(check: PlannedCheck, report: CheckReport, fetcher: CopyFetcher, render?: Renderer): Promise<CheckReport> {
  if (report.status === "PASS" || deadLink(report)) return report;
  const copy = officialCopyOf(check.url);
  if (copy !== null) {
    const page = await fetcher(copy.url, copy.language);
    return page.httpStatus === 200 && page.document !== null
      ? clearedBy(check, report, page.document, "the Publications Office copy")
      : report;
  }
  if (render === undefined || !mayRender(report)) return report;
  const html = await render(check.url);
  if (html === null) return report;
  const document = normalizeHtml(html);
  if (looksLikeBotChallenge(check.url, document)) return report;
  return clearedBy(check, report, document, "a rendered page");
}
