/** The questions for MT: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const mtGuide = build("MT", "en", [
  {
    slug: "taking-over-farmland-and-starting",
    title: "Taking over farmland and starting in farming",
    hint: "Leases, support and courses",
    about: "Who an agricultural lease can pass to, what start-up support is announced for young farmers and which courses exist in Malta.",
    stretches: [
      {
        ask: [
          ["Can an agricultural lease pass to my children?", "mt-agricultural-lease-transfer"],
          ["Is there start-up support for young farmers?", "mt-cap-plan-young-farmer-start-up-support"],
          ["Which courses can I take at MCAST?", "mt-mcast-foundation-horticulture"],
          ["What does the diploma cover?", "mt-mcast-diploma-horticulture"],
          ["Is there an organisation for young farmers?", "mt-maya-foundation"],
        ],
      },
    ],
  },
]);
