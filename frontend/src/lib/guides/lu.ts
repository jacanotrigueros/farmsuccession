/** The questions for LU: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const luGuide = build("LU", "fr", [
  {
    slug: "reprendre-ou-transmettre-une-exploitation",
    title: "Reprendre ou transmettre une exploitation",
    hint: "Conseil, fermage et formation",
    about:
      "À qui s’adresser pour une reprise, où trouver le modèle de contrat de fermage et quelle formation est prévue pour la première installation.",
    stretches: [
      {
        title: "Conseil et fermage",
        ask: [
          ["À qui s’adresser pour créer, reprendre ou transmettre une exploitation ?", "lu-installation-transmission"],
          ["Qui conseille sur les aspects juridiques et fiscaux ?", "lu-centrale-paysanne-conseil"],
          ["Où trouver un modèle de contrat de fermage ?", "lu-baux-ruraux"],
        ],
      },
      {
        title: "Première installation",
        ask: [
          ["Existe-t-il une prime d’installation ?", "lu-prime-installation-jeunes-agriculteurs"],
          ["Qui peut demander la prime d’installation ?", "lu-prime-installation-jeunes-agriculteurs", "whoCanUseIt"],
          ["Quelle formation prépare à la première installation ?", "lu-gestion-entreprise-premiere-installation"],
          ["Les modules de conseil sont-ils remboursés ?", "lu-modules-conseil"],
        ],
      },
    ],
  },
]);
