/**
 * Figures are history: a research answer may add a newer reading, never overwrite one. These find what
 * an answer would lose against the file it replaces.
 */
type Metric = { measure: string; label: string; value: number; asOf: string; history?: Array<{ value: number; asOf: string }> };
type Dated = {
  countryContext?: Record<string, unknown> & { history?: Array<Record<string, unknown>> };
  resources?: Array<{ id: string; metrics?: Metric[] }>;
};

const same = (left: unknown, right: unknown): boolean => JSON.stringify(left) === JSON.stringify(right);

function lostContext(before: Dated["countryContext"], after: Dated["countryContext"]): string[] {
  if (!before) return [];
  const kept = after?.history ?? [];
  const lost = (before.history ?? [])
    .filter((entry) => !kept.some((other) => same(entry, other)))
    .map(() => "countryContext: an earlier reading");
  for (const [block, value] of Object.entries(before)) {
    if (block === "history" || block === "consultedOn") continue;
    if (!same(value, after?.[block]) && !kept.some((entry) => same(entry[block], value))) lost.push(`countryContext: the ${block} figure`);
  }
  return lost;
}

function lostMetrics(before: Dated, after: Dated): string[] {
  const lost: string[] = [];
  for (const resource of before.resources ?? []) {
    const metrics = after.resources?.find(({ id }) => id === resource.id)?.metrics ?? [];
    for (const metric of resource.metrics ?? []) {
      const next = metrics.find(({ measure, label }) => measure === metric.measure && label === metric.label);
      // A figure withdrawn or relabelled is a correction the checks and the diff judge, not a new reading.
      if (!next) continue;
      const readings = [next, ...(next.history ?? [])];
      const missing = [...(metric.history ?? []), metric].filter(
        (old) => !readings.some(({ value, asOf }) => value === old.value && asOf === old.asOf),
      );
      lost.push(...missing.map((old) => `${resource.id}: ${old.value} as of ${old.asOf}`));
    }
  }
  return lost;
}

export const lostReadings = (before: unknown, after: unknown): string[] => {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- only figures are compared; the gate judges the shape afterwards
  const [old, next] = [before as Dated, after as Dated];
  return [...lostContext(old.countryContext, next.countryContext), ...lostMetrics(old, next)];
};
