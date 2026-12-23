/** The questions for SI: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const siGuide = build("SI", "sl", [
  {
    slug: "prenos-in-nakup-kmetije",
    title: "Prenos in nakup kmetije",
    hint: "Nosilec, predkupna pravica in zakup",
    about: "Kako se sporoči nov nosilec kmetije, kako potekata nakup in zakup kmetijskega zemljišča in kdo svetuje pri prenosu kmetije.",
    stretches: [
      {
        title: "Prenos kmetije",
        ask: [
          ["Kje je pojasnjena sprememba nosilca kmetije?", "si-farm-transfer-register"],
          ["Kdo sporoči spremembo nosilca?", "si-farm-transfer-register", "howToAccess"],
          ["Kdo svetuje pri prenosu ali prevzemu kmetije?", "si-farm-transfer-advice"],
          ["Ali obstaja brezplačno svetovanje za kmete?", "si-comprehensive-farmer-advice"],
        ],
      },
      {
        title: "Zemljišča",
        ask: [
          ["Kje je opisan nakup kmetijskega zemljišča ali kmetije?", "si-agricultural-land-purchase"],
          ["Kje najdem vrstni red predkupnih upravičencev?", "si-agricultural-land-preemption"],
          ["Kako se vzame v zakup državno kmetijsko zemljišče?", "si-agricultural-land-lease", "howToAccess"],
        ],
      },
    ],
  },
  {
    slug: "podpore-za-mlade-kmete",
    title: "Podpore za mlade kmete",
    hint: "Vzpostavitev, plačila in posojila",
    about:
      "Podpora za vzpostavitev gospodarstva mladih kmetov, dopolnilna dohodkovna podpora, posojila in podpora za prenos znanja med generacijama.",
    stretches: [
      {
        ask: [
          ["Kakšna podpora obstaja za vzpostavitev gospodarstva mladega kmeta?", "si-young-farmers-establishment-support"],
          ["Kaj je dopolnilna dohodkovna podpora za mlade kmete?", "si-young-farmers-income-support"],
          ["Ali prenosnik dobi podporo za prenos znanja?", "si-intergenerational-knowledge-transfer"],
          ["Kakšno posojilo je na voljo mladim kmetom?", "si-agro-young-farmers-loan"],
          ["Kje dobim informacije o razpisih?", "si-agricultural-support-information-points"],
        ],
      },
    ],
  },
]);
