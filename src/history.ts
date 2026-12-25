/**
 * Figures are history: a research answer may add a newer reading, never overwrite one. These find what
 * an answer would lose against the file it replaces.
 */
type Reading = { value: number; asOf: string; sourceUrl?: string };
type Metric = Reading & { measure: string; history?: Reading[] };
type Block = Record<string, unknown> & { consultedOn?: string; history?: Array<Record<string, unknown>> };
type Dated = {
  countryContext?: Block;
  memberStates?: Block;
  resources?: Array<{ id: string; metrics?: Metric[]; calls?: Array<{ id: string; amounts?: Metric[] }> }>;
};

const same = (left: unknown, right: unknown): boolean => JSON.stringify(left) === JSON.stringify(right);

/** A block of figures that changed has to be kept with the day it had been read. */
function lostBlocks(name: string, before: Block | undefined, after: Block | undefined): string[] {
  if (!before) return [];
  const kept = after?.history ?? [];
  const lost = (before.history ?? []).filter((entry) => !kept.some((other) => same(entry, other))).map(() => `${name}: an earlier reading`);
  for (const [block, value] of Object.entries(before)) {
    if (block === "history" || block === "consultedOn" || same(value, after?.[block])) continue;
    if (!kept.some((entry) => entry.consultedOn === before.consultedOn && same(entry[block], value))) {
      lost.push(`${name}: the ${block} figure`);
    }
  }
  return lost;
}

/** The readings of `old` that no figure of the same measure among `metrics` still holds. */
function lostAmounts(where: string, old: Metric[], metrics: Metric[]): string[] {
  return old.flatMap((metric) => {
    const readings = metrics
      .filter(({ measure }) => measure === metric.measure)
      .flatMap((next) => [next as Reading].concat(next.history ?? []));
    return [...(metric.history ?? []), metric]
      .filter((was) => !readings.some((is) => is.value === was.value && is.asOf === was.asOf && is.sourceUrl === was.sourceUrl))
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
