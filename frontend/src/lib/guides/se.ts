/** The questions for SE: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const seGuide = build("SE", "sv", [
  {
    slug: "overlata-eller-arva-en-gard",
    title: "Överlåta, köpa eller ärva en gård",
    hint: "Tillstånd, lagfart, stöd och skatt",
    about:
      "När förvärvstillstånd kan krävas, hur ett arv registreras, vad som händer med jordbrukarstöden och var skattereglerna vid försäljning finns.",
    stretches: [
      {
        title: "Köpa eller ärva",
        ask: [
          ["Var får jag veta när förvärvstillstånd krävs?", "se-agricultural-property-acquisition-permit"],
          ["Var lämnas ansökan om förvärvstillstånd?", "se-agricultural-property-acquisition-permit", "howToAccess"],
          ["Hur registrerar jag en ärvd fastighet?", "se-property-registration-after-inheritance", "howToAccess"],
          ["Hur söker en ny ägare lagfart?", "se-land-ownership-registration", "howToAccess"],
        ],
      },
      {
        title: "Sälja eller lämna över",
        ask: [
          ["Var finns vägledning om jordbrukarstöden när gården överlåts?", "se-transfer-agricultural-support-commitments"],
          ["Var finns skattereglerna vid försäljning av näringsfastighet?", "se-business-property-sale-taxation"],
          ["Hur hittar jag någon som vill ta över?", "se-bondmatch-farm-succession-matching"],
        ],
      },
    ],
  },
  {
    slug: "borja-som-ung-jordbrukare",
    title: "Börja som ung jordbrukare",
    hint: "Startstöd, arealstöd och arrende",
    about: "Startstöd och arealbaserat stöd för unga jordbrukare och var du hittar arrenden och regler för arrendeavtal.",
    stretches: [
      {
        ask: [
          ["Vad är startstödet?", "se-young-farmer-start-up-support"],
          ["Hur söker jag startstöd?", "se-young-farmer-start-up-support", "howToAccess"],
          ["Finns det ett arealstöd för unga jordbrukare?", "se-young-farmer-area-support"],
          ["Var annonseras statens gårdsarrenden?", "se-state-agricultural-property-leases"],
          ["Var finns reglerna för jordbruksarrende?", "se-agricultural-lease-agreements"],
        ],
      },
    ],
  },
]);
