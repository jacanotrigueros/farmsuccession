import { createHash } from "node:crypto";

/**
 * Figures are history: a research answer may add a newer reading, never overwrite one. These find what
 * an answer would lose against the file it replaces.
 */
type Reading = { value: number; asOf: string; sourceUrl?: string };
type Metric = Reading & { measure: string; label?: string; history?: Reading[] };
type Block = Record<string, unknown> & { consultedOn?: string; history?: Array<Record<string, unknown>> };
type Dated = {
  countryContext?: Block;
  memberStates?: Block;
  headline?: Block;
  resources?: Array<{ id: string; metrics?: Metric[]; calls?: Array<{ id: string; amounts?: Metric[] }> }>;
};

const same = (left: unknown, right: unknown): boolean => JSON.stringify(left) === JSON.stringify(right);

/**
 * The blocks share one consultation date, so a block that changes, or a new date, takes the whole earlier reading
 * to the history: otherwise the untouched blocks would look as if they had been read again.
 */
function lostBlocks(name: string, before: Block | undefined, after: Block | undefined): string[] {
  if (!before) return [];
  const kept = after?.history ?? [];
  const lost = (before.history ?? []).filter((entry) => !kept.some((other) => same(entry, other))).map(() => `${name}: an earlier reading`);
  const figures = Object.entries(before).filter(([key]) => key !== "history");
  const unchanged = figures.every(([key, value]) => same(value, after?.[key]));
  if (!unchanged && !kept.some((entry) => figures.every(([key, value]) => same(entry[key], value)))) {
    lost.push(`${name}: the reading of ${before.consultedOn}`);
  }
  return lost;
}

const holds = (metric: Metric, was: Reading): boolean =>
  [metric as Reading]
    .concat(metric.history ?? [])
    .some((is) => is.value === was.value && is.asOf === was.asOf && is.sourceUrl === was.sourceUrl);

/** A published figure and the figures of the new file in which it may continue. */
type Series = { where: string; was: Metric; candidates: Metric[] };

/**
 * The readings that are no longer held. Each figure continues in one figure of its measure and no other figure of
 * the file can continue there too: the one with its label, or, if it was relabelled, one that holds its latest value.
 */
function lostAmounts(series: Series[]): string[] {
  const taken = new Set<Metric>();
  const next = new Map<Series, Metric>();
  const claim = (fits: (was: Metric, is: Metric) => boolean) => {
    for (const one of series) {
      if (next.has(one)) continue;
      const found = one.candidates.find((is) => !taken.has(is) && is.measure === one.was.measure && fits(one.was, is));
      if (!found) continue;
      next.set(one, found);
      taken.add(found);
    }
  };
  claim((was, is) => is.label === was.label && holds(is, was));
  claim((was, is) => is.label === was.label);
  claim((was, is) => holds(is, was));
  return series.flatMap((one) => {
    const found = next.get(one);
    return (one.was.history ?? [])
      .concat(one.was)
      .filter((was) => !found || !holds(found, was))
      .map((was) => `${one.where}: ${was.value} as of ${was.asOf}`);
  });
}

function lostMetrics(before: Dated, after: Dated): string[] {
  return (before.resources ?? []).flatMap((resource) => {
    const next = after.resources?.find(({ id }) => id === resource.id);
    // A figure of the record may move into one of its calls; a figure of a call stays in that call.
    const anywhere = (next?.metrics ?? []).concat((next?.calls ?? []).flatMap((call) => call.amounts ?? []));
    const ofCalls = (resource.calls ?? []).flatMap((call) => {
      const candidates = next?.calls?.find(({ id }) => id === call.id)?.amounts ?? [];
      return (call.amounts ?? []).map((was) => ({ where: `${resource.id} call "${call.id}"`, was, candidates }));
    });
    const ofRecord = (resource.metrics ?? []).map((was) => ({ where: resource.id, was, candidates: anywhere }));
    // The figures of calls first: they have fewer places to go.
    return lostAmounts(ofCalls.concat(ofRecord));
  });
}

export const lostReadings = (before: unknown, after: unknown): string[] => {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- only figures are compared; the gate judges the shape afterwards
  const [old, next] = [before as Dated, after as Dated];
  return [
    ...lostBlocks("countryContext", old.countryContext, next.countryContext),
    ...lostBlocks("memberStates", old.memberStates, next.memberStates),
    ...lostMetrics(old, next),
  ];
};

/** The same content gives the same text, whatever order its keys were written in. */
const canonical = (value: unknown): string =>
  JSON.stringify(value, (_, inner: unknown) =>
    typeof inner === "object" && inner !== null && !Array.isArray(inner)
      ? Object.fromEntries(Object.entries(inner).toSorted(([a], [b]) => a.localeCompare(b)))
      : inner,
  );

const digest = (value: unknown): string => createHash("sha256").update(canonical(value)).digest("hex").slice(0, 16);

/** One line for every reading a data file holds, current or earlier, which is what the ledger of figures lists. */
export function figureLines(content: unknown): string[] {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- only figures are read; the gate judges the shape
  const data = content as Dated;
  const blocks = (["countryContext", "memberStates", "headline"] as const).flatMap((name) => {
    const block = data[name];
    if (!block) return [];
    const { history = [], ...current } = block;
    return [current as Record<string, unknown>]
      .concat(history)
      .map((reading) => `${name}|${String(reading.consultedOn)}|${digest(reading)}`);
  });
  const figures = (data.resources ?? []).flatMap((resource) =>
    (resource.metrics ?? [])
      .concat((resource.calls ?? []).flatMap((call) => call.amounts ?? []))
      .flatMap((metric) =>
        (metric.history ?? [])
          .concat(metric)
          .map((reading) => `${resource.id}|${metric.measure}|${reading.value}|${reading.asOf}|${reading.sourceUrl ?? ""}`),
      ),
  );
  // A repeated line is numbered, so that losing one of two equal figures is noticed too.
  const seen = new Map<string, number>();
  return blocks
    .concat(figures)
    .map((line) => {
      const count = (seen.get(line) ?? 0) + 1;
      seen.set(line, count);
      return count === 1 ? line : `${line}|${count}`;
    })
    .toSorted();
}
