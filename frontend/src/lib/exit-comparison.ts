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

const GERMAN: ExitWords = {
  title: "Den Betrieb verkaufen oder seine Fortführung planen",
  navLabel: "Verkaufen oder fortführen",
  lead: "Was die amtlichen Texte zu den beiden häufigsten Wegen sagen, einen Betrieb abzugeben, nebeneinandergestellt und mit dem Zitat, das jede Aussage belegt.",
  notAdvice:
    "Dies ist eine Lesart öffentlicher Quellen, keine Beratung: Sie empfiehlt keinen Weg, berechnet keine Steuern und sagt nichts darüber, was für Ihren Betrieb passt. Ein Verkauf kann auch das Mittel einer geplanten Übergabe sein; hier sind die Wege nur getrennt, damit sich die Texte lesen lassen.",
  rowsNav: "Fragen des Vergleichs",
  draftNotice:
    "Interner Entwurf: Niemand hat diesen Vergleich bisher geprüft, und er wird nicht veröffentlicht. Er ist nur im Entwicklungsserver sichtbar.",
  columns: {
    SELL: { title: "Den Betrieb verkaufen", summary: "Verkauf des Betriebs an Dritte, ohne ein eigenes Ziel der Fortführung." },
    CONTINUITY: {
      title: "Die Fortführung planen",
      summary:
        "Geplante Übergabe des Betriebs oder seiner Tätigkeit an eine Nachfolgerin oder einen Nachfolger auf den Wegen, die das Recht vorsieht.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Was übertragen wird",
    RECIPIENT: "Wer es erhalten kann",
    TIMING: "Fristen und Zeitpunkt",
    FORMALITIES: "Formalitäten",
    PUBLIC_SUPPORT: "An den Weg geknüpfte öffentliche Förderung",
    TAX_ORIENTATION: "Steuern, die die Texte nennen",
    RISKS: "Wovor die Texte selbst warnen",
  },
  kinds: { ADVANTAGE: "Belegter Vorteil", LIMITATION: "Belegte Einschränkung", DISTINCTION: "Unterscheidung" },
  states: {
    GAP: "Keine amtlich überprüfte Information",
    NOT_OPENED: "Quelle noch nicht geöffnet: nichts überprüft",
    STALE: "Wartet auf eine neue Lektüre der Quelle",
  },
  appliesTo: "Gilt für",
  regime: "Regelung",
  condition: "Bedingung",
  evidence: "Was die Quelle sagt",
  openAt: "Öffnen bei",
  consultedOn: "Abgerufen am",
  updatedOn: "Letzte Aktualisierung des Textes",
  limitsTitle: "Was dieser Vergleich nicht abdeckt",
  limitsLead: "Eine nationale Zusammenfassung ist nur ehrlich, wenn sie sagt, wo sie nicht mehr gilt.",
  sourcesTitle: "Quellen dieses Vergleichs",
  sourcesLead: "Jede Aussage verweist auf eine dieser amtlichen Seiten, mit den genauen Worten, die sie belegen.",
  basedOn: "Auf Grundlage von Daten von",
  informational: "Konsolidierter Text, der nur der Information dient und nicht die amtliche Veröffentlichung ist.",
  notOfficial:
    "Dieser Vergleich ist eine eigene Zusammenfassung öffentlicher Texte: Er ist nicht amtlich, und die genannten Stellen wirken an ihm nicht mit und fördern oder unterstützen ihn nicht. Wörtliche Zitate sind von unserer Zusammenfassung unterschieden.",
  external: "externe Seite",
};

const ITALIAN: ExitWords = {
  title: "Vendere l'azienda o pianificarne la continuità",
  navLabel: "Vendere o dare continuità",
  lead: "Che cosa dicono i testi ufficiali sulle due vie più comuni per lasciare un'azienda agricola, una accanto all'altra e con la citazione che sostiene ogni affermazione.",
  notAdvice:
    "È una lettura di fonti pubbliche, non una consulenza: non raccomanda una via, non calcola imposte e non dice che cosa convenga alla sua azienda. Una vendita può essere anche lo strumento di un passaggio pianificato; qui le due vie sono separate solo per poter leggere i testi.",
  rowsNav: "Domande del confronto",
  draftNotice: "Bozza interna: nessuno ha ancora rivisto questo confronto e non viene pubblicato. Si vede solo nel server di sviluppo.",
  columns: {
    SELL: { title: "Vendere l'azienda", summary: "Vendita dell'azienda a un terzo, senza un obiettivo di continuità a parte." },
    CONTINUITY: {
      title: "Pianificare la continuità",
      summary: "Passaggio pianificato dell'azienda o della sua attività a un successore, con gli strumenti che il diritto consente.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Che cosa si trasferisce",
    RECIPIENT: "Chi può riceverlo",
    TIMING: "Termini e momento",
    FORMALITIES: "Formalità",
    PUBLIC_SUPPORT: "Aiuti pubblici legati alla via",
    TAX_ORIENTATION: "Imposte citate dai testi",
    RISKS: "Ciò che i testi stessi segnalano",
  },
  kinds: { ADVANTAGE: "Vantaggio documentato", LIMITATION: "Limite documentato", DISTINCTION: "Distinzione" },
  states: {
    GAP: "Nessuna informazione ufficiale verificata",
    NOT_OPENED: "Fonte non ancora aperta: nulla di verificato",
    STALE: "In attesa di una nuova lettura della fonte",
  },
  appliesTo: "Si applica a",
  regime: "Regime",
  condition: "Condizione",
  evidence: "Che cosa dice la fonte",
  openAt: "Apri su",
  consultedOn: "Consultato il",
  updatedOn: "Ultimo aggiornamento del testo",
  limitsTitle: "Che cosa questo confronto non copre",
  limitsLead: "Una sintesi nazionale è onesta solo se dice dove smette di valere.",
  sourcesTitle: "Fonti di questo confronto",
  sourcesLead: "Ogni affermazione rinvia a una di queste pagine ufficiali, con le parole esatte che la sostengono.",
  basedOn: "Basato su dati di",
  informational: "Testo elettronico gratuito e di carattere non autentico: fa fede soltanto la Gazzetta Ufficiale a stampa.",
  notOfficial:
    "Questo confronto è una sintesi propria di testi pubblici: non è ufficiale e gli organismi citati non vi partecipano, né lo sostengono né lo patrocinano. Le citazioni letterali si distinguono dalla nostra sintesi.",
  external: "sito esterno",
};

const DUTCH: ExitWords = {
  title: "Het bedrijf verkopen of de voortzetting plannen",
  navLabel: "Verkopen of voortzetten",
  lead: "Wat de officiële teksten zeggen over de twee meest gebruikelijke wegen om een boerenbedrijf te verlaten, naast elkaar en met het citaat dat elke bewering onderbouwt.",
  notAdvice:
    "Dit is een lezing van openbare bronnen, geen advies: het beveelt geen weg aan, berekent geen belasting en zegt niet wat voor uw bedrijf past. Een verkoop kan ook het middel zijn van een geplande overdracht; hier zijn de wegen alleen gescheiden om de teksten te kunnen lezen.",
  rowsNav: "Vragen van de vergelijking",
  draftNotice:
    "Interne conceptversie: niemand heeft deze vergelijking al nagekeken en ze wordt niet gepubliceerd. Ze is alleen zichtbaar op de ontwikkelserver.",
  columns: {
    SELL: {
      title: "Het bedrijf verkopen",
      summary: "Verkoop van het bedrijf aan een derde, zonder een afzonderlijk doel van voortzetting.",
    },
    CONTINUITY: {
      title: "De voortzetting plannen",
      summary: "Geplande overdracht van het bedrijf of van de bedrijfsactiviteit aan een opvolger, met de middelen die het recht toestaat.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Wat wordt overgedragen",
    RECIPIENT: "Wie het kan ontvangen",
    TIMING: "Termijnen en moment",
    FORMALITIES: "Formaliteiten",
    PUBLIC_SUPPORT: "Overheidssteun verbonden aan de weg",
    TAX_ORIENTATION: "Belastingen die de teksten noemen",
    RISKS: "Waarvoor de teksten zelf waarschuwen",
  },
  kinds: { ADVANTAGE: "Gedocumenteerd voordeel", LIMITATION: "Gedocumenteerde beperking", DISTINCTION: "Onderscheid" },
  states: {
    GAP: "Geen officieel geverifieerde informatie",
    NOT_OPENED: "Bron nog niet geopend: niets geverifieerd",
    STALE: "Wacht op een nieuwe lezing van de bron",
  },
  appliesTo: "Geldt voor",
  regime: "Regeling",
  condition: "Voorwaarde",
  evidence: "Wat de bron zegt",
  openAt: "Openen bij",
  consultedOn: "Geraadpleegd op",
  updatedOn: "Laatste bijwerking van de tekst",
  limitsTitle: "Wat deze vergelijking niet dekt",
  limitsLead: "Een nationale samenvatting is alleen eerlijk als ze zegt waar ze ophoudt te gelden.",
  sourcesTitle: "Bronnen van deze vergelijking",
  sourcesLead: "Elke bewering verwijst naar een van deze officiële pagina's, met de exacte woorden die haar onderbouwen.",
  basedOn: "Gebaseerd op gegevens van",
  informational: "Geconsolideerde tekst met versiedatum: alleen de officiële bekendmaking is authentiek.",
  notOfficial:
    "Deze vergelijking is een eigen samenvatting van openbare teksten: ze is niet officieel en de genoemde instanties werken er niet aan mee en steunen of sponsoren haar niet. Letterlijke citaten zijn te onderscheiden van onze samenvatting.",
  external: "externe site",
};

const ENGLISH: ExitWords = {
  title: "Selling the farm or planning its continuity",
  navLabel: "Sell or continue",
  lead: "What the official texts say about the two most common ways of leaving a farm, side by side and with the quotation that supports each statement.",
  notAdvice:
    "This is a reading of public sources, not advice: it does not recommend a route, calculate tax or say what suits your farm. A sale can itself be the means of a planned handover; the two routes are separated here only so that the texts can be read.",
  rowsNav: "Questions of the comparison",
  draftNotice:
    "Internal draft: nobody has reviewed this comparison yet and it is not published. It is only visible on the development server.",
  columns: {
    SELL: { title: "Selling the farm", summary: "Sale of the farm to a third party, with no separate aim of continuity." },
    CONTINUITY: {
      title: "Planning continuity",
      summary: "A planned handover of the farm or its activity to a successor, using the tools the law allows.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "What is transferred",
    RECIPIENT: "Who can receive it",
    TIMING: "Deadlines and timing",
    FORMALITIES: "Formalities",
    PUBLIC_SUPPORT: "Public support tied to the route",
    TAX_ORIENTATION: "Taxes the texts mention",
    RISKS: "What the texts themselves warn about",
  },
  kinds: { ADVANTAGE: "Documented advantage", LIMITATION: "Documented limit", DISTINCTION: "Distinction" },
  states: {
    GAP: "No officially verified information",
    NOT_OPENED: "Source not yet opened: nothing verified",
    STALE: "Waiting for a new reading of the source",
  },
  appliesTo: "Applies to",
  regime: "Regime",
  condition: "Condition",
  evidence: "What the source says",
  openAt: "Open at",
  consultedOn: "Consulted on",
  updatedOn: "Text last updated",
  limitsTitle: "What this comparison does not cover",
  limitsLead: "A national summary is only honest if it says where it stops applying.",
  sourcesTitle: "Sources of this comparison",
  sourcesLead: "Every statement points to one of these official pages, with the exact words that support it.",
  basedOn: "Based on data from",
  informational: "Administrative consolidation, for information only: it is not the official text of the Act.",
  notOfficial:
    "This comparison is our own summary of public texts: it is not official and the bodies cited do not take part in it, endorse it or sponsor it. Literal quotations can be told apart from our summary.",
  external: "external site",
};

const SWEDISH: ExitWords = {
  title: "Sälja gården eller planera för att den ska leva vidare",
  navLabel: "Sälja eller låta leva vidare",
  lead: "Vad de officiella texterna säger om de två vanligaste sätten att lämna en jordbruksfastighet, sida vid sida och med det citat som styrker varje påstående.",
  notAdvice:
    "Detta är en genomgång av offentliga källor och inte en rådgivning: den rekommenderar ingen väg, räknar inte ut någon skatt och säger inte vad som passar din gård. En försäljning kan i sig vara medlet för ett planerat generationsskifte; här är vägarna åtskilda bara för att texterna ska kunna läsas.",
  rowsNav: "Frågor i jämförelsen",
  draftNotice: "Internt utkast: ingen har ännu granskat jämförelsen och den publiceras inte. Den syns bara på utvecklingsservern.",
  columns: {
    SELL: { title: "Sälja gården", summary: "Försäljning av gården till en utomstående, utan något särskilt mål att den ska leva vidare." },
    CONTINUITY: {
      title: "Planera för att den ska leva vidare",
      summary: "Ett planerat överlåtande av gården eller verksamheten till en efterträdare, med de verktyg som lagen medger.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Vad som överlåts",
    RECIPIENT: "Vem som kan ta emot",
    TIMING: "Frister och tidpunkt",
    FORMALITIES: "Formaliteter",
    PUBLIC_SUPPORT: "Offentligt stöd kopplat till vägen",
    TAX_ORIENTATION: "Skatter som texterna nämner",
    RISKS: "Vad texterna själva varnar för",
  },
  kinds: { ADVANTAGE: "Dokumenterad fördel", LIMITATION: "Dokumenterad begränsning", DISTINCTION: "Skillnad" },
  states: {
    GAP: "Ingen officiellt kontrollerad information",
    NOT_OPENED: "Källan är inte öppnad ännu: inget är kontrollerat",
    STALE: "Väntar på en ny genomläsning av källan",
  },
  appliesTo: "Gäller",
  regime: "Regelverk",
  condition: "Villkor",
  evidence: "Vad källan säger",
  openAt: "Öppna hos",
  consultedOn: "Läst den",
  updatedOn: "Textens senaste uppdatering",
  limitsTitle: "Vad jämförelsen inte täcker",
  limitsLead: "En nationell sammanfattning är bara ärlig om den säger var den slutar gälla.",
  sourcesTitle: "Jämförelsens källor",
  sourcesLead: "Varje påstående hänvisar till en av dessa officiella sidor, med de exakta orden som styrker det.",
  basedOn: "Baserad på uppgifter från",
  informational: "Konsoliderad text som bara är till upplysning: det är den officiellt utgivna författningen som gäller.",
  notOfficial:
    "Jämförelsen är vår egen sammanfattning av offentliga texter: den är inte officiell och de myndigheter som nämns deltar inte i den, godkänner den inte och står inte bakom den. Ordagranna citat går att skilja från vår sammanfattning.",
  external: "extern webbplats",
};

const LATVIAN: ExitWords = {
  title: "Pārdot saimniecību vai plānot tās turpināšanu",
  navLabel: "Pārdot vai turpināt",
  lead: "Ko oficiālie teksti saka par diviem biežākajiem veidiem, kā atstāt lauku saimniecību, blakus un ar citātu, kas pamato katru apgalvojumu.",
  notAdvice:
    "Šis ir publisku avotu izklāsts, nevis padoms: tas neiesaka nevienu ceļu, neaprēķina nodokli un nesaka, kas piemērots jūsu saimniecībai. Pārdošana var būt arī plānotas nodošanas līdzeklis; šeit abi ceļi ir nodalīti tikai tāpēc, lai tekstus varētu izlasīt.",
  rowsNav: "Salīdzinājuma jautājumi",
  draftNotice:
    "Iekšējs melnraksts: neviens šo salīdzinājumu vēl nav pārskatījis, un tas netiek publicēts. Tas redzams tikai izstrādes serverī.",
  columns: {
    SELL: { title: "Pārdot saimniecību", summary: "Saimniecības pārdošana trešajai personai bez atsevišķa turpināšanas mērķa." },
    CONTINUITY: {
      title: "Plānot turpināšanu",
      summary: "Plānota saimniecības vai saimnieciskās darbības nodošana pēctecim ar tiesību aktos paredzētajiem līdzekļiem.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Kas tiek nodots",
    RECIPIENT: "Kas to var saņemt",
    TIMING: "Termiņi un brīdis",
    FORMALITIES: "Formalitātes",
    PUBLIC_SUPPORT: "Ar ceļu saistīts valsts atbalsts",
    TAX_ORIENTATION: "Nodokļi, ko minē teksti",
    RISKS: "Par ko brīdina paši teksti",
  },
  kinds: { ADVANTAGE: "Dokumentēts ieguvums", LIMITATION: "Dokumentēts ierobežojums", DISTINCTION: "Atšķirība" },
  states: {
    GAP: "Nav oficiāli pārbaudītas informācijas",
    NOT_OPENED: "Avots vēl nav atvērts: nekas nav pārbaudīts",
    STALE: "Gaida avota atkārtotu izlasi",
  },
  appliesTo: "Attiecas uz",
  regime: "Regulējums",
  condition: "Nosacījums",
  evidence: "Ko saka avots",
  openAt: "Atvērt vietnē",
  consultedOn: "Izlasīts",
  updatedOn: "Teksta pēdējais atjauninājums",
  limitsTitle: "Ko šis salīdzinājums neaptver",
  limitsLead: "Valsts kopsavilkums ir godīgs tikai tad, ja tas norāda, kur beidzas tā piemērošana.",
  sourcesTitle: "Salīdzinājuma avoti",
  sourcesLead: "Katrs apgalvojums atsaucas uz vienu no šīm oficiālajām lapām ar precīziem vārdiem, kas to pamato.",
  basedOn: "Balstīts uz datiem no",
  informational: "Konsolidēts teksts tikai informācijai: spēkā ir oficiāli publicētais normatīvais akts.",
  notOfficial:
    "Šis salīdzinājums ir mūsu pašu publisku tekstu kopsavilkums: tas nav oficiāls, un minētās iestādes tajā nepiedalās, to neatbalsta un nesponsorē. Burtiskie citāti ir atšķirami no mūsu kopsavilkuma.",
  external: "ārēja vietne",
};

const WORDS: Partial<Record<string, ExitWords>> = {
  es: SPANISH,
  de: GERMAN,
  it: ITALIAN,
  nl: DUTCH,
  en: ENGLISH,
  sv: SWEDISH,
  lv: LATVIAN,
};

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
