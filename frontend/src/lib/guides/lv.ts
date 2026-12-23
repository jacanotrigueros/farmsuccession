/** The questions for LV: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const lvGuide = build("LV", "lv", [
  {
    slug: "saimniecibas-nodosana-un-mantosana",
    title: "Saimniecības nodošana un mantošana",
    hint: "Īpašnieka maiņa, mantojums un nodoklis",
    about: "Kā reģistrē zemnieku saimniecības īpašnieka maiņu, kas notiek mantojuma gadījumā un kur skaidrots nodoklis, pārdodot zemi.",
    stretches: [
      {
        ask: [
          ["Kā reģistrē zemnieku saimniecības īpašnieka maiņu?", "lv-farm-ownership-change-registration"],
          ["Kas var vadīt saimniecību, kamēr nav mantojuma apliecības?", "lv-farm-manager-appointment"],
          ["Kur atrast mantojuma noteikumus par lauksaimniecības zemi?", "lv-civil-law-inheritance"],
          ["Kur skaidrots nodoklis, pārdodot lauksaimniecības zemi?", "lv-agricultural-land-sale-income-tax"],
          ["Kurš likums regulē lauksaimniecības zemes darījumus?", "lv-rural-land-privatisation-law"],
          ["Kas palīdz ar paaudžu nomaiņu saimniecībā?", "lv-farm-business-development-advice"],
        ],
      },
    ],
  },
  {
    slug: "zeme-un-atbalsts-jaunajiem-lauksaimniekiem",
    title: "Zeme un atbalsts jaunajiem lauksaimniekiem",
    hint: "Zemes fonds, atbalsts un aizdevumi",
    about: "Ko piedāvā Latvijas zemes fonds un kāds atbalsts un aizdevumi pieejami jaunajiem lauksaimniekiem darbības sākšanai.",
    stretches: [
      {
        title: "Zeme",
        ask: [
          ["Ko piedāvā Latvijas zemes fonds?", "lv-latvian-land-fund"],
          ["Kā piedalīties zemes nomas izsolē?", "lv-land-fund-auction-procedure", "howToAccess"],
          ["Vai var pārdot zemi un turpināt to izmantot?", "lv-land-sale-and-leaseback"],
        ],
      },
      {
        title: "Atbalsts",
        ask: [
          ["Kāds atbalsts ir uzņēmējdarbības uzsākšanai?", "lv-young-farmer-start-up-support"],
          ["Kas ir ienākumu papildatbalsts jaunajiem lauksaimniekiem?", "lv-young-farmer-complementary-income-support"],
          ["Kādi aizdevumi pieejami jaunajiem lauksaimniekiem?", "lv-rural-loans-with-capital-rebate"],
        ],
      },
    ],
  },
]);
