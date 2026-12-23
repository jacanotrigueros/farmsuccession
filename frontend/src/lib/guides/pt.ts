/** The questions for PT: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const ptGuide = build("PT", "pt", [
  {
    slug: "apoios-jovens-agricultores",
    title: "Apoios à instalação de jovens agricultores",
    hint: "Prémio, investimento e acompanhamento",
    about: "Valor do prémio de instalação, quem o pode pedir, acompanhamento técnico e o que muda nos Açores e na Madeira.",
    stretches: [
      {
        title: "Primeira instalação no Continente",
        ask: [
          ["Qual é o valor do prémio de instalação?", "pt-premio-instalacao-jovens"],
          ["Quem pode pedir o prémio?", "pt-premio-instalacao-jovens", "whoCanUseIt"],
          ["O que é preciso antes de apresentar a candidatura?", "pt-premio-instalacao-jovens", "howToAccess"],
          ["Que investimentos são apoiados?", "pt-investimento-produtivo-jovens-agricultores"],
          ["O acompanhamento técnico tem custos para o jovem agricultor?", "pt-acompanhamento-tecnico-jovens"],
          ["Quem ajuda a preparar a candidatura?", "pt-ajap-jovem-agricultor"],
        ],
      },
      {
        title: "Outros apoios e estatutos",
        ask: [
          ["Que apoio existe para novos produtores pecuários?", "pt-novos-produtores-pecuarios-2026"],
          ["O que é o estatuto de Jovem Empresário Rural?", "pt-estatuto-jovem-empresario-rural"],
        ],
      },
      {
        title: "Açores e Madeira",
        perRegion: "Quem pode pedir o apoio à instalação? ({place})",
        records: [
          ["Açores", "acores-e71-instalacao-jovens-agricultores"],
          ["Madeira", "madeira-premio-instalacao-jovens-agricultores"],
        ],
      },
    ],
  },
  {
    slug: "terras-para-comecar",
    title: "Terras para começar na agricultura",
    hint: "Banco e Bolsa de Terras",
    about: "O que aconteceu à Bolsa Nacional de Terras e onde está a legislação dos apoios do PEPAC no Continente.",
    stretches: [
      {
        ask: [
          ["O que aconteceu à Bolsa Nacional de Terras?", "pt-bolsa-nacional-terras"],
          ["Já é possível usar o novo Banco e Bolsa de Terras?", "pt-bolsa-nacional-terras", "notes"],
          ["Onde está a legislação dos apoios do PEPAC?", "pt-pepac-portarias-intervencao"],
        ],
      },
    ],
  },
]);
