/** The questions for BE: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const beGuide = build("BE", "en", [
  {
    slug: "inheriting-a-farm",
    title: "Inheriting a farm in Belgium",
    hint: "Taking over at an assessed value",
    about: "What the Civil Code says when an heir takes over an agricultural holding and for how long it must be farmed and kept.",
    stretches: [
      {
        ask: [["Can an heir take over the farm, and for how long must it be kept?", "be-agricultural-holding-inheritance"]],
      },
    ],
  },
]);
