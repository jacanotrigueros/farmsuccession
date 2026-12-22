/**
 * The comparison of two ways of leaving a farm, as a page shows it: its words and its shape.
 *
 * The words live here and not in `words.ts` on purpose. They belong to this one section, a language is
 * added by writing its block here, and a section with no words in a country's language is refused at build
 * time rather than shown in another one (the same rule `asLanguage` applies to the rest of the site).
 *
 * Nothing here decides what is true. The statements, their conditions and their quotes are the data's, and
 * this module only places them: a cell that is not verified shows the label of its state and nothing the
 * data did not say.
 */
import type {
  EvidenceRef,
  EvidenceState,
  ExitComparison,
  ExitDimension,
  ExitSource,
  ExitStatement,
  StatementKind,
} from "../../../src/types/exit-comparison.ts";

export type ExitWords = {
  title: string;
  navLabel: string;
  lead: string;
  notAdvice: string;
  rowsNav: string;
  draftNotice: string;
  columns: Record<"SELL" | "CONTINUITY", { title: string; summary: string }>;
  rows: Record<ExitDimension, string>;
  kinds: Record<StatementKind, string>;
  states: Record<Exclude<EvidenceState, "VERIFIED">, string>;
  appliesTo: string;
  regime: string;
  condition: string;
  evidence: string;
  openAt: string;
  consultedOn: string;
  updatedOn: string;
  limitsTitle: string;
  limitsLead: string;
  sourcesTitle: string;
  sourcesLead: string;
  basedOn: string;
  informational: string;
  notOfficial: string;
  external: string;
};

const SPANISH: ExitWords = {
  title: "Vender la explotación o planificar su continuidad",
  navLabel: "Vender o dar continuidad",
  lead: "Lo que dicen los textos oficiales sobre las dos vías más habituales para dejar una explotación, una al lado de la otra y con la cita que respalda cada afirmación.",
  notAdvice:
    "Es una lectura de fuentes públicas, no un consejo: no recomienda una vía, no calcula impuestos ni dice qué le conviene a su explotación. Una venta también puede ser el medio de un traspaso planificado; aquí se separan solo para poder leer los textos.",
  rowsNav: "Preguntas de la comparativa",
  draftNotice: "Borrador interno: nadie ha revisado todavía esta comparativa y no se publica. Solo se ve en el servidor de desarrollo.",
  columns: {
    SELL: { title: "Vender la explotación", summary: "Venta de la explotación a un tercero, sin un objetivo de continuidad aparte." },
    CONTINUITY: {
      title: "Planificar la continuidad",
      summary: "Traspaso planificado de la explotación o de su actividad a un sucesor, por los medios que el derecho permite.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Qué se transmite",
    RECIPIENT: "Quién puede recibirlo",
    TIMING: "Plazos y momento",
    FORMALITIES: "Trámites",
    PUBLIC_SUPPORT: "Ayudas públicas ligadas a la vía",
    TAX_ORIENTATION: "Impuestos que citan los textos",
    RISKS: "Lo que los propios textos advierten",
  },
  kinds: { ADVANTAGE: "Ventaja documentada", LIMITATION: "Limitación documentada", DISTINCTION: "Distinción" },
  states: {
    GAP: "Sin información oficial verificada",
    NOT_OPENED: "Fuente aún sin abrir: nada verificado",
    STALE: "Pendiente de una nueva lectura de la fuente",
  },
  appliesTo: "Se aplica a",
  regime: "Régimen",
  condition: "Condición",
  evidence: "Qué dice la fuente",
  openAt: "Abrir en",
  consultedOn: "Consultado el",
  updatedOn: "Última actualización del texto",
  limitsTitle: "Lo que esta comparativa no cubre",
  limitsLead: "Un resumen nacional solo es honesto si dice dónde deja de valer.",
  sourcesTitle: "Fuentes de esta comparativa",
  sourcesLead: "Cada afirmación remite a una de estas páginas oficiales, con las palabras exactas que la respaldan.",
  basedOn: "Basado en datos de",
  informational: "Texto consolidado de carácter meramente informativo, que no es la publicación oficial.",
  notOfficial:
    "Esta comparativa es un resumen propio de textos públicos: no es oficial y los organismos citados no participan en ella, ni la patrocinan ni la apoyan. Las citas literales se distinguen de nuestro resumen.",
  external: "sitio externo",
};

const WORDS: Partial<Record<string, ExitWords>> = { es: SPANISH };

/** The words of a language, or an error naming what is missing: never another language's words by default. */
export function exitWords(language: string): ExitWords {
  const found = WORDS[language];
  if (found === undefined) {
    throw new Error(
      `the exit comparison has no words in "${language}": write them in lib/exit-comparison.ts before publishing one in that language`,
    );
  }
  return found;
}

/** The two routes, in the order a reader meets them. */
export const ROUTES = ["SELL", "CONTINUITY"] as const;
export type Route = (typeof ROUTES)[number];

export type ShownStatement = ExitStatement & { sources: ShownEvidence[] };
export type ShownEvidence = Omit<EvidenceRef, "source"> & { source: ExitSource; host: string };
export type ShownCell = { state: "VERIFIED"; statements: ShownStatement[] } | { state: Exclude<EvidenceState, "VERIFIED">; statements: [] };
export type ShownRow = { key: ExitDimension; cells: Record<Route, ShownCell> };

/** The site a page lives on, which is what a reader recognises before they read its title. */
export const hostOf = (url: string): string => {
  try {
    return new URL(url).hostname.replace(/^www\./u, "");
  } catch {
    return url;
  }
};

/**
 * The rows with every reference resolved: a statement carries its evidence with the source each quote
 * comes from. The gate has already refused a dangling id, so a miss here is a bug and throws.
 */
export function shownRows(comparison: ExitComparison): ShownRow[] {
  const sources = new Map(comparison.sources.map((source) => [source.id, source]));
  const statements = new Map(comparison.statements.map((statement) => [statement.id, statement]));

  const shown = (statement: ExitStatement): ShownStatement => ({
    ...statement,
    sources: statement.evidence.map((reference) => {
      const source = sources.get(reference.source);
      if (source === undefined) throw new Error(`statement ${statement.id} cites the unknown source ${reference.source}`);
      return { ...reference, source, host: hostOf(reference.url) };
    }),
  });

  return comparison.rows.map(({ key, cells }) => {
    const cell = (route: Route): ShownCell => {
      const { evidenceState, statementIds } = cells[route];
      if (evidenceState !== "VERIFIED") return { state: evidenceState, statements: [] };
      return {
        state: "VERIFIED",
        statements: (statementIds ?? []).map((id) => {
          const statement = statements.get(id);
          if (statement === undefined) throw new Error(`${key}/${route} lists the unknown statement ${id}`);
          return shown(statement);
        }),
      };
    };
    return { key, cells: { SELL: cell("SELL"), CONTINUITY: cell("CONTINUITY") } };
  });
}

/** The public bodies the sources come from, each once, with the address of its own site for the credit line. */
export function publishersOf(comparison: ExitComparison): { name: string; home: string }[] {
  const byName = new Map<string, string>();
  for (const { publisher, url } of comparison.sources) {
    if (!byName.has(publisher)) byName.set(publisher, new URL(url).origin);
  }
  return [...byName].map(([name, home]) => ({ name, home }));
}
