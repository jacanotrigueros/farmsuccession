/** The questions for DE: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const deGuide = build("DE", "de", [
  {
    slug: "hof-uebergeben-nachfolge-finden",
    title: "Hof übergeben und Nachfolge finden",
    hint: "Hofbörsen, Kosten und Seminare",
    about:
      "Wo Sie außerhalb der Familie eine Nachfolge finden, was eine Anzeige kostet und welche Seminare die Betriebsübergabe begleiten.",
    stretches: [
      {
        title: "Nachfolge oder Hof suchen",
        ask: [
          ["Wo finde ich eine Nachfolge außerhalb der Familie?", "de-hof-gesucht-gefunden"],
          ["Wo kann ich einen Hof zum Verkauf oder zur Pacht anbieten?", "de-hof-gesucht-gefunden"],
          ["Wo kann ich einen Hof zum Kauf oder zur Pacht suchen?", "de-hof-gesucht-gefunden"],
          ["Was kostet eine Anzeige für den Hof?", "de-hof-gesucht-gefunden", "notes"],
          ["Wer übernimmt Flächen und Betriebe für den Ökolandbau?", "de-bioboden"],
          ["Wo finde ich die Hofbörsen der Landgesellschaften?", "de-blg-hofstellenboersen"],
        ],
      },
      {
        title: "Die Übergabe vorbereiten",
        ask: [
          ["Welche Seminare gibt es zur Betriebsübergabe?", "de-svlfg-betriebsuebergabe"],
          ["Wer kann an den Seminaren teilnehmen?", "de-svlfg-betriebsuebergabe", "whoCanUseIt"],
          ["Welches Unterrichtsmaterial gibt es zur Hofnachfolge?", "de-fibl-erfolgreiche-hofnachfolge"],
        ],
      },
    ],
  },
  {
    slug: "foerderung-hofnachfolge-existenzgruendung",
    title: "Förderung für Hofnachfolge und Neueinstieg",
    hint: "Bürgschaft, Kredite und Beihilfen der Länder",
    about:
      "Bürgschaften, Förderkredite und Zuschüsse für Hofnachfolge und Existenzgründung und wer die Niederlassungsbeihilfe der Länder beantragen kann.",
    stretches: [
      {
        title: "Bundesweite Angebote",
        ask: [
          ["Wie hoch ist die Agrar-Bürgschaft bei einer Betriebsübernahme?", "de-agrar-buergschaft"],
          ["Wer kann eine Agrar-Bürgschaft bekommen?", "de-agrar-buergschaft", "whoCanUseIt"],
          ["Welche Kredite gibt es für Hofnachfolgerinnen?", "de-rentenbank-hofnachfolgerinnen"],
          ["Wie beantrage ich den Förderkredit?", "de-rentenbank-hofnachfolgerinnen", "howToAccess"],
          ["Gibt es einen Zuschuss zum Coaching für Frauen?", "de-svlfg-frauen-coaching"],
          ["Wo finde ich die Niederlassungsbeihilfe meines Bundeslandes?", "de-dvs-junglandwirte"],
        ],
      },
      {
        title: "Beihilfen der Länder",
        perRegion: "Wer kann die Förderung für Junglandwirte beantragen? ({place})",
        records: [
          ["Mecklenburg-Vorpommern", "mecklenburg-vorpommern-junglandwirte-zuschuss-investition"],
          ["Niedersachsen", "niedersachsen-niederlassungsbeihilfe-junglandwirte"],
          ["Rheinland-Pfalz", "rheinland-pfalz-niederlassungsbeihilfe-junglandwirte"],
          ["Saarland", "saarland-existenzgruendungsfoerderung-junglandwirte"],
          ["Sachsen", "sachsen-existenzgruendungen-hofnachfolge"],
          ["Sachsen-Anhalt", "sachsen-anhalt-niederlassungsbeihilfe-junglandwirte"],
        ],
      },
    ],
  },
]);
