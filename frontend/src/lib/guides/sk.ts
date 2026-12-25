/** The questions for SK: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const skGuide = build("SK", "sk", [
  {
    slug: "podnik-a-poda",
    title: "Predaj podniku a nájom pôdy",
    hint: "Zákony o predaji podniku a prenájme",
    about:
      "Kde sú pravidlá pre predaj podniku, nájom poľnohospodárskej pôdy a osobitný nájom od Slovenského pozemkového fondu pre mladých.",
    stretches: [
      {
        ask: [
          ["Ktoré pravidlá platia pri predaji podniku?", "sk-commercial-code-business-sale"],
          ["Ktorý zákon upravuje nájom poľnohospodárskej pôdy?", "sk-agricultural-land-lease-act"],
          ["Môžu si mladí poľnohospodári prenajať pôdu od fondu?", "sk-land-fund-special-lease-regulation"],
          ["Čo treba k žiadosti o osobitný nájom?", "sk-land-fund-special-lease-regulation", "howToAccess"],
        ],
      },
    ],
  },
  {
    slug: "zacat-v-polnohospodarstve",
    title: "Začať v poľnohospodárstve",
    hint: "Podpora, výzvy a poradenstvo",
    about: "Podpora príjmu pre mladých poľnohospodárov, projektové výzvy, vzdelávanie a poradenstvo pre začínajúcich.",
    stretches: [
      {
        ask: [
          ["Aké priame podpory existujú pre mladých poľnohospodárov?", "sk-direct-payments"],
          ["Kde nájdem projektové výzvy?", "sk-cap-project-calls"],
          ["Aké poradenstvo je určené začínajúcim poľnohospodárom?", "sk-new-entrant-advisory-catalogue"],
          ["Kde sa dá vzdelávať?", "sk-lifelong-agricultural-training"],
          ["Ako nájdem svoju regionálnu komoru?", "sk-regional-agricultural-chambers"],
        ],
      },
    ],
  },
]);
