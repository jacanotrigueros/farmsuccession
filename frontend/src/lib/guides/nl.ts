/** The questions for NL: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const nlGuide = build("NL", "nl", [
  {
    slug: "boerderij-overdragen-of-overnemen",
    title: "Een boerderij overdragen of overnemen",
    hint: "Melding bij RVO, GLB-subsidies en pacht",
    about: "Hoe u een bedrijfsoverdracht meldt bij KVK en RVO, wat er met de GLB-subsidies gebeurt en waar u pachtzaken regelt.",
    stretches: [
      {
        title: "De overdracht melden",
        ask: [
          ["Hoe meld ik een agrarische bedrijfsoverdracht?", "nl-rvo-agrarische-bedrijfsoverdrachten", "howToAccess"],
          ["Waar staat hoe u GLB-subsidies overdraagt?", "nl-rvo-bedrijfsoverdracht-glb"],
          ["Wie vraagt de GLB-subsidies na de overdracht aan?", "nl-rvo-bedrijfsoverdracht-glb", "howToAccess"],
        ],
      },
      {
        title: "Opvolging buiten de familie",
        ask: [
          ["Waar vind ik een opvolger of een bedrijf?", "nl-boer-zoekt-boer"],
          ["Wat kost deelname aan Boer zoekt Boer?", "nl-boer-zoekt-boer", "howToAccess"],
          ["Wie begeleidt de gesprekken over de overname?", "nl-landgilde-begeleiding-en-advies"],
          ["Hoe vind ik een opvolger voor een zorgboerderij?", "nl-zorgboer-vraag-en-aanbod"],
        ],
      },
      {
        title: "Grond en pacht",
        ask: [
          ["Waar regel ik een pachtovereenkomst?", "nl-rvo-pachten-en-pachtovereenkomsten"],
          ["Wie koopt grond van stoppende landbouwbedrijven?", "nl-nationale-grondbank"],
          ["Waar lees ik over grond gebruiken zonder die te kopen?", "nl-landgilde-toegang-tot-grond"],
        ],
      },
    ],
  },
  {
    slug: "steun-jonge-landbouwers",
    title: "Steun voor jonge landbouwers en starters",
    hint: "Vestigingssubsidie, borgstelling en kalender",
    about:
      "Vestigingssubsidie, borgstelling voor een overname, extra betaling voor jonge landbouwers en waar u nieuwe openstellingen vindt.",
    stretches: [
      {
        ask: [
          ["Hoeveel is de subsidie voor de vestiging van jonge landbouwers?", "nl-vestiging-jonge-landbouwers"],
          ["Welke voorwaarden golden voor de vestigingssubsidie?", "nl-vestiging-jonge-landbouwers", "whoCanUseIt"],
          ["Kan de overheid borg staan bij een overname?", "nl-blv"],
          ["Hoe vraag ik de borgstelling aan?", "nl-blv", "howToAccess"],
          ["Wie krijgt nog de extra betaling voor jonge landbouwers?", "nl-extra-betaling-jonge-landbouwers", "whoCanUseIt"],
          ["Waar zie ik wanneer een regeling opengaat?", "nl-openstellingskalender-glb"],
        ],
      },
    ],
  },
]);
