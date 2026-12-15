/**
 * What the weekly watch tells the maintainer.
 *
 * The week has two readings on two days, because one reading cannot say a page changed
 * (`decisions/025`). A change is reported when a page failed on both, and new content when it was on
 * the page both days. What neither reading could check is listed to be read by hand, and is never
 * counted as verified (`decisions/007`).
 */
import type { CheckReport, CheckStatus, PlannedCheck } from "./check.ts";
import { fingerprint } from "./evidence.ts";
import { isPressing, type Overdue, type RecordFacts } from "./records.ts";

export type Reading = {
  url: string;
  status: CheckStatus;
  note: string;
  missing: string[];
  citedBy: string[];
  /** For a missing quote, the passage of the page that looks most like it. */
  passages: Record<string, string>;
  /** Dated or priced lines that were not on the page at the last report. */
  news: string[];
};

/** A full reading of the corpus, kept from the first day of the week until the second. */
export type WeekReading = { day: string; readings: Reading[] };

export type State = {
  /** Changes already reported: page address to the fingerprints of what was wrong. */
  seen: Record<string, string[]>;
  /** Pages ticked as read by hand: when, and what was being looked for. */
  handled: Record<string, { day: string; print: string }>;
  /** Pages nothing could read: since when. */
  unread: Record<string, string>;
};

export const emptyState = (): State => ({ seen: {}, handled: {}, unread: {} });

export function readingsOf(planned: readonly PlannedCheck[], reports: readonly CheckReport[]): Reading[] {
  const quotes = new Map(planned.map((check) => [check.url, check.quotes]));
  return reports.map((report) => ({
    url: report.url,
    status: report.status,
    note: report.status === "PASS" ? "" : (report.notes.at(-1) ?? ""),
    // With no quote matched either way, every recorded quote is still to be looked at.
    missing:
      report.status === "PASS"
        ? []
        : report.quotes.length > 0
          ? report.quotes.filter((match) => match.foundIn === null).map((match) => match.quote)
          : (quotes.get(report.url) ?? []),
    citedBy: report.citedBy,
    passages: {},
    news: [],
  }));
}

const daysBetween = (from: string, to: string): number => (Date.parse(to) - Date.parse(from)) / 86_400_000;

/** The first day's reading still counts for the second one only if it is from an earlier day of this week. */
export function isEarlierThisWeek(first: WeekReading, today: string): boolean {
  const age = daysBetween(first.day, today);
  return age >= 1 && age <= 5;
}

/** A change is the same one while the same quote is missing and the figures standing in its place are the same. */
const fingerprints = (reading: Reading): string[] =>
  (reading.missing.length > 0 ? reading.missing : [reading.note]).map((what) =>
    fingerprint(`${what}|${(reading.passages[what]?.match(/\d+/gu) ?? []).join(",")}`),
  );

/** How long a page read by hand is left alone, unless a record has a period close. */
export const HANDLED_DAYS = 28;

export type Week = {
  /** Failed on two days, and not reported before. */
  changed: Reading[];
  /** Failed on two days, and already reported. */
  known: Reading[];
  /** Failed once, so nothing can be said yet. */
  unconfirmed: Reading[];
  /** Could not be checked by any route. */
  manual: Reading[];
  /** Could not be checked, and was read by hand recently. */
  handled: Reading[];
  /** Pages carrying dated or priced lines that are new. */
  news: Reading[];
  passed: number;
  state: State;
};

export function judgeWeek(
  first: WeekReading | null,
  second: readonly Reading[],
  state: State,
  options: { today: string; ticked?: readonly string[]; pressing?: (reading: Reading) => boolean },
): Week {
  const { today, ticked = [], pressing = () => false } = options;
  const before = new Map((first?.readings ?? []).map((reading) => [reading.url, reading]));
  const week: Week = { changed: [], known: [], unconfirmed: [], manual: [], handled: [], news: [], passed: 0, state: emptyState() };
  for (const reading of second) {
    const earlier = before.get(reading.url);
    const reported = state.seen[reading.url] ?? [];
    // New content counts when it was there on both days: a rotating banner is not.
    const news = earlier === undefined ? reading.news : reading.news.filter((line) => earlier.news.includes(line));
    if (news.length > 0) week.news.push({ ...reading, news });

    if (reading.status === "PASS") {
      week.passed += 1;
    } else if (reading.status === "UNCHECKED") {
      // Unread is not repaired: what was reported stays reported.
      if (reported.length > 0) week.state.seen[reading.url] = reported;
      week.state.unread[reading.url] = state.unread[reading.url] ?? today;
      const print = fingerprint(reading.missing.join("|"));
      const tick = ticked.includes(reading.url) ? { day: today, print } : state.handled[reading.url];
      const still = tick !== undefined && tick.print === print && daysBetween(tick.day, today) < HANDLED_DAYS;
      if (still) week.state.handled[reading.url] = tick;
      (still && !pressing(reading) ? week.handled : week.manual).push(reading);
    } else if (earlier?.status === "FAIL") {
      const now = fingerprints(reading);
      (now.every((print) => reported.includes(print)) ? week.known : week.changed).push(reading);
      week.state.seen[reading.url] = now;
    } else {
      week.unconfirmed.push(reading);
      if (reported.length > 0) week.state.seen[reading.url] = reported;
    }
  }
  return week;
}

/** Text from a source, shown as code so that nothing in it becomes a link or a mention. */
const code = (text: string): string => `\`${text.replaceAll("`", "'").replaceAll(/\s+/gu, " ").trim()}\``;

export type ReportContext = {
  day: string;
  confirmed: boolean;
  facts: ReadonlyMap<string, RecordFacts>;
  overdue: readonly Overdue[];
  warnings?: readonly string[];
};

function recordLine(ref: string, facts: ReadonlyMap<string, RecordFacts>): string {
  const record = facts.get(ref);
  if (record === undefined) return code(ref);
  const periods = record.periods.map((period) => `${period.state}${period.closes === undefined ? "" : ` hasta ${period.closes}`}`);
  return `${code(ref)} (${record.status}${periods.length > 0 ? `; convocatorias: ${periods.join(", ")}` : ""})`;
}

/** A block to paste into an assistant, so that correcting the record starts from the evidence. */
function request(reading: Reading, day: string): string {
  const lines = [
    `Revisa estas fichas: ${reading.citedBy.join(", ")}`,
    `Fuente: ${reading.url} (leída el ${day})`,
    ...reading.missing
      .slice(0, 8)
      .flatMap((quote) => [
        `Cita que ya no aparece: ${quote}`,
        `Texto actual más parecido: ${reading.passages[quote] ?? "(sin pasaje equivalente)"}`,
      ]),
    "Abre la fuente, comprueba qué ha cambiado y actualiza solo lo que la página diga: citas, estado, plazos, importes y fecha de consulta.",
  ];
  return ["```text", ...lines.map((line) => line.replaceAll("```", "'''").replaceAll(/\s+/gu, " ")), "```"].join("\n");
}

function changedItem(reading: Reading, context: ReportContext): string {
  return [
    `- [ ] ${reading.url}`,
    "",
    ...reading.citedBy.map((ref) => `  Ficha: ${recordLine(ref, context.facts)}`),
    "",
    ...reading.missing.slice(0, 8).flatMap((quote) => {
      const now = reading.passages[quote];
      return [`  - Decía: ${code(quote)}`, `    Ahora: ${now === undefined ? "no hay ningún pasaje parecido" : code(now)}`];
    }),
    reading.missing.length === 0 ? `  Motivo: ${code(reading.note)}` : "",
    "",
    "<details><summary>Copiar para corregir la ficha</summary>",
    "",
    request(reading, context.day),
    "",
    "</details>",
  ].join("\n");
}

function manualItem(reading: Reading, context: ReportContext, since: string): string {
  return [
    `- [ ] ${reading.url}`,
    `  <details><summary>${reading.missing.length} cita(s) que buscar · sin leer desde ${since}</summary>`,
    "",
    `  Motivo: ${code(reading.note)}`,
    ...reading.missing.map((quote) => `  - ${code(quote)}`),
    "",
    ...reading.citedBy.map((ref) => `  Ficha: ${recordLine(ref, context.facts)}`),
    "  </details>",
  ].join("\n");
}

const newsItem = (reading: Reading, context: ReportContext): string =>
  [
    `- ${reading.url}`,
    ...reading.news.slice(0, 6).map((line) => `  - ${code(line)}`),
    ...(reading.news.length > 6 ? [`  - … y ${reading.news.length - 6} más`] : []),
    `  - Fichas: ${reading.citedBy.map((ref) => recordLine(ref, context.facts)).join(", ")}`,
  ].join("\n");

/** Records with a period close come first; then by address, so the order is the same every week. */
const ordered = (readings: readonly Reading[], context: ReportContext): Reading[] => {
  const rank = (reading: Reading): number => (reading.citedBy.some((ref) => isPressing(context.facts.get(ref), context.day)) ? 0 : 1);
  return readings.toSorted((a, b) => rank(a) - rank(b) || a.url.localeCompare(b.url));
};

/** More than this and the list is a sign that the filter is wrong, not that the world changed. */
const MAX_NEWS = 60;

/** The report as blocks, so it can be cut between pages when it is longer than one comment. */
/**
 * What cannot wait for Tuesday: on the first day, a page behind a record with an open or close period
 * near that failed, could not be read, or carries new lines. Provisional: nothing here is confirmed, and
 * the full report on the second day says what held. Empty when nothing is near.
 */
export function provisionalBlocks(readings: readonly Reading[], pressing: (reading: Reading) => boolean, day: string): string[] {
  const urgent = readings.filter((reading) => pressing(reading) && (reading.status !== "PASS" || reading.news.length > 0));
  if (urgent.length === 0) return [];
  const items = urgent.slice(0, 30).map((reading) => {
    const seen =
      reading.status === "PASS"
        ? `líneas nuevas con fechas o importes (${reading.news.length})`
        : reading.status === "UNCHECKED"
          ? "ninguna máquina la ha podido leer"
          : `${reading.missing.length} cita(s) no encontrada(s)`;
    return `- ${reading.url}\n  Fichas: ${reading.citedBy.map((ref) => code(ref)).join(", ")}\n  Visto hoy: ${seen}.`;
  });
  return [
    `## Aviso provisional, lunes ${day}`,
    "> ⚠️ Una sola lectura: nada de esto está confirmado. Son páginas de fichas con un plazo abierto o cercano; si el martes sigue igual, saldrá en el informe de la semana.",
    ...items,
  ];
}

export function reportBlocks(week: Week, context: ReportContext): string[] {
  const total = week.passed + week.changed.length + week.known.length + week.unconfirmed.length + week.manual.length + week.handled.length;
  const blocks = [
    `## Fuentes, semana del ${context.day}`,
    `${total} páginas: **${week.passed} comprobadas**, **${week.changed.length} cambios nuevos**, ${week.known.length} ya avisados, ${week.unconfirmed.length} sin confirmar, **${week.manual.length} para mirar a mano** y ${week.handled.length} miradas hace poco. ${context.overdue.length} plazo(s) vencido(s) en fichas, ${week.news.length} página(s) con novedades.`,
    ...(context.warnings ?? []).map((warning) => `> ⚠️ ${warning}`),
  ];
  if (!context.confirmed) blocks.push("> ⚠️ Solo hay una lectura esta semana: ningún cambio está confirmado.");
  const section = (title: string, intro: string, items: readonly string[]): void => {
    if (items.length > 0) blocks.push(`### ${title} (${items.length})`, intro, ...items);
  };
  section(
    "Cambios nuevos: corregir",
    "La cita ha faltado en dos días distintos.",
    ordered(week.changed, context).map((reading) => changedItem(reading, context)),
  );
  section(
    "Plazos vencidos según las propias fichas",
    "No depende de leer ninguna página: conviene mirar si hay prórroga o convocatoria nueva.",
    context.overdue.map((entry) => `- [ ] ${recordLine(entry.ref, context.facts)}: ${code(entry.name)} ${entry.says}.`),
  );
  section(
    "Novedades en páginas citadas",
    "Las citas pueden seguir ahí, pero han aparecido líneas con fechas, importes o documentos. Mira si hay convocatoria, prórroga o tarifa nueva. Es una pista, no un cambio confirmado.",
    ordered(week.news, context)
      .slice(0, MAX_NEWS)
      .map((reading) => newsItem(reading, context)),
  );
  section(
    "Para mirar a mano",
    [
      "Ninguna máquina ha podido leerlas. **No cuentan como verificadas.** Primero las que tienen plazos. Para cada una:",
      "",
      "1. Abre el enlace en tu navegador y resuelve tú lo que pida.",
      "2. Busca cada cita con Ctrl+F.",
      "3. Si **la has podido abrir y están todas**, marca la casilla: no volverá a salir en cuatro semanas, salvo que alguna ficha tenga un plazo cerca o cambien las citas que se buscan. Si no has podido abrirla, déjala sin marcar. Si falta algo o dice otra cosa, abre una sesión y pide corregir las fichas.",
      "",
      "La casilla es para tu seguimiento: no cambia ningún dato.",
    ].join("\n"),
    ordered(week.manual, context).map((reading) => manualItem(reading, context, week.state.unread[reading.url] ?? context.day)),
  );
  section(
    "Fallaron una sola vez",
    "Todavía no se puede decir nada; la semana que viene se vuelven a leer.",
    ordered(week.unconfirmed, context).map((reading) => `- ${reading.url}`),
  );
  section(
    "Ya avisados y sin cambios",
    "Siguen pendientes de corregir.",
    ordered(week.known, context).map((reading) => `- ${reading.url}`),
  );
  return blocks;
}

/** Whether there is anything for the maintainer to do. Nothing to do is not announced. */
export const needsAttention = (week: Week, overdue: readonly Overdue[]): boolean =>
  week.changed.length + week.manual.length + week.unconfirmed.length + week.news.length + overdue.length > 0;

/** Joins blocks into as few texts as fit under `limit`, never splitting one that fits by itself. */
export function paginate(blocks: readonly string[], limit = 60_000): string[] {
  const pages: string[] = [];
  let page = "";
  for (const block of blocks) {
    const piece = block.length > limit ? `${block.slice(0, limit - 1)}…` : block;
    if (page !== "" && page.length + piece.length + 2 > limit) {
      pages.push(page);
      page = "";
    }
    page = page === "" ? piece : `${page}\n\n${piece}`;
  }
  if (page !== "") pages.push(page);
  return pages;
}
