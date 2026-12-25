/** The questions for IT: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const itGuide = build("IT", "it", [
  {
    slug: "comprare-terra-o-subentrare",
    title: "Comprare terra o subentrare in un’azienda agricola",
    hint: "Banca delle terre, mutui e subentro",
    about:
      "Come si comprano i terreni della Banca nazionale delle Terre Agricole e quali finanziamenti ISMEA aiutano a subentrare in un’azienda.",
    stretches: [
      {
        title: "Terra",
        ask: [
          ["Che cos’è la Banca nazionale delle Terre Agricole?", "it-banca-terre-agricole"],
          ["Chi può comprare i terreni?", "it-banca-terre-agricole", "whoCanUseIt"],
          ["Come si presenta un’offerta?", "it-banca-terre-agricole", "howToAccess"],
          ["Generazione Terra finanzia l’acquisto della terra?", "it-generazione-terra"],
          ["Chi può chiedere Generazione Terra?", "it-generazione-terra", "whoCanUseIt"],
        ],
      },
      {
        title: "Subentro",
        ask: [
          ["Quali aiuti offre Più Impresa per il subentro?", "it-piu-impresa"],
          ["Chi può chiedere Più Impresa?", "it-piu-impresa", "whoCanUseIt"],
          ["Chi aiuta con gli adempimenti per avviare l’impresa?", "it-cia-adempimenti-avvio-impresa-agricola"],
        ],
      },
    ],
  },
  {
    slug: "primo-insediamento-giovani-agricoltori",
    title: "Primo insediamento dei giovani agricoltori",
    hint: "Legge 36/2024 e premi regionali",
    about:
      "Che cosa prevede la legge 36/2024 per i giovani in agricoltura e chi può chiedere il premio di primo insediamento in ogni regione documentata.",
    stretches: [
      {
        title: "Regole nazionali",
        ask: [
          ["Che cosa prevede la legge 36/2024?", "it-legge-36-2024"],
          ["Come si accede al regime fiscale e ai programmi del Fondo?", "it-legge-36-2024", "howToAccess"],
          ["Dove trovo un tutor?", "it-coldiretti-giovani-impresa-tutor"],
        ],
      },
      {
        title: "Premio di primo insediamento per regione",
        perRegion: "Chi può chiedere il premio di primo insediamento? ({place})",
        records: [
          ["Abruzzo", "abruzzo-sre01-insediamento-giovani"],
          ["Basilicata", "basilicata-insediamento-giovani-agricoltori"],
          ["Calabria", "calabria-insediamento-giovani-agricoltori"],
          ["Campania", "campania-insediamento-giovani-agricoltori"],
          ["Emilia-Romagna", "emilia-romagna-sre01-insediamento-giovani"],
          ["Friuli-Venezia Giulia", "friuli-venezia-giulia-insediamento-giovani-agricoltori"],
          ["Liguria", "liguria-insediamento-giovani-agricoltori"],
          ["Lombardia", "lombardia-insediamento-giovani-agricoltori"],
          ["Marche", "marche-insediamento-giovani-agricoltori"],
          ["Molise", "molise-pacchetto-giovani-insediamento"],
          ["Piemonte", "piemonte-sre01-insediamento-giovani-2026"],
          ["Bolzano", "bolzano-contributo-insediamento-giovani"],
          ["Trento", "trento-sostegno-insediamento-giovani"],
          ["Puglia", "puglia-insediamento-giovani-agricoltori"],
          ["Sardegna", "sardegna-insediamento-giovani-agricoltori"],
          ["Sicilia", "sicilia-sre01-insediamento-giovani"],
          ["Toscana", "toscana-sre01-insediamento-giovani"],
          ["Umbria", "umbria-insediamento-giovani-agricoltori"],
          ["Valle d’Aosta", "valle-d-aosta-insediamento-giovani-agricoltori"],
          ["Veneto", "veneto-sre01-insediamento-giovani"],
        ],
      },
    ],
  },
]);
