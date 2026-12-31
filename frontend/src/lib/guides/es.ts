/** Spain's pages for handing a farm over or taking it on: the questions, and the words around them. */
import { reader, type Guide, type Item, type Page } from "../handover.ts";

const { territory, regions, ask, unreviewed } = reader("ES");

const leases = [
  ask("¿Se puede heredar un arrendamiento rústico?", "es-arrendamiento-rustico-fallecimiento", ["notes", "Los contratos"]),
  ask("¿Puedo ceder un arrendamiento rústico a mi hijo o cónyuge?", "es-arrendamiento-rustico-fallecimiento", undefined, "howToAccess"),
];
const leasedSold = [
  ask("Si la finca arrendada cambia de dueño, ¿sigue el arrendamiento?", "es-arrendamiento-venta-finca"),
  ask("¿Puede el arrendatario comprar antes la finca?", "es-arrendamiento-venta-finca", ["notes", "No hay tanteo"], "howToAccess"),
];

const livestock = [
  ask("¿Qué plazo hay para comunicar un cambio en el REGA?", "es-rega-cambios-datos", ["notes", "El artículo 4 no describe"]),
  ask("¿Qué pasa si la explotación ganadera se queda sin actividad?", "es-rega-inactividad-baja", ["notes", "La baja"]),
  ask("¿Cuándo hay que declarar el censo de animales?", "es-rega-censo-anual", ["notes", "No se aplica"]),
];

const hives = [
  ask("¿Dónde se registra una explotación apícola?", "es-apicultura-registro"),
  ask("¿Qué plazo hay para comunicar un cambio en las colmenas registradas?", "es-apicultura-cambios", ["notes", "El decreto"]),
  ask("¿Qué libro y qué censo hay que llevar?", "es-apicultura-libro-censo", ["notes", "El libro"]),
  ask("¿Qué hay que avisar para llevar las colmenas a otra comunidad?", "es-apicultura-trashumancia", ["notes", "Solo pueden"]),
];

const entitlements = [
  ask("¿Se pueden heredar los derechos de la PAC?", "es-derechos-pac-herencia", ["notes", "Cobrar las ayudas"]),
  ask("¿Hasta cuándo se comunica el cambio de derechos?", "es-derechos-pac-herencia", undefined, "howToAccess"),
  ask("¿Hay peaje al traspasar derechos de la PAC?", "es-derechos-pac-retencion", ["howToAccess", "Entre las excepciones"]),
];
const holdingPayments = [
  ask("¿Quién cobra la PAC si la explotación cambia de manos a mitad de campaña?", "es-pac-cambio-titular-solicitud-unica", [
    "notes",
    "La norma",
  ]),
  ask("¿Qué hay que cumplir para cobrar la PAC al recibir una explotación?", "es-pac-agricultor-activo", ["howToAccess", "El requisito"]),
  ask("¿Cuándo se da por cumplido el requisito de agricultor activo?", "es-pac-agricultor-activo", undefined, "howToAccess"),
  ask("¿Qué se pide a quien empieza en la agricultura?", "es-pac-agricultor-activo", undefined, "notes"),
];

const water = [
  ask("¿Qué plazo hay para cambiar el titular de una concesión de riego?", "es-cambio-titular-concesion-agua", [
    "notes",
    "Para la transmisión",
  ]),
  ask("¿La concesión de riego va con la tierra?", "es-concesion-riego-tierras", ["notes", "Quedan aparte"]),
];
const irrigators = [
  ask("¿Qué pasa en la comunidad de regantes al cambiar el titular?", "es-comunidad-regantes-cambio-titular", [
    "howToAccess",
    "Las normas",
  ]),
  ask("¿Qué pasa con las deudas de riego si la finca cambia de dueño?", "es-comunidad-regantes-cambio-titular", undefined, "notes"),
];

const definition = [
  ask("¿Hasta qué edad se es joven agricultor?", "es-joven-agricultor-definicion", ["notes", "La ley"]),
  ask("¿Cómo se acredita la formación?", "es-joven-agricultor-definicion", undefined, "howToAccess"),
];
/** One question per region: who can apply for its first-installation aid. */
const regionalAid = (
  [
    ["Andalucía", "andalucia-establecimiento-jovenes-agricultores"],
    ["Aragón", "aragon-establecimiento-jovenes-agricultores"],
    ["Asturias", "asturias-establecimiento-jovenes-nuevos-agricultores"],
    ["Cantabria", "cantabria-establecimiento-jovenes-nuevos-agricultores"],
    ["Castilla-La Mancha", "clm-establecimiento-jovenes-agricultores"],
    ["Castilla y León", "castilla-y-leon-establecimiento-jovenes-agricultores"],
    ["Cataluña", "cataluna-primera-instalacion-jovenes-agricultores"],
    ["la Comunidad de Madrid", "madrid-incorporacion-jovenes-agricultores"],
    ["la Comunitat Valenciana", "comunitat-valenciana-establecimiento-jovenes-nuevos-agricultores"],
    ["Extremadura", "extremadura-establecimiento-jovenes-agricultores"],
    ["Galicia", "galicia-establecimiento-jovenes-agricultores"],
    ["La Rioja", "la-rioja-establecimiento-jovenes-agricultores"],
    ["Navarra", "navarra-establecimiento-jovenes-profesionales"],
    ["la Región de Murcia", "murcia-creacion-empresas-jovenes-agricultores"],
    ["Álava", "araba-alava-establecimiento-jovenes-agricultores"],
    ["Bizkaia", "bizkaia-establecimiento-jovenes-agricultores"],
    ["Gipuzkoa", "gipuzkoa-gaztenek-establecimiento-jovenes"],
  ] as const
).map(([where, id]): Item => ask(`¿Quién puede pedir la ayuda de instalación en ${where}?`, id, undefined, "whoCanUseIt"));

/** Territorial examples: each question names the area where the recorded service applies. */
const findingSuccessor = [
  ask("¿Quién acompaña la búsqueda de relevo en Navarra?", "navarra-lurberri-intermediacion-relevo"),
  ask("¿Qué red acompaña la transmisión en el Alt Pirineu i Aran?", "cataluna-taula-relleu-agrari-pirineu"),
];

const retirement = [
  ask("¿Puedo jubilarme y seguir trabajando en la explotación?", "es-jubilacion-ingresos-por-cuenta-propia", ["notes", "Es una regla"]),
  ask("¿Qué es la jubilación activa?", "es-jubilacion-activa", ["notes", "No cuentan"]),
];
const leaving = [
  ask("¿Qué plazo hay para darse de baja como autónomo agrario?", "es-baja-autonomo-agrario", ["howToAccess", "Quien sigue"]),
  ask("¿Hay prestación si cierro la explotación?", "es-cese-actividad-agrario"),
  ask("¿Qué requisitos pide la prestación por cese de actividad?", "es-cese-actividad-agrario", undefined, "howToAccess"),
];

const shared = [
  ask("¿Quién puede constituir una titularidad compartida?", "es-titularidad-compartida-requisitos", ["notes", "No cambia"]),
  ask("¿Cómo se inscribe?", "es-titularidad-compartida-requisitos", undefined, "howToAccess"),
  ask("¿Cómo se cobran las ayudas?", "es-titularidad-compartida-ayudas"),
  ask("¿Cuándo se extingue la titularidad compartida?", "es-titularidad-compartida-extincion", ["howToAccess", "Si no es"]),
];

const pages: Page[] = [
  {
    slug: "heredar-tierras-arrendadas",
    linkText: "Heredar o traspasar tierras arrendadas",
    hint: "Fallecimiento, cesión y venta",
    metaTitle: "Heredar o traspasar tierras arrendadas en España",
    title: "Heredar o traspasar tierras arrendadas",
    description: "Qué pasa con un arrendamiento rústico al morir el arrendatario, al cederlo a un hijo o al venderse la finca, con plazos.",
    lead: "Recibir una explotación no da por sí solo las tierras que tenía arrendadas. Cambia mucho según quién muera o ceda: el arrendatario o el dueño.",
    groups: [
      { id: "arrendatario", title: "Cuando cambia el arrendatario", items: leases },
      { id: "propietario", title: "Cuando cambia el dueño", items: leasedSold },
    ],
    related: ["herencia-derechos-pac", "cambio-titular-concesion-riego"],
    pending: [],
    missing: "La herencia de las tierras en propiedad y los derechos civiles forales no se han revisado.",
  },
  {
    slug: "cambio-titular-explotacion-ganadera",
    linkText: "Cambio de titular de una explotación ganadera",
    hint: "REGA, plazos y censo",
    metaTitle: "Cambio de titular de una explotación ganadera",
    title: "Cambiar el titular de una explotación ganadera",
    description: "Plazo para comunicar cambios al registro ganadero (REGA), censo anual y baja de una explotación sin actividad.",
    lead: "El registro ganadero es autonómico, con un plazo máximo común. Cómo se tramita el cambio de titular lo decide cada comunidad.",
    groups: [{ id: "preguntas", items: livestock }],
    related: ["traspasar-explotacion-apicola", "herencia-derechos-pac"],
    pending: [],
    missing: "No se han revisado las obligaciones sanitarias, la identificación de los animales ni las guías de movimiento.",
  },
  {
    slug: "traspasar-explotacion-apicola",
    linkText: "Traspasar o heredar colmenas",
    hint: "Registro, libro y trashumancia",
    metaTitle: "Traspasar o heredar colmenas: registro apícola",
    title: "Traspasar o heredar una explotación apícola",
    description:
      "Registro de colmenas, plazo para comunicar cambios, libro de explotación, censo y trashumancia al asumir una explotación apícola.",
    lead: "Las colmenas se inscriben en el registro ganadero (REGA) y tienen reglas propias de registro, censo y movimiento. La norma estatal leída no describe cómo cambian de titular.",
    groups: [{ id: "preguntas", items: hives }],
    related: ["cambio-titular-explotacion-ganadera", "ayudas-jovenes-agricultores"],
    pending: [],
    missing: "No se han revisado las obligaciones sanitarias ni las distancias o normas propias de cada comunidad.",
  },
  {
    slug: "herencia-derechos-pac",
    linkText: "Heredar o traspasar derechos de la PAC",
    hint: "Herencia, plazos y peaje",
    metaTitle: "Herencia de derechos de la PAC y cambio de titular",
    title: "Heredar o traspasar derechos de la PAC",
    description: "Herencia de derechos PAC, plazo para comunicarlo, peaje del 30 % y quién cobra si la explotación cambia de manos.",
    lead: "Los derechos de ayuda y la solicitud de cada año se traspasan por separado, y tienen plazos distintos. Son las reglas del periodo actual de la PAC.",
    groups: [
      { id: "derechos", title: "Los derechos de ayuda", items: entitlements },
      { id: "cobro", title: "Cobrar la ayuda", items: holdingPayments },
    ],
    related: ["ayudas-jovenes-agricultores", "jubilacion-agricultor"],
    pending: [],
    missing: "No se han revisado los ecorregímenes, las ayudas asociadas ni los trámites de cada comunidad.",
  },
  {
    slug: "cambio-titular-concesion-riego",
    linkText: "Cambiar el titular de una concesión de riego",
    hint: "Concesión de agua y regantes",
    metaTitle: "Cambio de titular de una concesión de riego",
    title: "Cambiar el titular de una concesión de riego",
    description: "Plazos para inscribir al nuevo titular de una concesión de agua y qué pasa en la comunidad de regantes.",
    lead: "La concesión de agua y la participación en la comunidad de regantes son dos cosas distintas.",
    groups: [
      { id: "concesion", title: "La concesión de agua", items: water },
      { id: "regantes", title: "La comunidad de regantes", items: irrigators },
    ],
    related: ["heredar-tierras-arrendadas"],
    pending: [],
    missing: "No se han revisado los pozos, las aguas privadas ni las cuencas de cada comunidad.",
  },
  {
    slug: "ayudas-jovenes-agricultores",
    linkText: "Ayudas a jóvenes agricultores",
    hint: "Primera instalación: edad, formación y ayudas por comunidad",
    metaTitle: "Ayudas a jóvenes agricultores: requisitos",
    title: "Ayudas a jóvenes agricultores y requisitos para incorporarse",
    description: "Edad y formación de joven agricultor y quién puede pedir la ayuda de instalación en cada comunidad autónoma.",
    lead: "La ayuda para instalarse la convoca cada comunidad. Cada respuesta resume las condiciones principales de quien solicita: las bases tienen más. Que la ayuda exista no significa que la convocatoria esté abierta.",
    groups: [
      { id: "estatal", title: "Requisitos generales de la PAC", items: definition },
      { id: "autonomico", title: "Ayudas de primera instalación por comunidad", items: regionalAid, byRegion: true },
    ],
    related: ["herencia-derechos-pac", "titularidad-compartida"],
    pending: unreviewed(regions, regionalAid),
  },
  {
    slug: "jubilacion-agricultor",
    linkText: "Jubilación y cese de actividad",
    hint: "Pensión, baja y prestación",
    metaTitle: "Jubilación de agricultores y cese de actividad",
    title: "Jubilarse o dejar la explotación",
    description:
      "Cobrar la pensión y seguir trabajando, jubilación activa, baja en la Seguridad Social y cese de actividad del autónomo agrario.",
    lead: "Jubilarse, darse de baja y traspasar la explotación son cosas distintas y tienen plazos propios.",
    groups: [
      { id: "continuidad", title: "Ejemplos territoriales de apoyo al relevo", items: findingSuccessor, byRegion: true },
      { id: "jubilacion", title: "Jubilación", items: retirement },
      { id: "cese", title: "Dejar la actividad", items: leaving },
    ],
    related: ["herencia-derechos-pac", "heredar-tierras-arrendadas"],
    pending: [],
    missing: "La edad, la cotización mínima y la cuantía de la pensión no se han revisado.",
  },
  {
    slug: "titularidad-compartida",
    linkText: "Explotación de titularidad compartida",
    hint: "Requisitos, registro y ayudas",
    metaTitle: "Titularidad compartida: requisitos y ayudas",
    title: "Explotación agraria de titularidad compartida",
    description: "Quién puede constituir una titularidad compartida, cómo se inscribe, cómo se cobran las ayudas y cuándo termina.",
    lead: "Es una forma de gestionar la explotación en pareja. No cambia por sí sola de quién son las tierras ni la herencia.",
    groups: [{ id: "preguntas", items: shared }],
    related: ["ayudas-jovenes-agricultores", "jubilacion-agricultor"],
    pending: [],
    missing: "La fiscalidad y las reglas de cada registro autonómico no se han revisado.",
  },
];

export const spainGuide: Guide = {
  country: "ES",
  language: "es",
  officialName: territory.data.officialName,
  pages,
  words: {
    sectionTitle: "Traspasar o heredar una explotación",
    navLabel: "Traspasar o heredar",
    regionsNav: "Por comunidad",
    nationalNav: "Ámbito estatal",
    askBefore: "Para preguntar está",
    askAfter: ", que figura en los",
    askLink: "recursos de ámbito estatal",
    notCovered:
      "No cubrimos precios, impuestos ni compradores, la herencia de las tierras en propiedad ni los derechos civiles forales. Los trámites propios de cada comunidad no están revisados: que algo falte no significa que no haya normas.",
    openLine: "Abre cada pregunta para consultar su ficha y las fuentes originales.",
    pendingSummary: "Territorios sin información en esta página",
    pendingNote: "Que falten aquí no significa que no tengan ayudas o trámites.",
    uncoveredTitle: "Lo que no cubrimos",
    related: "Relacionado",
    everything: "Todos los trámites de traspaso",
    recordQuestions: "Preguntas relacionadas",
    source: "Fuente",
    readOn: "Leída el",
  },
};
