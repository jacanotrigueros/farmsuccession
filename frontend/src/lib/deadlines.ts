/**
 * Which calls the published deadlines view lists: those their source left open or announced, with a closing date
 * that had not passed on the day of the build. `/apply.js` removes the ones that pass afterwards.
 */
import type { Resource } from "../../../src/types/snapshot.ts";

type Call = NonNullable<Resource["calls"]>[number];
type Amount = NonNullable<Resource["metrics"]>[number];
/** `readOn` is set where the figure's page was read on another day than the call's. */
export type Figure = { label: string; value: number; readOn: string | undefined };
export type Deadline = { resource: Resource; call: Call; closes: string; amounts: Figure[]; group: "open" | "upcoming" };

/**
 * What one beneficiary can get, only where a document ties the figure to the call: the call's own figures, or a figure
 * of the record taken from the very document of the call. A figure from elsewhere could be another edition's.
 */
const amountsOf = (resource: Resource, call: Call): Figure[] => {
  const ofOne = (figures: readonly Amount[]) =>
    figures.filter(({ measure, unit }) => measure.startsWith("AID_PER_BENEFICIARY_") && unit === "EUR");
  const own = ofOne((call.amounts ?? []) as Amount[]);
  const tied = own.length > 0 ? own : ofOne(resource.metrics ?? []).filter(({ sourceUrl }) => sourceUrl === call.sourceUrl);
  return tied.map((amount) => {
    const read = resource.sources?.find(({ url }) => url === amount.sourceUrl)?.consultedOn;
    return { label: amount.label, value: amount.value, readOn: read === call.consultedOn ? undefined : read };
  });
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
