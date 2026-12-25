/**
 * The figures cite Eurostat queries that name their year, so a newer year goes unnoticed until somebody asks for
 * it. This asks each cited query for its latest period instead.
 */
const API = "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/";

export type Query = { dataset: string; latestUrl: string; year: number };

/** One query for each cited one, without its year and country, with the newest year any file cites for it. */
export function citedQueries(texts: string[]): Query[] {
  const queries = new Map<string, Query>();
  for (const [address] of texts
    .join("\n")
    .matchAll(/https:\/\/ec\.europa\.eu\/eurostat\/api\/dissemination\/statistics\/1\.0\/data\/[^"\s]+/gu)) {
    const url = new URL(address);
    const year = Number(url.searchParams.get("time"));
    if (!year) continue;
    url.searchParams.delete("time");
    url.searchParams.delete("geo");
    url.searchParams.set("lastTimePeriod", "1");
    const latestUrl = url.href;
    const dataset = url.href.slice(API.length).split("?")[0] ?? "";
    queries.set(latestUrl, { dataset, latestUrl, year: Math.max(year, queries.get(latestUrl)?.year ?? 0) });
  }
  return [...queries.values()].toSorted((a, b) => a.latestUrl.localeCompare(b.latestUrl));
}

/** The latest year in an answer of the API, or nothing if it is not one. */
export function latestYear(answer: unknown): number | undefined {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- every step is optional; anything else gives nothing
  const index = (answer as { dimension?: { time?: { category?: { index?: Record<string, number> } } } } | null)?.dimension?.time?.category
    ?.index;
  const years = Object.keys(index ?? {})
    .map(Number)
    .filter(Number.isInteger);
  return years.length > 0 ? Math.max(...years) : undefined;
}
