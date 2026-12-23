/** The questions for EE: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const eeGuide = build("EE", "et", [
  {
    slug: "talu-uleandmine-ja-parimine",
    title: "Talu üleandmine ja pärimine",
    hint: "PRIA teavitamine, vara ja maksud",
    about: "Millal tuleb üleandmisest PRIA-le teatada, mida selgitatakse vara üleandmise ja pärimise kohta ning kuidas müüakse riigimaad.",
    stretches: [
      {
        ask: [
          ["Kust leida teavet toetuste kohta majapidamise üleandmisel?", "ee-agricultural-holding-transfer"],
          ["Kui kiiresti tuleb üleandmisest PRIA-le teatada?", "ee-agricultural-holding-transfer", "howToAccess"],
          ["Mida selgitatakse FIE vara üleandmise kohta?", "ee-business-assets-transfer"],
          ["Mida selgitatakse ettevõtte pärimise kohta?", "ee-business-inheritance"],
          ["Kuidas müüakse ja renditakse riigimaad?", "ee-state-land-auctions"],
        ],
      },
    ],
  },
  {
    slug: "toetus-ja-laen-alustavale-talunikule",
    title: "Toetus ja laen alustavale talunikule",
    hint: "Noorte toetused, käendus ja maa ost",
    about: "Toetused noortele põllumajanduses alustajatele, laenu käendus, laen põllumaa ostuks ja nõuanne.",
    stretches: [
      {
        ask: [
          ["Milleks saab noor alustaja investeeringutoetust?", "ee-young-farmer-establishment-investment-support"],
          ["Kas investeeringutoetust saab praegu taotleda?", "ee-young-farmer-establishment-investment-support", "howToAccess"],
          ["Mis on noore põllumajandustootja pindalatoetus?", "ee-young-farmer-area-payment"],
          ["Kas põllumaa ostuks saab laenu?", "ee-agricultural-land-purchase-loan"],
          ["Kes saab laenu käendada?", "ee-rural-business-loan-guarantee"],
          ["Kust saab koolitust ja nõu?", "ee-agricultural-training-and-advisory-service"],
        ],
      },
    ],
  },
]);
