/** The questions for DK: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const dkGuide = build("DK", "da", [
  {
    slug: "generationsskifte-i-landbruget",
    title: "Generationsskifte i landbruget",
    hint: "Skat, producentskifte og rådgivning",
    about:
      "Hvor du finder reglerne om skat ved generationsskifte, hvad et producentskifte omfatter, og hvem der rådgiver om overdragelse af en bedrift.",
    stretches: [
      {
        title: "Overdragelsen",
        ask: [
          ["Hvor finder jeg skattereglerne for generationsskifte i familien?", "dk-family-business-succession-taxation"],
          ["Hvad skal jeg være opmærksom på ved et producentskifte?", "dk-farm-producer-transfer"],
          ["Hvem rådgiver om generationsskifte?", "dk-east-denmark-succession-advice"],
          ["Hvad kan rådgivningen hos SAGRO omfatte?", "dk-sagro-farm-succession-and-establishment"],
          ["Kan ejerskiftet ske gradvist?", "dk-spiras-farm-ownership-transfer-advice"],
        ],
      },
      {
        title: "Køb og jord",
        ask: [
          ["Hvordan ansøger jeg om at erhverve en landbrugsejendom?", "dk-acquiring-agricultural-property", "howToAccess"],
          ["Hvornår har staten forkøbsret?", "dk-state-agricultural-land-preemption"],
          ["Hvad er jordfordeling?", "dk-agricultural-land-consolidation"],
        ],
      },
    ],
  },
  {
    slug: "start-som-ung-landmand",
    title: "Start som ung landmand",
    hint: "Støtte og andre veje end at købe",
    about: "Etableringsstøtte til unge landbrugere og måder at komme i gang på uden at købe en hel bedrift med det samme.",
    stretches: [
      {
        ask: [
          ["Hvilken etableringsstøtte findes der til unge landbrugere?", "dk-young-farmer-establishment-support"],
          ["Kan jeg søge etableringsstøtte nu?", "dk-young-farmer-establishment-support", "howToAccess"],
          ["Kan jeg starte uden at købe en hel bedrift?", "dk-sagro-independent-farming-advice"],
          ["Hvilke ejerformer kan jeg vælge imellem?", "dk-farm-ownership-and-establishment-models"],
          ["Hvor finder jeg samlet information til unge landbrugere?", "dk-young-farmer-establishment-portal"],
        ],
      },
    ],
  },
]);
