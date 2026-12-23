/** The questions for PL: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const plGuide = build("PL", "pl", [
  {
    slug: "przekazanie-i-nabycie-gospodarstwa",
    title: "Przekazanie i nabycie gospodarstwa",
    hint: "Płatności, pierwokup i podatek",
    about: "Co z płatnościami ARiMR po przekazaniu gospodarstwa, kto ma prawo pierwokupu ziemi i kiedy nabycie jest zwolnione z podatku.",
    stretches: [
      {
        title: "Przekazanie i sprzedaż",
        ask: [
          ["Gdzie sprawdzić, co z płatnościami ARiMR po przekazaniu gospodarstwa?", "pl-arimr-przekazanie-gospodarstwa-platnosci"],
          ["Kto ma prawo pierwokupu ziemi rolnej?", "pl-kowr-prawo-pierwokupu"],
          ["Jak przebiega sprzedaż objęta prawem pierwokupu?", "pl-kowr-prawo-pierwokupu", "howToAccess"],
        ],
      },
      {
        title: "Spadek i darowizna",
        ask: [
          ["Czy nabycie ziemi rolnej jest zwolnione z podatku od spadków i darowizn?", "pl-podatek-spadki-darowizny-ziemia-rolna"],
          ["Kto może skorzystać ze zwolnienia?", "pl-podatek-spadki-darowizny-ziemia-rolna", "whoCanUseIt"],
        ],
      },
    ],
  },
  {
    slug: "start-w-rolnictwie",
    title: "Start w rolnictwie",
    hint: "Premia, ziemia z zasobu państwa i doradztwo",
    about: "Wysokość premii dla młodych rolników, warunki naboru, dzierżawa ziemi z zasobu Skarbu Państwa i doradztwo rolnicze.",
    stretches: [
      {
        ask: [
          ["Ile wynosi premia dla młodych rolników?", "pl-arimr-premie-dla-mlodych-rolnikow"],
          ["Kto mógł wnioskować o premię w naborze 2026?", "pl-arimr-premie-dla-mlodych-rolnikow", "whoCanUseIt"],
          ["Jak kupić lub wydzierżawić ziemię z zasobu państwa?", "pl-kowr-sprzedaz-dzierzawa-ziemi"],
          ["Kto może wziąć udział w przetargu?", "pl-kowr-sprzedaz-dzierzawa-ziemi", "whoCanUseIt"],
          ["Jakie wsparcie przewidziano dla małych gospodarstw?", "pl-arimr-rozwoj-malych-gospodarstw"],
          ["Gdzie szukać doradztwa rolniczego?", "pl-odr-doradztwo-rolnicze"],
        ],
      },
    ],
  },
]);
