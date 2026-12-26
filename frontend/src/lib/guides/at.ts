/** The questions for AT: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const atGuide = build("AT", "de", [
  {
    slug: "hof-uebergeben-uebernehmen",
    title: "Hof übergeben und übernehmen",
    hint: "Sozialversicherung, Grunderwerbsteuer und Anerbengesetz",
    about:
      "Meldepflichten bei der SVS, Grunderwerbsteuer in der Familie und was das Anerbengesetz regelt, wenn ein Hof übergeben oder vererbt wird.",
    stretches: [
      {
        title: "Die Übergabe",
        ask: [
          ["Wann muss ich mich bei der Hofübergabe bei der SVS melden?", "at-svs-hofuebergabe", "howToAccess"],
          ["Wo finde ich Broschüren und Hilfe zur Hofübernahme?", "at-hofuebernahme-im-fokus"],
        ],
      },
      {
        title: "Steuer und Erbe",
        ask: [
          ["Wie hoch ist die Grunderwerbsteuer in der Familie?", "at-grunderwerbsteuer-landwirtschaft-familienverband"],
          ["Wer gehört zum begünstigten Familienverband?", "at-grunderwerbsteuer-landwirtschaft-familienverband", "whoCanUseIt"],
          ["Bis wann ist der Erwerb dem Finanzamt anzuzeigen?", "at-grunderwerbsteuer-landwirtschaft-familienverband", "howToAccess"],
          ["Wer bekommt den Erbhof, wenn es mehrere Erben gibt?", "at-anerbengesetz"],
          ["Wo gilt das Anerbengesetz?", "at-anerbengesetz", "whoCanUseIt"],
        ],
      },
    ],
  },
  {
    slug: "foerderung-junglandwirte",
    title: "Förderung für Junglandwirtinnen und Junglandwirte",
    hint: "Niederlassungsprämie, Direktzahlung und Zinsenzuschuss",
    about:
      "Höhe der Niederlassungsprämie, Voraussetzungen, Antragsfristen, Zahlung für Junglandwirte und Zinsenzuschuss für verschuldete Betriebe.",
    stretches: [
      {
        title: "Erste Niederlassung",
        ask: [
          ["Wie hoch ist die Prämie für die erste Niederlassung?", "at-niederlassung-junglandwirte"],
          ["Wer kann die Niederlassungsprämie beantragen?", "at-niederlassung-junglandwirte", "whoCanUseIt"],
          ["Bis wann ist der Antrag zu stellen?", "at-niederlassung-junglandwirte", "howToAccess"],
        ],
      },
      {
        title: "Weitere Förderungen",
        ask: [
          ["Wie hoch ist die Zahlung für Junglandwirte?", "at-zahlung-junglandwirte"],
          ["Bis wann muss der erste Antrag auf die Zahlung gestellt werden?", "at-zahlung-junglandwirte", "howToAccess"],
          ["Gibt es Hilfe, wenn der übernommene Hof verschuldet ist?", "at-konsolidierung-junglandwirte"],
          ["Was wird beim Einstieg in die Bienenhaltung gefördert?", "at-imkerei-neueinstieg"],
        ],
      },
    ],
  },
]);
