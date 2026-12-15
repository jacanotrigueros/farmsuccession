/**
 * What the records themselves say, for the report to set beside what a page says, and for the one
 * thing that needs no page at all: a period a record holds open that the calendar has closed.
 */
import type { LoadedSnapshot } from "../editions.ts";

export type Period = { state: string; opens?: string; closes?: string; name: string };
export type RecordFacts = { ref: string; name: string; status: string; periods: Period[] };

const periodOf = ({ state, opens, closes, name }: Period): Period => ({
  state,
  name,
  ...(opens === undefined ? {} : { opens }),
  ...(closes === undefined ? {} : { closes }),
});

/**
 * The editions still in front of readers. One listed in `frontend/archives.json` is frozen as it was
 * published (decisions/038): re-reading it would ask for corrections nobody may make.
 */
export function liveSnapshots(snapshots: readonly LoadedSnapshot[], retired: readonly string[]): LoadedSnapshot[] {
  return snapshots.filter(({ file }) => !retired.includes(file.slice(0, 4)));
}

/** Records by the same reference the checks use: `<edition file>#<id>`. */
export function factsOf(snapshots: readonly LoadedSnapshot[]): Map<string, RecordFacts> {
  const facts = new Map<string, RecordFacts>();
  for (const { file, data } of snapshots) {
    for (const resource of data.resources) {
      const ref = `${file}#${resource.id}`;
      const periods = (resource.calls ?? []).map(periodOf);
      facts.set(ref, { ref, name: resource.name, status: resource.status, periods });
    }
  }
  return facts;
}

export type Overdue = { ref: string; name: string; says: string };

/** A call recorded as open past its closing date, or as upcoming past its opening date. */
export function overduePeriods(facts: ReadonlyMap<string, RecordFacts>, today: string): Overdue[] {
  return [...facts.values()].flatMap(({ ref, periods }) =>
    periods.flatMap((period) => {
      if (period.state === "OPEN" && period.closes !== undefined && period.closes < today) {
        return [{ ref, name: period.name, says: `is recorded as open and closed on ${period.closes}` }];
      }
      if (period.state === "UPCOMING" && period.opens !== undefined && period.opens <= today) {
        return [{ ref, name: period.name, says: `is recorded as upcoming and opened on ${period.opens}` }];
      }
      return [];
    }),
  );
}

const daysBetween = (from: string, to: string): number => (Date.parse(to) - Date.parse(from)) / 86_400_000;

/** Whether a record has a period that a reader could act on soon, or one that has just ended. */
export function isPressing(facts: RecordFacts | undefined, today: string): boolean {
  return (facts?.periods ?? []).some(
    (period) =>
      period.state === "OPEN" ||
      period.state === "UPCOMING" ||
      (period.closes !== undefined && Math.abs(daysBetween(today, period.closes)) <= 60),
  );
}
