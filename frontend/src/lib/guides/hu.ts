/** The questions for HU: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const huGuide = build("HU", "hu", [
  {
    slug: "gazdasagatadas-es-foldvasarlas",
    title: "Gazdaságátadás és földvásárlás",
    hint: "Szerződés, támogatás, illeték és elővásárlás",
    about:
      "Hogyan köthető gazdaságátadási szerződés, milyen támogatás és illetékmentesség kapcsolódik hozzá, és hogyan működik az elővásárlási jog.",
    stretches: [
      {
        title: "Gazdaságátadás",
        ask: [
          ["Milyen formában köthető gazdaságátadási szerződés?", "hu-gazdasagatadasi-szerzodes", "howToAccess"],
          ["Kaphat támogatást, aki átveszi a gazdaságot?", "hu-gazdasagatvevo-tamogatas"],
          ["Ki kérheti a gazdaságátvevői támogatást?", "hu-gazdasagatvevo-tamogatas", "whoCanUseIt"],
          ["Illetékmentes lehet a gazdaságátadás?", "hu-gazdasagatadas-visszterhes-vagyonatruhazasi-illetekmentesseg"],
          ["Hol olvashatok az átvevő képzési kötelezettségéről?", "hu-kap-kotelezo-kepzesek-gazdasagatadas"],
        ],
      },
      {
        title: "Föld",
        ask: [
          ["Kinek van elővásárlási joga a termőföldre?", "hu-foldforgalmi-torveny-elovasarlas", "whoCanUseIt"],
          ["Mennyi idő van az elővásárlási jog gyakorlására?", "hu-foldforgalmi-torveny-elovasarlas", "howToAccess"],
          ["Hogyan adják el vagy bérbe az állami földet?", "hu-nemzeti-foldalap", "howToAccess"],
        ],
      },
    ],
  },
]);
