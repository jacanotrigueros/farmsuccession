/**
 * Which calls a record leads with, so that the amount and the dates a page shows come from the same ones. The rule
 * is leadingCalls in public/apply.js, which the browser applies again on the reader's own day; the figures and dates
 * of the other calls are on the page, out of sight, so that it has something newer to turn to.
 */
import { leadingCalls } from "../../public/apply.js";
import type { Resource } from "../../../src/types/snapshot.ts";

type Call = NonNullable<Resource["calls"]>[number];
export type Figure = NonNullable<Resource["metrics"]>[number] & { closes?: string | undefined; callId?: string; shown: boolean };

const callsOf = (resource: Resource): Call[] => (resource.calls ?? []) as Call[];

export const leadingPeriods = (resource: Resource, today: string) =>
  leadingCalls(callsOf(resource), today).map((call) => ({ call, checked: call.consultedOn }));

/** The dates the browser needs to choose again, or nothing where there is only one call to choose. */
export const leadChoice = (resource: Resource): string | undefined =>
  callsOf(resource).length > 1
    ? JSON.stringify(callsOf(resource).map(({ id, state, opens, closes }) => ({ id, state, opens, closes })))
    : undefined;

/** The figures of the record, then what one beneficiary can get in each call, saying which the page leads with. */
export const figuresOf = (resource: Resource, today: string): Figure[] => {
  const leading = leadingCalls(callsOf(resource), today);
  const ordered = leading.concat(callsOf(resource).filter((call) => !leading.includes(call)));
  return [
    // oxlint-disable-next-line oxc/no-map-spread -- the recorded figure must not change
    ...(resource.metrics ?? []).map((metric) => ({ ...metric, shown: true })),
    ...ordered.flatMap((call) =>
      (call.amounts ?? [])
        .filter(({ measure }) => measure.includes("_PER_BENEFICIARY_"))
        // oxlint-disable-next-line oxc/no-map-spread -- the recorded figure must not change
        .map((metric) => ({
          ...metric,
          label: `${metric.label} · ${call.name}`,
          closes: call.closes,
          callId: call.id,
          shown: leading.includes(call),
        })),
    ),
  ];
};

export const leadingFigures = (resource: Resource, today: string): Figure[] => figuresOf(resource, today).filter(({ shown }) => shown);
