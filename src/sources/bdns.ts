/**
 * New grant calls in Spain's official register (BDNS), so a call is heard of without sweeping the web.
 * It only proposes: nothing here writes data. A candidate becomes a record through the usual research,
 * with its sources read and quoted.
 */
import { paginate } from "./watch.ts";

const API = "https://www.infosubvenciones.es/bdnstrans/api/convocatorias/busqueda";
export const callPage = (number: string): string => `https://www.infosubvenciones.es/bdnstrans/GE/es/convocatoria/${number}`;

/** `number` is the register's own number, or an identifier with its country in front where `url` is given. */
export type Candidate = { number: string; title: string; registered: string; body: string; url?: string };
/** `queries` are sent to the register, any word matching; a title has to match both patterns, and not `exclude`, to be proposed. */
export type Scope = { queries: readonly string[]; topic: RegExp; signal: RegExp; exclude?: RegExp };
type Page = { content?: unknown; totalPages?: unknown };
type Entry = Record<"numeroConvocatoria" | "descripcion" | "fechaRecepcion" | "nivel2", unknown>;

export const plain = (text: string): string => text.normalize("NFD").replaceAll(/\p{M}/gu, "").toLowerCase();

export const relevant = (title: string, scope: Pick<Scope, "topic" | "signal" | "exclude">): boolean =>
  scope.topic.test(plain(title)) && scope.signal.test(plain(title)) && !(scope.exclude?.test(plain(title)) ?? false);

const spanishDay = (day: string): string => day.split("-").toReversed().join("/");

async function search(words: string, since: string, send: typeof fetch): Promise<Candidate[]> {
  const found: Candidate[] = [];
  for (let page = 0, pages = 1; page < pages; page += 1) {
    const query = new URLSearchParams({
      page: String(page),
      pageSize: "200",
      descripcion: words,
      descripcionTipoBusqueda: "2",
      fechaDesde: spanishDay(since),
      order: "fechaRecepcion",
      direccion: "desc",
    });
    // oxlint-disable-next-line no-await-in-loop -- one request at a time to one public register
    const response = await send(`${API}?${query.toString()}`, {
      signal: AbortSignal.timeout(60_000),
      headers: { accept: "application/json" },
    });
    if (!response.ok) throw new Error(`BDNS answered ${response.status}`);
    // oxlint-disable-next-line no-await-in-loop, typescript/no-unsafe-type-assertion -- the shape is checked below
    const answer = (await response.json()) as Page;
    // An answer in another shape must stop the run: read as empty it would say there are no new calls.
    if (!Array.isArray(answer.content) || typeof answer.totalPages !== "number") throw new Error("BDNS answered in an unexpected shape");
    pages = answer.totalPages;
    if (pages > 25) throw new Error(`BDNS: ${pages} pages for "${words}" since ${since}; narrow the query`);
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- each field is checked below
    for (const entry of answer.content as Entry[]) {
      const { numeroConvocatoria: number, descripcion: title, fechaRecepcion: registered, nivel2: body } = entry;
      if (typeof number !== "string" || typeof title !== "string" || typeof registered !== "string") {
        throw new Error("BDNS answered a call without its number, title or date");
      }
      found.push({ number, title, registered, body: typeof body === "string" ? body : "" });
    }
  }
  return found;
}

/** Calls registered since a day that match the scope and are neither cited by a record nor already proposed. */
export async function newCalls(scope: Scope, since: string, known: ReadonlySet<string>, send: typeof fetch = fetch): Promise<Candidate[]> {
  const byNumber = new Map<string, Candidate>();
  for (const words of scope.queries) {
    // oxlint-disable-next-line no-await-in-loop -- one request at a time to one public register
    for (const call of await search(words, since, send)) {
      if (!known.has(call.number) && relevant(call.title, scope)) byNumber.set(call.number, call);
    }
  }
  return [...byNumber.values()].toSorted((a, b) => b.registered.localeCompare(a.registered) || a.number.localeCompare(b.number));
}

export function radarComments(calls: readonly Candidate[], since: string, register = "BDNS"): string[] {
  if (calls.length === 0) return [];
  return paginate([
    `## New in ${register} since ${since} (${calls.length})`,
    "Candidates only, matched by words in the title: nothing is verified or published. Tick what has been dealt with.",
    ...calls.map(
      ({ number, title, registered, body, url }) =>
        `- [ ] ${url ?? callPage(number)}\n  ${registered} · \`${`${body}: ${title}`.replaceAll("`", "'").replaceAll(/\s+/gu, " ")}\``,
    ),
  ]);
}
