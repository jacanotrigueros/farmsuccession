/** The questions for FI: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const fiGuide = build("FI", "fi", [
  {
    slug: "maatilan-sukupolvenvaihdos",
    title: "Maatilan sukupolvenvaihdos",
    hint: "Verotus, ilmoitukset ja neuvonta",
    about: "Mistä löytyvät sukupolvenvaihdoksen vero-ohjeet, mitä jatkajan on ilmoitettava ja kuka auttaa suunnittelussa.",
    stretches: [
      {
        title: "Verotus ja ilmoitukset",
        ask: [
          ["Mistä löydän ohjeet sukupolvenvaihdoksen verotuksesta?", "fi-farm-succession-tax-overview"],
          ["Mitä ohje kertoo myynnistä, lahjasta ja vaiheittaisesta luovutuksesta?", "fi-farm-succession-detailed-tax-guidance"],
          ["Mistä löydän ohjeen, jos yrittäjä kuolee?", "fi-farm-succession-inheritance-tax-guidance"],
          ["Mitä maatilan jatkajan on ilmoitettava?", "fi-farm-successor-tax-registration"],
        ],
      },
      {
        title: "Apua suunnitteluun",
        ask: [
          ["Kuka auttaa omistajanvaihdoksen suunnittelussa?", "fi-proagria-farm-ownership-transfer"],
          ["Kuuluuko sukupolvenvaihdos tuettuun neuvontaan?", "fi-supported-farm-advisory-services"],
          ["Mistä löydän ruotsinkielisiä oppaita?", "fi-slc-farm-succession-resources"],
        ],
      },
    ],
  },
  {
    slug: "tuki-nuorelle-viljelijalle",
    title: "Tuki nuorelle viljelijälle",
    hint: "Aloitustuki, lainat ja koulutus",
    about: "Nuoren viljelijän aloitustuki, sen hakeminen, säätiön lainat ruotsinkielisillä seuduilla ja koulutus maatilan johtamiseen.",
    stretches: [
      {
        ask: [
          ["Mitä nuoren viljelijän aloitustuki sisältää?", "fi-young-farmer-start-up-support"],
          ["Miten aloitustukea haetaan?", "fi-young-farmer-start-up-support", "howToAccess"],
          ["Mihin investointeihin voi saada tukea?", "fi-agricultural-investment-support"],
          ["Saako sukupolvenvaihdokseen lainaa säätiöltä?", "fi-finland-swedish-land-foundation"],
          ["Missä voin opiskella maatilan johtamista?", "fi-riveria-professional-farmer-training"],
        ],
      },
    ],
  },
]);
