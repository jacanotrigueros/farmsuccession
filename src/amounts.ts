import type { Resource } from "./types/snapshot.ts";

/** Whether the record gives an amount per beneficiary, for every call or for one of them. */
export const statesAmountPerBeneficiary = (resource: Resource): boolean =>
  [...(resource.metrics ?? []), ...(resource.calls ?? []).flatMap((call) => call.amounts ?? [])].some(({ measure }) =>
    /_PER_BENEFICIARY_/u.test(measure),
  );
