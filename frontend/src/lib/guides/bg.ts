/** The questions for BG: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const bgGuide = build("BG", "bg", [
  {
    slug: "prehvarlyane-i-zapochvane-na-stopanstvo",
    title: "Прехвърляне и започване на стопанство",
    hint: "Заявления за подпомагане и стартова помощ",
    about: "Какво става със заявлението за подпомагане при прехвърляне на стопанство и каква стартова помощ има за млади и нови стопани.",
    stretches: [
      {
        title: "Прехвърляне",
        ask: [
          ["Какво става със заявлението за подпомагане, ако стопанството се прехвърли?", "bg-farm-transfer-support-applications"],
          ["Как се заявява прехвърлянето?", "bg-farm-transfer-support-applications", "howToAccess"],
        ],
      },
      {
        title: "Започване",
        ask: [
          ["Каква стартова помощ има за млади земеделски стопани?", "bg-young-farmer-startup-support"],
          ["Има ли стартова помощ за нови стопани?", "bg-new-farmer-startup-support"],
          ["Как се получава регистрационен номер за електронните услуги?", "bg-electronic-services-registration"],
          ["Има ли консултации за отделното стопанство?", "bg-individual-farm-advisory-services"],
        ],
      },
    ],
  },
]);
