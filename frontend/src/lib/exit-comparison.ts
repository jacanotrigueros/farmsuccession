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

const FRENCH: ExitWords = {
  title: "Vendre l’exploitation ou préparer sa continuité",
  navLabel: "Vendre ou transmettre",
  lead: "Ce que disent les textes officiels sur les deux façons les plus courantes de quitter une exploitation, côte à côte et avec la citation qui appuie chaque affirmation.",
  notAdvice:
    "C’est une lecture de sources publiques, pas un conseil : elle ne recommande aucune voie, ne calcule aucun impôt et ne dit pas ce qui convient à votre exploitation. Une vente peut aussi servir une transmission préparée ; les deux voies ne sont séparées ici que pour lire les textes.",
  rowsNav: "Questions de la comparaison",
  draftNotice:
    "Brouillon interne : personne n’a encore relu cette comparaison et elle n’est pas publiée. Elle n’est visible que sur le serveur de développement.",
  columns: {
    SELL: { title: "Vendre l’exploitation", summary: "Vente de l’exploitation à un tiers, sans objectif distinct de continuité." },
    CONTINUITY: {
      title: "Préparer la continuité",
      summary: "Transmission préparée de l’exploitation ou de son activité à un successeur, par les moyens que le droit permet.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Ce qui est transmis",
    RECIPIENT: "Qui peut le recevoir",
    TIMING: "Délais et moment",
    FORMALITIES: "Formalités",
    PUBLIC_SUPPORT: "Aides publiques liées à la voie",
    TAX_ORIENTATION: "Impôts et prélèvements cités par les textes",
    RISKS: "Ce que les textes eux-mêmes signalent",
  },
  kinds: { ADVANTAGE: "Avantage documenté", LIMITATION: "Limite documentée", DISTINCTION: "Distinction" },
  states: {
    GAP: "Aucune information officielle vérifiée",
    NOT_OPENED: "Source pas encore ouverte : rien n’est vérifié",
    STALE: "En attente d’une nouvelle lecture de la source",
  },
  appliesTo: "S’applique à",
  regime: "Régime",
  condition: "Condition",
  evidence: "Ce que dit la source",
  openAt: "Ouvrir sur",
  consultedOn: "Consulté le",
  updatedOn: "Dernière mise à jour du texte",
  limitsTitle: "Ce que cette comparaison ne couvre pas",
  limitsLead: "Un résumé national n’est honnête que s’il dit où il cesse de valoir.",
  sourcesTitle: "Sources de cette comparaison",
  sourcesLead: "Chaque affirmation renvoie à l’une de ces pages officielles, avec les mots exacts qui l’appuient.",
  basedOn: "Fondé sur des données de",
  informational: "Texte consolidé à valeur purement informative : ce n’est pas la publication officielle.",
  notOfficial:
    "Cette comparaison est notre propre résumé de textes publics : elle n’est pas officielle et les organismes cités n’y participent pas, ne la parrainent pas et ne la soutiennent pas. Les citations littérales se distinguent de notre résumé.",
  external: "site externe",
};

const PORTUGUESE: ExitWords = {
  title: "Vender a exploração ou planear a sua continuidade",
  navLabel: "Vender ou dar continuidade",
  lead: "O que dizem os textos oficiais sobre as duas formas mais comuns de deixar uma exploração, lado a lado e com a citação que apoia cada afirmação.",
  notAdvice:
    "É uma leitura de fontes públicas, não um conselho: não recomenda uma via, não calcula impostos nem diz o que convém à sua exploração. Uma venda também pode ser o meio de uma transmissão planeada; aqui as vias estão separadas apenas para que os textos se possam ler.",
  rowsNav: "Perguntas da comparação",
  draftNotice: "Rascunho interno: ninguém reviu ainda esta comparação e ela não é publicada. Só se vê no servidor de desenvolvimento.",
  columns: {
    SELL: { title: "Vender a exploração", summary: "Venda da exploração a um terceiro, sem um objetivo de continuidade à parte." },
    CONTINUITY: {
      title: "Planear a continuidade",
      summary: "Transmissão planeada da exploração ou da sua atividade a um sucessor, pelos meios que a lei permite.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "O que se transmite",
    RECIPIENT: "Quem pode receber",
    TIMING: "Prazos e momento",
    FORMALITIES: "Formalidades",
    PUBLIC_SUPPORT: "Apoios públicos ligados à via",
    TAX_ORIENTATION: "Impostos que os textos referem",
    RISKS: "O que os próprios textos assinalam",
  },
  kinds: { ADVANTAGE: "Vantagem documentada", LIMITATION: "Limite documentado", DISTINCTION: "Distinção" },
  states: {
    GAP: "Sem informação oficial verificada",
    NOT_OPENED: "Fonte ainda por abrir: nada verificado",
    STALE: "À espera de uma nova leitura da fonte",
  },
  appliesTo: "Aplica-se a",
  regime: "Regime",
  condition: "Condição",
  evidence: "O que diz a fonte",
  openAt: "Abrir em",
  consultedOn: "Consultado em",
  updatedOn: "Última atualização do texto",
  limitsTitle: "O que esta comparação não abrange",
  limitsLead: "Um resumo nacional só é honesto se disser onde deixa de valer.",
  sourcesTitle: "Fontes desta comparação",
  sourcesLead: "Cada afirmação remete para uma destas páginas oficiais, com as palavras exatas que a apoiam.",
  basedOn: "Com base em dados de",
  informational: "Texto consolidado com valor meramente informativo: não é a publicação oficial.",
  notOfficial:
    "Esta comparação é um resumo próprio de textos públicos: não é oficial e os organismos citados não participam nela, não a patrocinam nem a apoiam. As citações literais distinguem-se do nosso resumo.",
  external: "sítio externo",
};

const POLISH: ExitWords = {
  title: "Sprzedaż gospodarstwa czy zaplanowanie jego ciągłości",
  navLabel: "Sprzedaż czy ciągłość",
  lead: "Co mówią teksty urzędowe o dwóch najczęstszych sposobach odejścia z gospodarstwa: obok siebie i z cytatem, na którym opiera się każde stwierdzenie.",
  notAdvice:
    "To odczytanie publicznych źródeł, a nie porada: nie zaleca żadnej drogi, nie oblicza podatków i nie mówi, co jest dobre dla Twojego gospodarstwa. Sprzedaż też może być sposobem zaplanowanego przekazania; drogi rozdzielono tu tylko po to, by dało się czytać teksty.",
  rowsNav: "Pytania porównania",
  draftNotice:
    "Wersja robocza: nikt jeszcze nie sprawdził tego porównania i nie jest ono publikowane. Widać je tylko na serwerze deweloperskim.",
  columns: {
    SELL: { title: "Sprzedaż gospodarstwa", summary: "Sprzedaż gospodarstwa osobie trzeciej, bez odrębnego celu zachowania ciągłości." },
    CONTINUITY: {
      title: "Zaplanowanie ciągłości",
      summary: "Zaplanowane przekazanie gospodarstwa lub jego działalności następcy środkami, które dopuszcza prawo.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Co się przekazuje",
    RECIPIENT: "Kto może to otrzymać",
    TIMING: "Terminy",
    FORMALITIES: "Formalności",
    PUBLIC_SUPPORT: "Wsparcie publiczne związane z tą drogą",
    TAX_ORIENTATION: "Podatki, o których mówią teksty",
    RISKS: "Na co zwracają uwagę same teksty",
  },
  kinds: { ADVANTAGE: "Udokumentowana korzyść", LIMITATION: "Udokumentowane ograniczenie", DISTINCTION: "Rozróżnienie" },
  states: {
    GAP: "Brak sprawdzonych informacji urzędowych",
    NOT_OPENED: "Źródło jeszcze nieotwarte: nic nie sprawdzono",
    STALE: "Czeka na ponowne odczytanie źródła",
  },
  appliesTo: "Dotyczy",
  regime: "Podstawa",
  condition: "Warunek",
  evidence: "Co mówi źródło",
  openAt: "Otwórz w",
  consultedOn: "Odczytano",
  updatedOn: "Ostatnia aktualizacja tekstu",
  limitsTitle: "Czego to porównanie nie obejmuje",
  limitsLead: "Krajowe podsumowanie jest uczciwe tylko wtedy, gdy mówi, gdzie przestaje obowiązywać.",
  sourcesTitle: "Źródła porównania",
  sourcesLead: "Każde stwierdzenie odsyła do jednej z tych urzędowych stron, z dokładnymi słowami, które je potwierdzają.",
  basedOn: "Na podstawie danych",
  informational: "Tekst ujednolicony ma charakter wyłącznie informacyjny i nie jest urzędową publikacją.",
  notOfficial:
    "To porównanie jest naszym własnym streszczeniem publicznych tekstów: nie jest urzędowe, a wymienione instytucje w nim nie uczestniczą, nie patronują mu i go nie popierają. Dosłowne cytaty są odróżnione od naszego streszczenia.",
  external: "strona zewnętrzna",
};

const CZECH: ExitWords = {
  title: "Prodat hospodářství, nebo naplánovat jeho pokračování",
  navLabel: "Prodat, nebo pokračovat",
  lead: "Co říkají úřední texty o dvou nejběžnějších způsobech, jak hospodářství opustit, vedle sebe a s citací, o kterou se opírá každé tvrzení.",
  notAdvice:
    "Jde o četbu veřejných zdrojů, ne o poradenství: nedoporučuje žádnou cestu, nepočítá daně a neříká, co je vhodné pro vaše hospodářství. I prodej může být prostředkem plánovaného předání; cesty jsou zde oddělené jen proto, aby se texty daly číst.",
  rowsNav: "Otázky srovnání",
  draftNotice: "Interní koncept: toto srovnání zatím nikdo nezkontroloval a nezveřejňuje se. Je vidět jen na vývojovém serveru.",
  columns: {
    SELL: { title: "Prodat hospodářství", summary: "Prodej hospodářství třetí osobě bez zvláštního cíle zachovat jeho pokračování." },
    CONTINUITY: {
      title: "Naplánovat pokračování",
      summary: "Plánované předání hospodářství nebo jeho činnosti nástupci prostředky, které právo dovoluje.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Co se převádí",
    RECIPIENT: "Kdo to může získat",
    TIMING: "Lhůty a okamžik",
    FORMALITIES: "Formality",
    PUBLIC_SUPPORT: "Veřejná podpora spojená s touto cestou",
    TAX_ORIENTATION: "Daně, které texty zmiňují",
    RISKS: "Na co upozorňují samotné texty",
  },
  kinds: { ADVANTAGE: "Doložená výhoda", LIMITATION: "Doložené omezení", DISTINCTION: "Rozlišení" },
  states: {
    GAP: "Žádná ověřená úřední informace",
    NOT_OPENED: "Zdroj zatím neotevřen: nic není ověřeno",
    STALE: "Čeká na nové přečtení zdroje",
  },
  appliesTo: "Platí pro",
  regime: "Úprava",
  condition: "Podmínka",
  evidence: "Co říká zdroj",
  openAt: "Otevřít na",
  consultedOn: "Přečteno dne",
  updatedOn: "Poslední aktualizace textu",
  limitsTitle: "Co toto srovnání nezahrnuje",
  limitsLead: "Celostátní shrnutí je poctivé, jen když říká, kde přestává platit.",
  sourcesTitle: "Zdroje srovnání",
  sourcesLead: "Každé tvrzení odkazuje na jednu z těchto úředních stránek a na přesná slova, která ho dokládají.",
  basedOn: "Na základě údajů, které zveřejňuje",
  informational: "Konsolidované znění má pouze informativní povahu a není úředním vyhlášením.",
  notOfficial:
    "Toto srovnání je naším vlastním shrnutím veřejných textů: není úřední a uvedené instituce se na něm nepodílejí, nezaštiťují ho ani nepodporují. Doslovné citace jsou od našeho shrnutí odlišeny.",
  external: "externí stránka",
};

const SLOVAK: ExitWords = {
  title: "Predať hospodárstvo alebo naplánovať jeho pokračovanie",
  navLabel: "Predať alebo pokračovať",
  lead: "Čo hovoria úradné texty o dvoch najbežnejších spôsoboch, ako hospodárstvo opustiť, vedľa seba a s citátom, o ktorý sa opiera každé tvrdenie.",
  notAdvice:
    "Ide o čítanie verejných zdrojov, nie o poradenstvo: neodporúča žiadnu cestu, nepočíta dane a nehovorí, čo je vhodné pre vaše hospodárstvo. Aj predaj môže byť prostriedkom plánovaného odovzdania; cesty sú tu oddelené len preto, aby sa texty dali čítať.",
  rowsNav: "Otázky porovnania",
  draftNotice: "Interný koncept: toto porovnanie zatiaľ nikto neskontroloval a nezverejňuje sa. Vidno ho len na vývojovom serveri.",
  columns: {
    SELL: { title: "Predať hospodárstvo", summary: "Predaj hospodárstva tretej osobe bez osobitného cieľa zachovať jeho pokračovanie." },
    CONTINUITY: {
      title: "Naplánovať pokračovanie",
      summary: "Plánované odovzdanie hospodárstva alebo jeho činnosti nástupcovi prostriedkami, ktoré právo dovoľuje.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Čo sa prevádza",
    RECIPIENT: "Kto to môže získať",
    TIMING: "Lehoty a okamih",
    FORMALITIES: "Formality",
    PUBLIC_SUPPORT: "Verejná podpora spojená s touto cestou",
    TAX_ORIENTATION: "Dane, ktoré texty spomínajú",
    RISKS: "Na čo upozorňujú samotné texty",
  },
  kinds: { ADVANTAGE: "Doložená výhoda", LIMITATION: "Doložené obmedzenie", DISTINCTION: "Rozlíšenie" },
  states: {
    GAP: "Žiadna overená úradná informácia",
    NOT_OPENED: "Zdroj zatiaľ neotvorený: nič nie je overené",
    STALE: "Čaká na nové prečítanie zdroja",
  },
  appliesTo: "Platí pre",
  regime: "Úprava",
  condition: "Podmienka",
  evidence: "Čo hovorí zdroj",
  openAt: "Otvoriť na",
  consultedOn: "Prečítané dňa",
  updatedOn: "Posledná aktualizácia textu",
  limitsTitle: "Čo toto porovnanie nezahŕňa",
  limitsLead: "Celoštátne zhrnutie je poctivé, len keď hovorí, kde prestáva platiť.",
  sourcesTitle: "Zdroje porovnania",
  sourcesLead: "Každé tvrdenie odkazuje na jednu z týchto úradných stránok a na presné slová, ktoré ho dokladajú.",
  basedOn: "Na základe údajov, ktoré zverejňuje",
  informational: "Konsolidované znenie má iba informatívny charakter a nie je úradným vyhlásením.",
  notOfficial:
    "Toto porovnanie je naším vlastným zhrnutím verejných textov: nie je úradné a uvedené inštitúcie sa na ňom nepodieľajú, nezaštiťujú ho ani nepodporujú. Doslovné citáty sú od nášho zhrnutia odlíšené.",
  external: "externá stránka",
};

const HUNGARIAN: ExitWords = {
  title: "A gazdaság eladása vagy továbbvitele",
  navLabel: "Eladás vagy továbbvitel",
  lead: "Mit mondanak a hivatalos szövegek a gazdaság elhagyásának két leggyakoribb útjáról, egymás mellett, az állításokat alátámasztó idézettel együtt.",
  notAdvice:
    "Ez nyilvános források olvasata, nem tanácsadás: nem ajánl utat, nem számol adót, és nem mondja meg, mi felel meg az Ön gazdaságának. Az eladás is lehet a tervezett átadás eszköze; az utak itt csak azért válnak külön, hogy a szövegek olvashatók legyenek.",
  rowsNav: "Az összehasonlítás kérdései",
  draftNotice:
    "Belső tervezet: ezt az összehasonlítást még senki sem ellenőrizte, és nem jelenik meg. Csak a fejlesztői kiszolgálón látható.",
  columns: {
    SELL: { title: "A gazdaság eladása", summary: "A gazdaság eladása harmadik személynek, a továbbvitel külön célja nélkül." },
    CONTINUITY: {
      title: "A továbbvitel megtervezése",
      summary: "A gazdaság vagy tevékenységének tervezett átadása egy utódnak a jog által megengedett eszközökkel.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Mi kerül átadásra",
    RECIPIENT: "Ki kaphatja meg",
    TIMING: "Határidők és időzítés",
    FORMALITIES: "Alaki követelmények",
    PUBLIC_SUPPORT: "Az úthoz kapcsolódó állami támogatás",
    TAX_ORIENTATION: "A szövegekben említett adók és illetékek",
    RISKS: "Amire maguk a szövegek figyelmeztetnek",
  },
  kinds: { ADVANTAGE: "Igazolt előny", LIMITATION: "Igazolt korlát", DISTINCTION: "Megkülönböztetés" },
  states: {
    GAP: "Nincs ellenőrzött hivatalos információ",
    NOT_OPENED: "A forrást még nem nyitottuk meg: semmi sincs ellenőrizve",
    STALE: "A forrás újraolvasására vár",
  },
  appliesTo: "Kire vonatkozik",
  regime: "Szabályozás",
  condition: "Feltétel",
  evidence: "Mit mond a forrás",
  openAt: "Megnyitás itt:",
  consultedOn: "Megtekintve",
  updatedOn: "A szöveg utolsó frissítése",
  limitsTitle: "Mire nem terjed ki az összehasonlítás",
  limitsLead: "Egy országos összefoglaló csak akkor tisztességes, ha megmondja, hol nem érvényes már.",
  sourcesTitle: "Az összehasonlítás forrásai",
  sourcesLead: "Minden állítás e hivatalos oldalak egyikére mutat, az azt alátámasztó pontos szavakkal.",
  basedOn: "Az adatok forrása:",
  informational: "Az egységes szerkezetű szöveg kizárólag tájékoztató jellegű, nem a hivatalos közzététel.",
  notOfficial:
    "Ez az összehasonlítás nyilvános szövegek saját összefoglalója: nem hivatalos, és az idézett szervek nem vesznek részt benne, nem szponzorálják és nem támogatják. A szó szerinti idézetek elkülönülnek az összefoglalónktól.",
  external: "külső oldal",
};

const ROMANIAN: ExitWords = {
  title: "Vânzarea fermei sau planificarea continuității ei",
  navLabel: "Vânzare sau continuitate",
  lead: "Ce spun textele oficiale despre cele două căi obișnuite de a lăsa o fermă, una lângă alta și cu citatul care susține fiecare afirmație.",
  notAdvice:
    "Este o lectură a unor surse publice, nu o consultanță: nu recomandă o cale, nu calculează impozite și nu spune ce i se potrivește fermei dumneavoastră. Și o vânzare poate fi mijlocul unei predări planificate; aici căile sunt separate doar pentru ca textele să poată fi citite.",
  rowsNav: "Întrebările comparației",
  draftNotice: "Ciornă internă: nimeni nu a verificat încă această comparație și ea nu se publică. Se vede doar pe serverul de dezvoltare.",
  columns: {
    SELL: { title: "Vânzarea fermei", summary: "Vânzarea fermei către un terț, fără un scop separat de continuitate." },
    CONTINUITY: {
      title: "Planificarea continuității",
      summary: "Predarea planificată a fermei sau a activității ei către un succesor, prin mijloacele permise de lege.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Ce se transmite",
    RECIPIENT: "Cine poate primi",
    TIMING: "Termene și moment",
    FORMALITIES: "Formalități",
    PUBLIC_SUPPORT: "Sprijin public legat de această cale",
    TAX_ORIENTATION: "Impozite menționate în texte",
    RISKS: "Ce semnalează chiar textele",
  },
  kinds: { ADVANTAGE: "Avantaj documentat", LIMITATION: "Limită documentată", DISTINCTION: "Distincție" },
  states: {
    GAP: "Nicio informație oficială verificată",
    NOT_OPENED: "Sursă încă nedeschisă: nimic verificat",
    STALE: "În așteptarea unei noi lecturi a sursei",
  },
  appliesTo: "Se aplică pentru",
  regime: "Regim",
  condition: "Condiție",
  evidence: "Ce spune sursa",
  openAt: "Deschide pe",
  consultedOn: "Consultat la",
  updatedOn: "Ultima actualizare a textului",
  limitsTitle: "Ce nu acoperă această comparație",
  limitsLead: "Un rezumat național este onest doar dacă spune unde încetează să fie valabil.",
  sourcesTitle: "Sursele comparației",
  sourcesLead: "Fiecare afirmație trimite la una dintre aceste pagini oficiale, cu exact cuvintele care o susțin.",
  basedOn: "Pe baza datelor de la",
  informational: "Text consolidat cu caracter pur informativ: nu este publicarea oficială.",
  notOfficial:
    "Această comparație este propriul nostru rezumat al unor texte publice: nu este oficială, iar instituțiile citate nu participă la ea, nu o sponsorizează și nu o susțin. Citatele literale se deosebesc de rezumatul nostru.",
  external: "site extern",
};

const BULGARIAN: ExitWords = {
  title: "Продажба на стопанството или планиране на неговото продължаване",
  navLabel: "Продажба или продължаване",
  lead: "Какво казват официалните текстове за двата най-чести начина да се напусне стопанство, един до друг и с цитата, на който се опира всяко твърдение.",
  notAdvice:
    "Това е прочит на публични източници, а не съвет: не препоръчва път, не изчислява данъци и не казва какво подхожда на Вашето стопанство. И продажбата може да бъде средство за планирано предаване; тук пътищата са разделени само за да могат текстовете да се четат.",
  rowsNav: "Въпроси на сравнението",
  draftNotice: "Вътрешна чернова: никой още не е проверил това сравнение и то не се публикува. Вижда се само на сървъра за разработка.",
  columns: {
    SELL: { title: "Продажба на стопанството", summary: "Продажба на стопанството на трето лице, без отделна цел то да продължи." },
    CONTINUITY: {
      title: "Планиране на продължаването",
      summary: "Планирано предаване на стопанството или дейността му на приемник със средствата, които правото допуска.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Какво се прехвърля",
    RECIPIENT: "Кой може да го получи",
    TIMING: "Срокове и момент",
    FORMALITIES: "Формалности",
    PUBLIC_SUPPORT: "Публична подкрепа, свързана с този път",
    TAX_ORIENTATION: "Данъци, които текстовете споменават",
    RISKS: "За какво предупреждават самите текстове",
  },
  kinds: { ADVANTAGE: "Документирано предимство", LIMITATION: "Документирано ограничение", DISTINCTION: "Разграничение" },
  states: {
    GAP: "Няма проверена официална информация",
    NOT_OPENED: "Източникът още не е отворен: нищо не е проверено",
    STALE: "Очаква нов прочит на източника",
  },
  appliesTo: "Отнася се за",
  regime: "Режим",
  condition: "Условие",
  evidence: "Какво казва източникът",
  openAt: "Отваряне в",
  consultedOn: "Прочетено на",
  updatedOn: "Последна актуализация на текста",
  limitsTitle: "Какво не обхваща това сравнение",
  limitsLead: "Националното обобщение е честно само ако казва къде престава да важи.",
  sourcesTitle: "Източници на сравнението",
  sourcesLead: "Всяко твърдение препраща към една от тези официални страници с точните думи, които го подкрепят.",
  basedOn: "Въз основа на данни от",
  informational: "Консолидираният текст има само информативен характер и не е официалната публикация.",
  notOfficial:
    "Това сравнение е наше собствено обобщение на публични текстове: не е официално, а посочените институции не участват в него, не го спонсорират и не го подкрепят. Дословните цитати се отличават от нашето обобщение.",
  external: "външен сайт",
};

const GREEK: ExitWords = {
  title: "Πώληση ή συνέχιση της γεωργικής μονάδας",
  navLabel: "Πώληση ή συνέχεια",
  lead: "Τι λένε τα επίσημα κείμενα για τους δύο πιο συνηθισμένους τρόπους να αφήσει κανείς μια εκμετάλλευση, δίπλα δίπλα και με το παράθεμα που στηρίζει κάθε δήλωση.",
  notAdvice:
    "Είναι ανάγνωση δημόσιων πηγών και όχι συμβουλή: δεν συνιστά κάποιον δρόμο, δεν υπολογίζει φόρους και δεν λέει τι ταιριάζει στη δική σας εκμετάλλευση. Και η πώληση μπορεί να είναι μέσο μιας σχεδιασμένης διαδοχής. Εδώ οι δρόμοι χωρίζονται μόνο για να διαβάζονται τα κείμενα.",
  rowsNav: "Ερωτήσεις της σύγκρισης",
  draftNotice:
    "Εσωτερικό προσχέδιο: κανείς δεν έχει ελέγξει ακόμη αυτή τη σύγκριση και δεν δημοσιεύεται. Φαίνεται μόνο στον διακομιστή ανάπτυξης.",
  columns: {
    SELL: { title: "Πώληση της εκμετάλλευσης", summary: "Πώληση της εκμετάλλευσης σε τρίτο, χωρίς χωριστό στόχο συνέχειας." },
    CONTINUITY: {
      title: "Σχεδιασμός της συνέχειας",
      summary: "Σχεδιασμένη μεταβίβαση της εκμετάλλευσης ή της δραστηριότητάς της σε διάδοχο, με τα μέσα που επιτρέπει το δίκαιο.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Τι μεταβιβάζεται",
    RECIPIENT: "Ποιος μπορεί να το λάβει",
    TIMING: "Προθεσμίες και χρόνος",
    FORMALITIES: "Διατυπώσεις",
    PUBLIC_SUPPORT: "Δημόσια στήριξη που συνδέεται με αυτόν τον δρόμο",
    TAX_ORIENTATION: "Φόροι και τέλη που αναφέρουν τα κείμενα",
    RISKS: "Τι επισημαίνουν τα ίδια τα κείμενα",
  },
  kinds: { ADVANTAGE: "Τεκμηριωμένο πλεονέκτημα", LIMITATION: "Τεκμηριωμένος περιορισμός", DISTINCTION: "Διάκριση" },
  states: {
    GAP: "Καμία επαληθευμένη επίσημη πληροφορία",
    NOT_OPENED: "Η πηγή δεν έχει ανοιχτεί ακόμη: τίποτα δεν έχει επαληθευτεί",
    STALE: "Αναμένεται νέα ανάγνωση της πηγής",
  },
  appliesTo: "Αφορά",
  regime: "Καθεστώς",
  condition: "Προϋπόθεση",
  evidence: "Τι λέει η πηγή",
  openAt: "Άνοιγμα στο",
  consultedOn: "Ημερομηνία ανάγνωσης",
  updatedOn: "Τελευταία ενημέρωση του κειμένου",
  limitsTitle: "Τι δεν καλύπτει αυτή η σύγκριση",
  limitsLead: "Μια εθνική σύνοψη είναι έντιμη μόνο αν λέει πού παύει να ισχύει.",
  sourcesTitle: "Πηγές της σύγκρισης",
  sourcesLead: "Κάθε δήλωση παραπέμπει σε μία από αυτές τις επίσημες σελίδες, με τις ακριβείς λέξεις που τη στηρίζουν.",
  basedOn: "Με βάση δεδομένα από",
  informational: "Το κωδικοποιημένο κείμενο έχει μόνο ενημερωτικό χαρακτήρα και δεν είναι η επίσημη δημοσίευση.",
  notOfficial:
    "Αυτή η σύγκριση είναι δική μας σύνοψη δημόσιων κειμένων: δεν είναι επίσημη και οι φορείς που αναφέρονται δεν συμμετέχουν σε αυτή, δεν τη χρηματοδοτούν και δεν την υποστηρίζουν. Τα αυτολεξεί παραθέματα ξεχωρίζουν από τη σύνοψή μας.",
  external: "εξωτερικός ιστότοπος",
};

const CROATIAN: ExitWords = {
  title: "Prodati gospodarstvo ili planirati njegov nastavak",
  navLabel: "Prodaja ili nastavak",
  lead: "Što službeni tekstovi kažu o dva najčešća načina napuštanja gospodarstva, jedan uz drugi i s navodom koji potkrepljuje svaku tvrdnju.",
  notAdvice:
    "Ovo je čitanje javnih izvora, a ne savjet: ne preporučuje put, ne izračunava porez i ne govori što odgovara vašem gospodarstvu. I prodaja može biti sredstvo planiranog prijenosa; putovi su ovdje odvojeni samo da bi se tekstovi mogli čitati.",
  rowsNav: "Pitanja usporedbe",
  draftNotice: "Interni nacrt: ovu usporedbu još nitko nije provjerio i ne objavljuje se. Vidljiva je samo na razvojnom poslužitelju.",
  columns: {
    SELL: { title: "Prodaja gospodarstva", summary: "Prodaja gospodarstva trećoj osobi, bez posebnog cilja nastavka." },
    CONTINUITY: {
      title: "Planiranje nastavka",
      summary: "Planirani prijenos gospodarstva ili njegove djelatnosti nasljedniku sredstvima koja pravo dopušta.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Što se prenosi",
    RECIPIENT: "Tko to može primiti",
    TIMING: "Rokovi i trenutak",
    FORMALITIES: "Formalnosti",
    PUBLIC_SUPPORT: "Javna potpora povezana s tim putem",
    TAX_ORIENTATION: "Porezi koje tekstovi spominju",
    RISKS: "Na što upozoravaju sami tekstovi",
  },
  kinds: { ADVANTAGE: "Dokumentirana prednost", LIMITATION: "Dokumentirano ograničenje", DISTINCTION: "Razlika" },
  states: {
    GAP: "Nema provjerenih službenih informacija",
    NOT_OPENED: "Izvor još nije otvoren: ništa nije provjereno",
    STALE: "Čeka se novo čitanje izvora",
  },
  appliesTo: "Odnosi se na",
  regime: "Propis",
  condition: "Uvjet",
  evidence: "Što kaže izvor",
  openAt: "Otvori na",
  consultedOn: "Pročitano",
  updatedOn: "Zadnje ažuriranje teksta",
  limitsTitle: "Što ova usporedba ne obuhvaća",
  limitsLead: "Nacionalni sažetak pošten je samo ako kaže gdje prestaje vrijediti.",
  sourcesTitle: "Izvori usporedbe",
  sourcesLead: "Svaka tvrdnja upućuje na jednu od ovih službenih stranica, s točnim riječima koje je potkrepljuju.",
  basedOn: "Na temelju podataka koje objavljuje",
  informational: "Pročišćeni tekst isključivo je informativan i nije službena objava.",
  notOfficial:
    "Ova je usporedba naš vlastiti sažetak javnih tekstova: nije službena, a navedena tijela u njoj ne sudjeluju, ne sponzoriraju je i ne podupiru. Doslovni navodi razlikuju se od našeg sažetka.",
  external: "vanjska stranica",
};

const SLOVENIAN: ExitWords = {
  title: "Prodati kmetijo ali načrtovati njeno nadaljevanje",
  navLabel: "Prodaja ali nadaljevanje",
  lead: "Kaj uradna besedila povedo o dveh najpogostejših poteh, po katerih se kmetija zapusti, drugo ob drugem in z navedkom, ki podpira vsako trditev.",
  notAdvice:
    "To je branje javnih virov in ne svetovanje: ne priporoča poti, ne izračunava davkov in ne pove, kaj ustreza vaši kmetiji. Tudi prodaja je lahko sredstvo načrtovanega prenosa; poti sta tu ločeni le zato, da je besedila mogoče brati.",
  rowsNav: "Vprašanja primerjave",
  draftNotice: "Notranji osnutek: te primerjave še nihče ni pregledal in ni objavljena. Vidna je samo na razvojnem strežniku.",
  columns: {
    SELL: { title: "Prodaja kmetije", summary: "Prodaja kmetije tretji osebi brez ločenega cilja nadaljevanja." },
    CONTINUITY: {
      title: "Načrtovanje nadaljevanja",
      summary: "Načrtovan prenos kmetije ali njene dejavnosti na naslednika s sredstvi, ki jih dovoljuje pravo.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Kaj se prenese",
    RECIPIENT: "Kdo to lahko prejme",
    TIMING: "Roki in čas",
    FORMALITIES: "Formalnosti",
    PUBLIC_SUPPORT: "Javna podpora, povezana s to potjo",
    TAX_ORIENTATION: "Davki, ki jih omenjajo besedila",
    RISKS: "Na kaj opozarjajo sama besedila",
  },
  kinds: { ADVANTAGE: "Dokumentirana prednost", LIMITATION: "Dokumentirana omejitev", DISTINCTION: "Razlikovanje" },
  states: { GAP: "Ni preverjenih uradnih informacij", NOT_OPENED: "Vir še ni odprt: nič ni preverjeno", STALE: "Čaka na novo branje vira" },
  appliesTo: "Velja za",
  regime: "Ureditev",
  condition: "Pogoj",
  evidence: "Kaj pravi vir",
  openAt: "Odpri na",
  consultedOn: "Prebrano",
  updatedOn: "Zadnja posodobitev besedila",
  limitsTitle: "Česa ta primerjava ne zajema",
  limitsLead: "Nacionalni povzetek je pošten le, če pove, kje preneha veljati.",
  sourcesTitle: "Viri te primerjave",
  sourcesLead: "Vsaka trditev vodi na eno od teh uradnih strani, z natančnimi besedami, ki jo podpirajo.",
  basedOn: "Na podlagi podatkov, ki jih objavlja",
  informational: "Prečiščeno besedilo je zgolj informativno in ni uradna objava.",
  notOfficial:
    "Ta primerjava je naš lastni povzetek javnih besedil: ni uradna, navedeni organi pa pri njej ne sodelujejo, je ne sponzorirajo in ne podpirajo. Dobesedni navedki se ločijo od našega povzetka.",
  external: "zunanja stran",
};

const DANISH: ExitWords = {
  title: "Sælge gården eller planlægge dens videreførelse",
  navLabel: "Sælge eller føre videre",
  lead: "Hvad de officielle tekster siger om de to mest almindelige måder at forlade en bedrift på, side om side og med det citat, der understøtter hvert udsagn.",
  notAdvice:
    "Dette er en læsning af offentlige kilder og ikke rådgivning: Den anbefaler ingen vej, beregner ingen skat og siger ikke, hvad der passer til din bedrift. Et salg kan også være midlet til et planlagt generationsskifte; vejene er kun adskilt her, for at teksterne kan læses.",
  rowsNav: "Sammenligningens spørgsmål",
  draftNotice:
    "Internt udkast: Ingen har endnu gennemgået denne sammenligning, og den offentliggøres ikke. Den kan kun ses på udviklingsserveren.",
  columns: {
    SELL: { title: "Sælge gården", summary: "Salg af bedriften til en tredjemand uden et særskilt mål om videreførelse." },
    CONTINUITY: {
      title: "Planlægge videreførelsen",
      summary: "En planlagt overdragelse af bedriften eller dens aktivitet til en efterfølger med de midler, som loven giver.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Hvad der overdrages",
    RECIPIENT: "Hvem der kan modtage det",
    TIMING: "Frister og tidspunkt",
    FORMALITIES: "Formaliteter",
    PUBLIC_SUPPORT: "Offentlig støtte knyttet til vejen",
    TAX_ORIENTATION: "Skatter og afgifter, som teksterne nævner",
    RISKS: "Hvad teksterne selv gør opmærksom på",
  },
  kinds: { ADVANTAGE: "Dokumenteret fordel", LIMITATION: "Dokumenteret begrænsning", DISTINCTION: "Forskel" },
  states: {
    GAP: "Ingen efterprøvet officiel information",
    NOT_OPENED: "Kilden er endnu ikke åbnet: intet er efterprøvet",
    STALE: "Afventer en ny læsning af kilden",
  },
  appliesTo: "Gælder for",
  regime: "Regelsæt",
  condition: "Betingelse",
  evidence: "Hvad kilden siger",
  openAt: "Åbn på",
  consultedOn: "Læst den",
  updatedOn: "Teksten senest opdateret",
  limitsTitle: "Hvad sammenligningen ikke dækker",
  limitsLead: "Et nationalt overblik er kun ærligt, hvis det siger, hvor det holder op med at gælde.",
  sourcesTitle: "Sammenligningens kilder",
  sourcesLead: "Hvert udsagn henviser til en af disse officielle sider med de præcise ord, der understøtter det.",
  basedOn: "Baseret på data fra",
  informational: "Den konsoliderede tekst er kun til orientering og er ikke den officielle offentliggørelse.",
  notOfficial:
    "Denne sammenligning er vores eget sammendrag af offentlige tekster: Den er ikke officiel, og de nævnte myndigheder deltager ikke i den, sponsorerer den ikke og støtter den ikke. Ordrette citater kan skelnes fra vores sammendrag.",
  external: "eksternt websted",
};

const FINNISH: ExitWords = {
  title: "Tilan myynti vai toiminnan jatkumisen suunnittelu",
  navLabel: "Myynti vai jatkuminen",
  lead: "Mitä viralliset tekstit sanovat kahdesta yleisimmästä tavasta luopua tilasta, rinnakkain ja jokaista väitettä tukevan lainauksen kanssa.",
  notAdvice:
    "Tämä on luenta julkisista lähteistä eikä neuvontaa: se ei suosittele kumpaakaan tapaa, ei laske veroja eikä kerro, mikä sopii tilallesi. Myynti voi olla myös suunnitellun sukupolvenvaihdoksen keino; tavat on erotettu tässä vain, jotta tekstejä voi lukea.",
  rowsNav: "Vertailun kysymykset",
  draftNotice: "Sisäinen luonnos: kukaan ei ole vielä tarkistanut tätä vertailua, eikä sitä julkaista. Se näkyy vain kehityspalvelimella.",
  columns: {
    SELL: { title: "Tilan myynti", summary: "Tilan myynti ulkopuoliselle ilman erillistä jatkumisen tavoitetta." },
    CONTINUITY: {
      title: "Jatkumisen suunnittelu",
      summary: "Tilan tai sen toiminnan suunniteltu siirto jatkajalle lain sallimin keinoin.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Mitä siirtyy",
    RECIPIENT: "Kuka voi sen saada",
    TIMING: "Määräajat ja ajankohta",
    FORMALITIES: "Muodollisuudet",
    PUBLIC_SUPPORT: "Tapaan liittyvä julkinen tuki",
    TAX_ORIENTATION: "Verot, jotka tekstit mainitsevat",
    RISKS: "Mistä tekstit itse huomauttavat",
  },
  kinds: { ADVANTAGE: "Dokumentoitu etu", LIMITATION: "Dokumentoitu rajoitus", DISTINCTION: "Erottelu" },
  states: {
    GAP: "Ei tarkistettua virallista tietoa",
    NOT_OPENED: "Lähdettä ei ole vielä avattu: mitään ei ole tarkistettu",
    STALE: "Odottaa lähteen uutta lukemista",
  },
  appliesTo: "Koskee",
  regime: "Säännöstö",
  condition: "Ehto",
  evidence: "Mitä lähde sanoo",
  openAt: "Avaa osoitteessa",
  consultedOn: "Luettu",
  updatedOn: "Tekstin viimeisin päivitys",
  limitsTitle: "Mitä tämä vertailu ei kata",
  limitsLead: "Kansallinen tiivistelmä on rehellinen vain, jos se kertoo, missä se lakkaa pätemästä.",
  sourcesTitle: "Vertailun lähteet",
  sourcesLead: "Jokainen väite viittaa johonkin näistä virallisista sivuista ja juuri niihin sanoihin, jotka tukevat sitä.",
  basedOn: "Perustuu tietoihin, jotka julkaisee",
  informational: "Ajantasaistettu teksti on vain tiedoksi, eikä se ole virallinen julkaisu.",
  notOfficial:
    "Tämä vertailu on oma tiivistelmämme julkisista teksteistä: se ei ole virallinen, eivätkä mainitut viranomaiset osallistu siihen, sponsoroi sitä tai tue sitä. Sanatarkat lainaukset erottuvat tiivistelmästämme.",
  external: "ulkoinen sivusto",
};

const ESTONIAN: ExitWords = {
  title: "Talu müük või selle jätkumise kavandamine",
  navLabel: "Müük või jätkumine",
  lead: "Mida ütlevad ametlikud tekstid kahe levinuima viisi kohta talust loobuda, kõrvuti ja iga väidet toetava tsitaadiga.",
  notAdvice:
    "See on avalike allikate lugemine, mitte nõustamine: see ei soovita ühtki teed, ei arvuta makse ega ütle, mis sobib teie talule. Ka müük võib olla kavandatud üleandmise vahend; siin on teed eraldatud ainult selleks, et tekste saaks lugeda.",
  rowsNav: "Võrdluse küsimused",
  draftNotice: "Sisemine mustand: keegi ei ole seda võrdlust veel üle vaadanud ja seda ei avaldata. See on nähtav ainult arendusserveris.",
  columns: {
    SELL: { title: "Talu müük", summary: "Talu müük kolmandale isikule ilma eraldi jätkumise eesmärgita." },
    CONTINUITY: {
      title: "Jätkumise kavandamine",
      summary: "Talu või selle tegevuse kavandatud üleandmine järglasele õigusega lubatud vahenditega.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Mida üle antakse",
    RECIPIENT: "Kes võib selle saada",
    TIMING: "Tähtajad ja aeg",
    FORMALITIES: "Vormistamine",
    PUBLIC_SUPPORT: "Selle teega seotud avalik toetus",
    TAX_ORIENTATION: "Maksud, mida tekstid nimetavad",
    RISKS: "Millele tekstid ise tähelepanu juhivad",
  },
  kinds: { ADVANTAGE: "Dokumenteeritud eelis", LIMITATION: "Dokumenteeritud piirang", DISTINCTION: "Eristus" },
  states: {
    GAP: "Kontrollitud ametlik teave puudub",
    NOT_OPENED: "Allikas on veel avamata: midagi ei ole kontrollitud",
    STALE: "Ootab allika uut lugemist",
  },
  appliesTo: "Kehtib",
  regime: "Kord",
  condition: "Tingimus",
  evidence: "Mida allikas ütleb",
  openAt: "Ava lehel",
  consultedOn: "Loetud",
  updatedOn: "Teksti viimane uuendus",
  limitsTitle: "Mida see võrdlus ei hõlma",
  limitsLead: "Riiklik kokkuvõte on aus ainult siis, kui see ütleb, kus see enam ei kehti.",
  sourcesTitle: "Võrdluse allikad",
  sourcesLead: "Iga väide viitab ühele neist ametlikest lehtedest koos täpsete sõnadega, mis seda toetavad.",
  basedOn: "Andmete allikas:",
  informational: "Terviktekst on üksnes teavitamiseks ega ole ametlik avaldamine.",
  notOfficial:
    "See võrdlus on meie enda kokkuvõte avalikest tekstidest: see ei ole ametlik ning nimetatud asutused ei osale selles, ei sponsoreeri ega toeta seda. Sõnasõnalised tsitaadid on meie kokkuvõttest eristatud.",
  external: "väline leht",
};

const LITHUANIAN: ExitWords = {
  title: "Parduoti ūkį ar suplanuoti jo tęstinumą",
  navLabel: "Parduoti ar tęsti",
  lead: "Ką oficialūs tekstai sako apie du dažniausius būdus palikti ūkį, greta vienas kito ir su citata, kuria remiasi kiekvienas teiginys.",
  notAdvice:
    "Tai viešų šaltinių skaitymas, o ne patarimas: jis nerekomenduoja kelio, neskaičiuoja mokesčių ir nesako, kas tinka jūsų ūkiui. Pardavimas taip pat gali būti suplanuoto perdavimo priemonė; čia keliai atskirti tik tam, kad tekstus būtų galima skaityti.",
  rowsNav: "Palyginimo klausimai",
  draftNotice: "Vidinis juodraštis: šio palyginimo dar niekas neperžiūrėjo ir jis neskelbiamas. Jis matomas tik kūrimo serveryje.",
  columns: {
    SELL: { title: "Parduoti ūkį", summary: "Ūkio pardavimas trečiajam asmeniui be atskiro tęstinumo tikslo." },
    CONTINUITY: {
      title: "Suplanuoti tęstinumą",
      summary: "Suplanuotas ūkio ar jo veiklos perdavimas perėmėjui teisės leidžiamomis priemonėmis.",
    },
  },
  rows: {
    TRANSFER_OBJECT: "Kas perduodama",
    RECIPIENT: "Kas gali tai gauti",
    TIMING: "Terminai ir laikas",
    FORMALITIES: "Formalumai",
    PUBLIC_SUPPORT: "Su šiuo keliu susijusi viešoji parama",
    TAX_ORIENTATION: "Mokesčiai, kuriuos mini tekstai",
    RISKS: "Į ką atkreipia dėmesį patys tekstai",
  },
  kinds: { ADVANTAGE: "Dokumentuotas pranašumas", LIMITATION: "Dokumentuotas apribojimas", DISTINCTION: "Skirtumas" },
  states: {
    GAP: "Nėra patikrintos oficialios informacijos",
    NOT_OPENED: "Šaltinis dar neatvertas: niekas nepatikrinta",
    STALE: "Laukiama naujo šaltinio skaitymo",
  },
  appliesTo: "Taikoma",
  regime: "Tvarka",
  condition: "Sąlyga",
  evidence: "Ką sako šaltinis",
  openAt: "Atverti",
  consultedOn: "Skaityta",
  updatedOn: "Paskutinis teksto atnaujinimas",
  limitsTitle: "Ko šis palyginimas neapima",
  limitsLead: "Nacionalinė santrauka sąžininga tik tada, kai pasako, kur ji nustoja galioti.",
  sourcesTitle: "Palyginimo šaltiniai",
  sourcesLead: "Kiekvienas teiginys nukreipia į vieną iš šių oficialių puslapių su tiksliais jį pagrindžiančiais žodžiais.",
  basedOn: "Remiantis duomenimis, kuriuos skelbia",
  informational: "Suvestinė redakcija yra tik informacinio pobūdžio ir nėra oficialus paskelbimas.",
  notOfficial:
    "Šis palyginimas yra mūsų pačių viešų tekstų santrauka: jis nėra oficialus, o nurodytos institucijos jame nedalyvauja, jo neremia ir jam nepritaria. Pažodinės citatos atskirtos nuo mūsų santraukos.",
  external: "išorinė svetainė",
};

const WORDS: Partial<Record<string, ExitWords>> = {
  es: SPANISH,
  de: GERMAN,
  it: ITALIAN,
  nl: DUTCH,
  en: ENGLISH,
  sv: SWEDISH,
  lv: LATVIAN,
  fr: FRENCH,
  pt: PORTUGUESE,
  pl: POLISH,
  cs: CZECH,
  sk: SLOVAK,
  hu: HUNGARIAN,
  ro: ROMANIAN,
  bg: BULGARIAN,
  el: GREEK,
  hr: CROATIAN,
  sl: SLOVENIAN,
  da: DANISH,
  fi: FINNISH,
  et: ESTONIAN,
  lt: LITHUANIAN,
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
