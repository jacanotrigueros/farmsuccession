import type { Resource } from "./types/snapshot.ts";

/** Whether the record gives an amount per beneficiary, for every call or for one of them. */
export const statesAmountPerBeneficiary = (resource: Resource): boolean =>
  [...(resource.metrics ?? []), ...(resource.calls ?? []).flatMap((call) => call.amounts ?? [])].some(({ measure }) =>
    /_PER_BENEFICIARY_/u.test(measure),
  );

/**
 * The figures a page leads with: those of the record, and what one beneficiary can get in its latest
 * call, named after that call so it is never read as holding for another one.
 */
export const currentFigures = (resource: Resource): NonNullable<Resource["metrics"]> => {
  const latest = (resource.calls ?? [])
    .filter(({ state }) => state !== "NOT_PUBLISHED")
    .toSorted((a, b) => (a.opens ?? "").localeCompare(b.opens ?? ""))
    .at(-1);
  const ofLatest = (latest?.amounts ?? [])
    .filter(({ measure }) => measure.includes("_PER_BENEFICIARY_"))
    // oxlint-disable-next-line oxc/no-map-spread -- the recorded figure must not change
    .map((metric) => ({ ...metric, label: `${metric.label} · ${latest?.name}` }));
  return [...(resource.metrics ?? []), ...ofLatest];
};
