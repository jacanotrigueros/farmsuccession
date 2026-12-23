/** The questions for FR: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const frGuide = build("FR", "fr", [
  {
    slug: "transmettre-ou-reprendre-une-ferme",
    title: "Transmettre ou reprendre une ferme",
    hint: "Annonces, répertoire et guides",
    about: "Où déposer une annonce, comment trouver un repreneur ou une ferme et quels guides aident à préparer une transmission agricole.",
    stretches: [
      {
        title: "Trouver un repreneur ou une ferme",
        ask: [
          ["Où déposer une annonce de cession ?", "fr-service-public-annonce-cession-rdi"],
          ["Où trouver des terres ou une ferme à reprendre ?", "fr-objectif-terres"],
          ["Comment publier une annonce ou demander un accompagnement ?", "fr-objectif-terres", "howToAccess"],
          ["Une foncière peut-elle acheter les terres et me les louer ?", "fr-feve-portage-foncier"],
          ["Qui peut demander ce portage foncier ?", "fr-feve-portage-foncier", "whoCanUseIt"],
        ],
      },
      {
        title: "Préparer la transmission",
        ask: [
          ["Qu’est-ce que le programme AITA ?", "fr-aita"],
          ["Qu’est-ce qui change au 1er janvier 2027 ?", "fr-france-services-agriculture", "howToAccess"],
          ["Existe-t-il un guide pour transmettre un élevage caprin ?", "fr-transmettre-elevage-caprin"],
        ],
      },
    ],
  },
  {
    slug: "aides-installation-agricole",
    title: "Aides à l’installation en agriculture",
    hint: "Prêts, cotisations et dotation par région",
    about: "Prêts garantis, exonération de cotisations MSA et conditions de la dotation à l’installation dans les régions documentées.",
    stretches: [
      {
        title: "Aides nationales",
        ask: [
          ["Quels prêts l’État garantit-il ?", "fr-inaf-garantie-prets-agricoles"],
          ["Où déposer la demande de prêt ?", "fr-inaf-garantie-prets-agricoles", "howToAccess"],
          ["Un jeune agriculteur paie-t-il moins de cotisations ?", "fr-msa-exoneration-jeune-agriculteur"],
          ["Qui peut bénéficier de l’exonération MSA ?", "fr-msa-exoneration-jeune-agriculteur", "whoCanUseIt"],
          ["Où chercher une aide selon mon département ?", "fr-aides-agri", "howToAccess"],
        ],
      },
      {
        title: "Aides à l’installation par région",
        perRegion: "Qui peut demander l’aide à l’installation ? ({place})",
        records: [
          ["Bourgogne-Franche-Comté", "bourgogne-franche-comte-dja"],
          ["Bretagne", "bretagne-agri-install"],
          ["Grand Est", "grand-est-aide-installation-nouvel-agriculteur"],
          ["Guadeloupe", "guadeloupe-feader-aide-installation"],
          ["Guyane", "guyane-feader-aide-installation"],
          ["Martinique", "martinique-feader-aide-demarrage"],
          ["Mayotte", "mayotte-feader-installation-jeune-agriculteur"],
          ["Nouvelle-Aquitaine", "nouvelle-aquitaine-dnja"],
          ["Occitanie", "occitanie-dja"],
          ["Pays de la Loire", "pays-de-la-loire-dotation-jeunes-agriculteurs"],
          ["Provence-Alpes-Côte d’Azur", "provence-alpes-cote-d-azur-aide-installation"],
        ],
      },
    ],
  },
]);
