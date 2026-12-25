/**
 * Which calls a record leads with, so that the amount and the dates a page shows come from the same ones:
 * those open on the day, else those about to open, else the last to close. Parallel calls all stay, each
 * amount named after its call, so none is read as holding for another.
 */
import { APPLY_RANK, documentedPeriods, rankedPeriods } from "../../public/apply.js";
import type { Resource } from "../../../src/types/snapshot.ts";

export const leadingPeriods = (resource: Resource, today: string) => {
  const ranked = rankedPeriods(
    documentedPeriods(resource).filter(({ call }) => call.state !== "NOT_PUBLISHED"),
    today,
  );
  const [first] = ranked;
  if (!first) return [];
  const rank = APPLY_RANK[first.key];
  const best = ranked
    .filter(({ key }) => APPLY_RANK[key] === rank)
    .toSorted((a, b) => (b.call.closes ?? "").localeCompare(a.call.closes ?? ""));
  return rank === APPLY_RANK.closed ? best.filter(({ call }) => call.closes === best[0]?.call.closes) : best;
};

/** The figures of the record, and what one beneficiary can get in the calls it leads with. */
export const leadingFigures = (
  resource: Resource,
  today: string,
): Array<NonNullable<Resource["metrics"]>[number] & { closes?: string | undefined }> => [
  ...(resource.metrics ?? []),
  ...leadingPeriods(resource, today).flatMap(({ call }) =>
    ((call as NonNullable<Resource["calls"]>[number]).amounts ?? [])
      .filter(({ measure }) => measure.includes("_PER_BENEFICIARY_"))
      // oxlint-disable-next-line oxc/no-map-spread -- the recorded figure must not change
      .map((metric) => ({ ...metric, label: `${metric.label} · ${call.name}`, closes: call.closes })),
  ),
];
