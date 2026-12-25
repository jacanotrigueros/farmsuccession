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

/**
 * The readings of `old` that are no longer held. Each figure continues in one figure of its measure and no other
 * figure can continue there too: the one with its label, or, if it was relabelled, one that holds its latest value.
 */
function lostAmounts(where: string, old: Metric[], metrics: Metric[]): string[] {
  const free = new Set(metrics);
  const next = new Map<Metric, Metric>();
  const claim = (fits: (was: Metric, is: Metric) => boolean) => {
    for (const was of old) {
      if (next.has(was)) continue;
      const found = [...free].find((is) => is.measure === was.measure && fits(was, is));
      if (!found) continue;
      next.set(was, found);
      free.delete(found);
    }
  };
  claim((was, is) => is.label === was.label && holds(is, was));
  claim((was, is) => is.label === was.label);
  claim((was, is) => holds(is, was));
  return old.flatMap((metric) => {
    const found = next.get(metric);
    return (metric.history ?? [])
      .concat(metric)
      .filter((was) => !found || !holds(found, was))
      .map((was) => `${where}: ${was.value} as of ${was.asOf}`);
  });
}

function lostMetrics(before: Dated, after: Dated): string[] {
  return (before.resources ?? []).flatMap((resource) => {
    const next = after.resources?.find(({ id }) => id === resource.id);
    // A figure of the record may move into one of its calls; a figure of a call stays in that call.
    const anywhere = [...(next?.metrics ?? []), ...(next?.calls ?? []).flatMap((call) => call.amounts ?? [])];
    const ofRecord = lostAmounts(resource.id, resource.metrics ?? [], anywhere);
    const ofCalls = (resource.calls ?? []).flatMap((call) =>
      lostAmounts(`${resource.id} call "${call.id}"`, call.amounts ?? [], next?.calls?.find(({ id }) => id === call.id)?.amounts ?? []),
    );
    return ofRecord.concat(ofCalls);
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
