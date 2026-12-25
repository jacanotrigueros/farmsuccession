/** The questions for LT: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const ltGuide = build("LT", "lt", [
  {
    slug: "zemes-pardavimas-dovanojimas-paveldejimas",
    title: "Žemės pardavimas, dovanojimas ir paveldėjimas",
    hint: "Pažymos, pirmumo teisė ir valstybinė žemė",
    about: "Kada reikia Nacionalinės žemės tarnybos pažymos, kuo skiriasi paveldėjimas ir kaip išsinuomoti ar įsigyti valstybinę žemę.",
    stretches: [
      {
        title: "Privati žemė",
        ask: [
          ["Kur paaiškinta, kaip parduodama, dovanojama ir paveldima privati žemė?", "lt-private-agricultural-land-transfer"],
          ["Ar paveldint žemę reikia kreiptis į Nacionalinę žemės tarnybą?", "lt-private-agricultural-land-transfer", "howToAccess"],
          ["Kam reikalinga pažyma parduodant žemę?", "lt-private-agricultural-land-sale-certificate"],
        ],
      },
      {
        title: "Valstybinė žemė",
        ask: [
          ["Kur skelbiami nuomojami valstybinės žemės sklypai?", "lt-state-agricultural-land-rental", "howToAccess"],
          ["Ar galima įsigyti valstybinę žemę be aukciono?", "lt-state-agricultural-land-acquisition"],
        ],
      },
    ],
  },
  {
    slug: "parama-jauniesiems-ukininkams",
    title: "Parama jauniesiems ūkininkams",
    hint: "Paskolos, kompetencija ir ūkio perėmimas",
    about: "Paskolos įsikurti, kaip pagrindžiama ūkininkavimo kompetencija ir ką paskelbta apie ūkio perėmimo priemonę.",
    stretches: [
      {
        ask: [
          ["Kam skirtos įsikūrimo paskolos?", "lt-young-farmer-startup-loans"],
          ["Nuo ko pradėti prašant paskolos?", "lt-young-farmer-startup-loans", "howToAccess"],
          ["Kaip pagrindžiama ūkininkavimo kompetencija?", "lt-young-farmer-competence-requirements"],
          ["Ar yra parama ūkio perėmimui?", "lt-farm-takeover-cooperation-support-calendar"],
          ["Kokios lengvatinės paskolos numatytos?", "lt-strategic-plan-financial-instruments"],
        ],
      },
    ],
  },
]);
