/** The questions for CZ: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const czGuide = build("CZ", "cs", [
  {
    slug: "puda-pro-zacinajici-zemedelce",
    title: "Půda pro začínající zemědělce",
    hint: "Pacht státní půdy a podpora nákupu",
    about: "Jak požádat o nájem nebo pacht státní půdy, kdy mají přednost mladí zemědělci a jaká podpora snižuje úroky při nákupu půdy.",
    stretches: [
      {
        ask: [
          ["Jak požádat o nájem nebo pacht státní půdy?", "cz-state-land-lease-application", "howToAccess"],
          ["Mají mladí zemědělci přednost při pachtu státní půdy?", "cz-state-land-lease-young-farmers"],
          ["Který mladý zemědělec má na přednostní pacht nárok?", "cz-state-land-lease-young-farmers", "whoCanUseIt"],
          ["Existuje podpora na nákup zemědělské půdy?", "cz-agricultural-land-purchase-support"],
        ],
      },
    ],
  },
  {
    slug: "zahajeni-zemedelske-cinnosti",
    title: "Zahájení zemědělské činnosti",
    hint: "Evidence, kvalifikace a grant",
    about: "Zápis do evidence zemědělských podnikatelů, doložení kvalifikace, grant pro mladé zemědělce a poradenství.",
    stretches: [
      {
        title: "Podpora a úvěry",
        ask: [
          ["Jaký grant mohou získat mladí zemědělci na zahájení činnosti?", "cz-young-farmer-establishment-ministry"],
          ["Existují investiční úvěry se snížením jistiny?", "cz-farmer-investment-loans"],
        ],
      },
      {
        title: "Než začnete",
        ask: [
          ["Kde se zapsat jako zemědělský podnikatel?", "cz-agricultural-entrepreneur-register"],
          ["Kde je vysvětleno, jak doložit minimální kvalifikaci?", "cz-minimum-agricultural-qualification"],
          ["Který kurz lze použít jako doklad kvalifikace?", "cz-general-agricultural-activities-course"],
          ["Kde najít zemědělského poradce?", "cz-accredited-adviser-directory"],
        ],
      },
    ],
  },
]);
