/**
 * Which calls the published deadlines view lists: those their source left open or announced, with a closing date
 * that had not passed on the day of the build. `/apply.js` removes the ones that pass afterwards.
 */
import type { Resource } from "../../../src/types/snapshot.ts";

type Call = NonNullable<Resource["calls"]>[number];
type Amount = NonNullable<Resource["metrics"]>[number];
export type Deadline = { resource: Resource; call: Call; closes: string; amounts: Amount[]; group: "open" | "upcoming" };

/** What one beneficiary can get: the call's own figures, else the record's. Only money, never a rate. */
const amountsOf = (resource: Resource, call: Call): Amount[] => {
  const ofOne = (figures: readonly Amount[]) =>
    figures.filter(({ measure, unit }) => measure.startsWith("AID_PER_BENEFICIARY_") && unit === "EUR");
  const own = ofOne((call.amounts ?? []) as Amount[]);
  return own.length > 0 ? own : ofOne(resource.metrics ?? []);
};

export const deadlinesOf = (resources: readonly Resource[], today: string): Deadline[] =>
  resources
    .flatMap((resource) =>
      ((resource.calls ?? []) as Call[]).flatMap((call) => {
        const { state, closes } = call;
        if ((state !== "OPEN" && state !== "UPCOMING") || !closes || closes < today) return [];
        const group = state === "OPEN" ? ("open" as const) : ("upcoming" as const);
        return [{ resource, call, closes, group, amounts: amountsOf(resource, call) }];
      }),
    )
    .toSorted((a, b) => a.closes.localeCompare(b.closes) || a.resource.name.localeCompare(b.resource.name));
