/**
 * Faults in the strings of an edition file or a research brief that the schema cannot see and that
 * drafts really carried: a stray control character, text decoded with the wrong encoding, markup or a
 * placeholder left in, a tracking link, and a sentence written in a language other than the
 * territory's.
 *
 * Every string is checked for control characters, broken encoding and edge spaces, whatever it holds.
 * The rules about how prose is written — spacing, markup, placeholders, language — leave quotes and
 * search queries alone: a quote is copied from the page as it stands, and a query is typed into a
 * search engine, not read by anybody.
 *
 * Problems are addressed by JSON pointer rather than by a label, because this walk knows nothing
 * about the document it is given and has to work the same for an edition and for a brief. The checks
 * that do know the shape of an edition name the resource instead (see `reader-text.ts`).
 */

/** The languages of the catalogue, by the `lang` of each jurisdiction in `data/territories.json`. */
export const LANGUAGE_NAMES: Record<string, string> = {
  de: "German",
  en: "English",
  es: "Spanish",
  fr: "French",
  it: "Italian",
  pt: "Portuguese",
  nl: "Dutch",
  ro: "Romanian",
  el: "Greek",
  pl: "Polish",
  hu: "Hungarian",
  hr: "Croatian",
  lt: "Lithuanian",
  bg: "Bulgarian",
  sl: "Slovenian",
  et: "Estonian",
  fi: "Finnish",
  da: "Danish",
  lv: "Latvian",
  sv: "Swedish",
  cs: "Czech",
  sk: "Slovak",
};

/**
 * Function words per language. A word counts as foreign only when it is not also a word of the
 * text's own language, so "de" is foreign in Italian but not in French.
 */
const FUNCTION_WORDS: Record<string, ReadonlySet<string>> = {
  de: words(
    "der die das den dem des ein eine einer eines und oder zu zum zur im in auf mit ohne für von vom bei nach aus über unter ist sind war auch noch schon wie mehr aber nicht sich sein seine wenn werden wird",
  ),
  en: words(
    "the a an and or of to in on for with without by from at is are was be also still already as more but not this that these their its when where which should must have has been",
  ),
  es: words(
    "el la los las un una unos unas y o de del al que en para por con sin sobre entre hasta desde pero también aún ya está están es son ser fue según como más muy no se su sus este esta estos estas lo le les cuando donde porque hay aunque mediante sino",
  ),
  fr: words(
    "le la les un une des et ou de du au aux en dans pour par avec sans sur entre que qui ne pas plus est sont été être aussi encore déjà comme mais se ce cette ces son sa ses leur lorsque où il ils elle si ma mon",
  ),
  it: words(
    "il lo la i gli le un una uno e ed o di del della dei degli delle al alla ai agli alle da dal dalla in nel nella nei con su sul sulla per tra fra che non si è sono anche ancora già più come ma se questo questa quando dove perché ogni essere però",
  ),
  nl: words("het een zonder voor bij naar uit onder zijn ook nog maar niet dat deze wanneer waar wordt heeft hebben"),
  pt: words(
    "o a os as um uma e ou de do da dos das ao aos em no na nos nas para por com sem sobre entre até que não se é são está estão também ainda já como mais mas seu sua seus suas este esta quando onde porque pelo pela muito",
  ),
};

function words(list: string): ReadonlySet<string> {
  return new Set(list.split(" "));
}

/**
 * Words that are a language's own but say nothing about it when found elsewhere. Dutch's commonest
 * function words are also Spanish, English, French or German ones ("de", "en", "is", "of", "in"), so
 * the Dutch list above keeps only words no other catalogue language has, and a Dutch sentence would
 * read as Spanish or English. Counting these as Dutch's own fixes that without making any of them a
 * sign of Dutch inside another language's text, so the other languages' measurement is unchanged.
 */
const OWN_ONLY: Record<string, ReadonlySet<string>> = {
  ro: words(
    "a ar ale al au care cel cu de din doar după este fost fără la lor mai ne pe pentru prin să se și sunt ta te în între unui unde un unei o or ori orice sau serviciile toate va vor",
  ),
  pl: words(
    "a aby albo ale ani aż bez bo bowiem bądź by być co czy dla do gdy gdyby gdzie i ich im iż jak jednak jeśli jeżeli już kiedy kto lub lecz ma mimo na nad nie niż o od oraz po pod podczas ponad przez przy się są tam ten to tu w we za z ze że żeby",
  ),
  el: words(
    "ο η το οι τα του της των τον την τη τους τις ένας μια ένα ενός μίας και ή κι αλλά όμως να θα αν εάν όταν που πως ότι ό,τι για με σε από προς ως μέχρι έως χωρίς κατά μετά πριν μέσα πάνω κάτω ανά μην μη δεν δε μου σου μας σας τους τις",
  ),
  hr: words(
    "a ako ali bez bi bila bile bili bilo bio bismo biste će ćemo ćete da do ga gdje i ili im iz ja je jer joj ju kad kako kao kod koji koja koje kroz li me mi mu na nad nam nas ne nego ni o od on ona oni pa po pod prema pri sa sam se si smo ste su što te ti u uz za",
  ),
  hu: words(
    "a az egy és vagy de hanem viszont hogy ha mert mivel bár habár pedig csak is sem se nem még már majd meg mint amíg amikor ahol ahogy amit amely amelyik aki ami akik amelyek amik ez azt ezt azok ezek ő ők én te mi ti között alatt fölött mellett nélkül után előtt szerint",
  ),
  nl: words("de en van in is op te die met of als er aan om tot dan door zo dit nu wat wie kan moet zal"),
  lt: words(
    "ir ar bet o kad nes jei kai kur kaip su be iš į ant po per prie dėl yra buvo bus gali turi kurie kuris kurios šis ši šie taip pat dar jau tik nei arba",
  ),
  bg: words(
    "и или но а че ако когато където как с със без от до на в във за по при след преди между не са е бе ще може трябва който която което които този тази това тези също още вече само като",
  ),
  sl: words(
    "in ali pa ter da če ko kjer kako s z brez iz do na v za po pri med ne so je bo bodo lahko mora ki kateri katera katero ta te to ti tudi še že samo kot",
  ),
  et: words(
    "ja ning või ega aga kuid ent sest et kui kuna kuigi ehk kas ka siis vaid ainult isegi ei jah on olen oled oleme olete olin olid oli olime olite olnud olema ole oleks oleksin oleksid pole polnud minu sinu tema meie teie nende ma sa ta me te nad mind sind teda meid teid neid mulle sulle talle meile teile neile see need seda kes mis mille kelle mida keda kus kuhu kust kuidas miks millal nii siin seal enne pärast kuni ilma üle all kaudu",
  ),
  fi: words(
    "ja tai vai mutta että jotta koska kun jos vaikka sekä eli sillä kuin vaan joten silläkin kuitenkin myös vain jopa sekäkin eikä ei en et emme ette eivät ole on olen olet olemme olette ovat olla oli olin olit olimme olitte olivat olisi se sen sitä siinä siitä siihen ne niiden niitä tämä tämän tätä nämä nuo tuo joka mikä mitä missä mistä mihin kuka kenelle kenen minä sinä hän me te he itse kaikki jokin joku jokainen kanssa ilman ennen jälkeen mukaan varten kautta",
  ),
  da: words(
    "og eller men at som der det den de en et jeg du han hun vi i dem os dig mig sig man min mit mine din dit dine sin sit sine hans hendes vores jeres deres er var være været bliver blev blive har havde have haft til fra af med for på om ved under over mellem gennem efter før hos mod uden inden blandt omkring bag siden indtil ifølge hvis når fordi mens da end så ikke også kun både enten hver hvad hvem hvor hvordan hvilken hvilket hvilke hvis",
  ),
  lv: words(
    "un vai bet arī ar bez no uz pie pa par pēc pirms līdz starp caur pret zem virs ap aiz gar dēļ kopš labad ja jo ka lai kaut gan tā kā kad kur kamēr tiklīdz kas ko kam kāds kura kurš kuru kuri kuras es tu viņš viņa mēs jūs viņi viņas man tev mums jums viņiem viņām mans tavs mūsu jūsu viņu savs sevi sev šis šī tas tā tie tās šie šīs ir bija būs būtu būt esmu esi esam esat nav ne",
  ),
  sv: words(
    "och att det som en ett i på av till för med om från utan över under mellan genom mot hos vid efter före inom utanför enligt är var vara varit vore blir blev bli blivit har hade ha jag du han hon den vi ni de dem man mig dig sig oss er min mitt mina din ditt dina vår vårt våra deras sin sitt sina inte ingen inget inga alla någon något några varje samma eller men samt än när där här då så hur vad vem",
  ),
  cs: words(
    "a i ani ale avšak nebo či anebo že aby když pokud protože jelikož zda jestli než až jak jako tedy proto tak též také však v ve z ze s se k ke o u na do od po pod nad před za mezi přes pro bez při podle proti já ty on ona ono my vy oni ony nás vás nám vám mě mně tě sebe si svůj ten ta to tento který kdo co je jsou jsem jsi jsme jste byl byla bylo být",
  ),
  sk: words(
    "a aj i ani ale no alebo či že aby keby ak keď kým hoci lebo pretože než ako bez do od k ku v vo na nad pod pred za z zo s so o u pri pre cez medzi po podľa ja ty on ona ono my vy oni ony sa si seba sebe svoj môj tvoj jeho jej náš váš ich kto čo ktorý aký ten tá to tí tie tento každý nie som si je sme ste sú bol bola bolo boli byť bude",
  ),
};

/**
 * How many distinct foreign function words make a text read as another language.
 *
 * Measured, not chosen: across the 2,085 pieces of prose in the 101 real editions, no text correctly
 * written in its own language reaches two — 84 reach exactly one, always a coincidence ("es" and "an"
 * are German words as well as Spanish and English ones). A sentence left in the wrong language scores
 * far higher: at two, 99 % of real sentences of twenty words or more are caught. Two is therefore the
 * first value above the noise, and the margin is one word, which is why the particles of official
 * names are taken out below before counting.
 */
export const FOREIGN_WORDS_LIMIT = 2;

/** The property names that hold a URL. There is no `httpsUrl` property: that is the schema's type. */
const URL_KEYS = new Set(["url", "accessUrl", "sourceUrl"]);
/** Strings that are not prose: a search query is typed into a search engine, not read. */
const NOT_PROSE_KEYS = new Set([...URL_KEYS, "query"]);

/**
 * Characters that must never reach the page: the C0 and C1 ranges, including the tabs and newlines
 * that come with text copied out of a PDF, and the invisible spaces and joiners that survive a copy
 * from a web page. U+FFFD is the replacement character, which means the text was already lost once.
 */
// oxlint-disable-next-line no-control-regex -- finding control characters is the point of the rule
const CONTROL = /[\u0000-\u001F\u007F-\u009F​-‍⁠﻿�]/u;
/** UTF-8 read as Latin-1 or Windows-1252: "Ã©" for "é", "â€™" for "’", "Â " for a no-break space. */
const MOJIBAKE = /Ã[\u0080-¿]|â€|â‚¬|Â[ -¿]/u;
const MARKUP = /<\/?[a-z][a-z\d]*(?:\s[^<>]*)?\/?>|&(?:[a-z]+|#\d+|#x[\da-f]+);|\*\*|\]\(|^#{1,6}\s|`/imu;
const PLACEHOLDER = /\b(?:TODO|TBD|FIXME|XXX)\b|[Ll]orem ipsum/u;
const TRACKING = /[?&](?:utm_[a-z]+|fbclid|gclid|mc_cid|mc_eid|_ga|_gl)=|#:~:text=/iu;
const WORD = /\p{L}+(?:['’-]\p{L}+)*/gu;
/** Links, paths and names in quotation marks may be in any language. */
const NOT_OWN_WORDS = /https?:\/\/\S+|\S+\/\S*|«[^»]*»|“[^”]*”|„[^“”]*[“”]|"[^"]*"/gu;
/**
 * A particle inside an official name: the "do" of "Consellería do Medio Rural", the "del" of
 * "Institut Català del Sòl". Spanish prose about Galicia, Catalonia or the Basque Country carries
 * these constantly, and they are part of the body's name, not the language of the sentence. Taking
 * them out costs almost nothing in sensitivity — 99.0 % to 98.8 % of long misplaced sentences — and
 * removes the one false alarm the real corpus comes closest to.
 */
const NAME_PARTICLE = /(?<=\p{Lu}[\p{L}-]*[,;:]?\s)\p{Ll}{1,4}(?=\s\p{Lu})/gu;

/**
 * Every problem in `data` — a parsed edition file or brief — whose prose is written in `language`,
 * each as "<JSON pointer>: <what is wrong>".
 */
export function textProblems(data: unknown, language: string): string[] {
  const problems: string[] = [];
  walk(data, "", "", false, (pointer, key, inQuote, text) => {
    for (const problem of stringProblems(text, key, inQuote, language)) problems.push(`${pointer || "/"}: ${problem}`);
  });
  return problems;
}

type Visit = (pointer: string, key: string, inQuote: boolean, text: string) => void;

function walk(value: unknown, pointer: string, key: string, inQuote: boolean, visit: Visit): void {
  if (typeof value === "string") visit(pointer, key, inQuote, value);
  else if (Array.isArray(value)) {
    // An array keeps its property's key and quote state: the strings of `quotes` are still quotes.
    value.forEach((item, index) => walk(item, `${pointer}/${index}`, key, inQuote, visit));
  } else if (value && typeof value === "object") {
    for (const [child, item] of Object.entries(value)) {
      walk(item, `${pointer}/${escapeKey(child)}`, child, inQuote || child === "quotes", visit);
    }
  }
}

const escapeKey = (key: string): string => key.replaceAll("~", "~0").replaceAll("/", "~1");

function stringProblems(text: string, key: string, inQuote: boolean, language: string): string[] {
  const problems: string[] = [];
  const control = CONTROL.exec(text);
  if (control) problems.push(`contains the invisible or control character U+${codePoint(control[0])}; keep text on one line and retype it`);
  const broken = MOJIBAKE.exec(text);
  if (broken) problems.push(`contains "${broken[0]}", text decoded with the wrong encoding; copy it again as UTF-8`);
  if (!text.trim()) return [...problems, "is empty"];
  if (text !== text.trim()) problems.push("starts or ends with a space");
  if (URL_KEYS.has(key)) {
    if (/\s/u.test(text)) problems.push("is a URL with a space in it");
    const tracking = TRACKING.exec(text);
    if (tracking) problems.push(`is a URL with the tracking or highlight part "${tracking[0]}"; cite the plain address`);
  }
  if (inQuote || NOT_PROSE_KEYS.has(key)) return problems;
  if (/ {2}/u.test(text)) problems.push("has two spaces in a row");
  const markup = MARKUP.exec(text);
  if (markup) problems.push(`contains the markup "${markup[0]}"; the site shows text as written`);
  const placeholder = PLACEHOLDER.exec(text);
  if (placeholder) problems.push(`contains the placeholder "${placeholder[0]}"`);
  const foreign = foreignLanguage(text, language);
  if (foreign) {
    const found = foreign.words.map((word) => `"${word}"`).join(", ");
    problems.push(
      `reads as ${LANGUAGE_NAMES[foreign.language]} (${found}), not ${LANGUAGE_NAMES[language]}; prose is written in the territory's language and only quotes keep the language of the page`,
    );
  }
  return problems;
}

const codePoint = (char: string): string => (char.codePointAt(0) ?? 0).toString(16).toUpperCase().padStart(4, "0");

export type ForeignWords = { language: string; words: string[] };

/**
 * For each other catalogue language, the distinct function words of that language in `text` that are
 * not words of `language`, most first. Empty when `language` has no word list.
 *
 * The threshold is applied by `foreignLanguage`, not here, so `npm run measure -- language` can report
 * the whole distribution — including the counts below the threshold, which are what justify it. The
 * check and the measurement therefore read the same code and cannot drift apart.
 *
 * `keepNameParticles` exists only for that measurement, to show what removing them costs. The check
 * always removes them: see decisions/006.
 */
export function foreignWordCounts(text: string, language: string, options: { keepNameParticles?: boolean } = {}): ForeignWords[] {
  const listed = FUNCTION_WORDS[language];
  if (!listed) return [];
  const own = new Set([...listed, ...(OWN_ONLY[language] ?? [])]);
  const withoutQuoted = text.replaceAll(NOT_OWN_WORDS, " ");
  const prose = options.keepNameParticles ? withoutQuoted : withoutQuoted.replaceAll(NAME_PARTICLE, " ");
  const tokens = new Set(
    (prose.match(WORD) ?? [])
      // Codes and acronyms in capitals (TO_CHECK, UPA, SRE01) are not words of any language.
      .filter((token) => token !== token.toUpperCase())
      .map((token) => token.toLowerCase())
      .filter((token) => token.length > 1 && !own.has(token)),
  );
  const counts: ForeignWords[] = [];
  for (const [other, list] of Object.entries(FUNCTION_WORDS)) {
    if (other === language) continue;
    const found = [...tokens].filter((token) => list.has(token));
    if (found.length) counts.push({ language: other, words: found });
  }
  return counts.toSorted((a, b) => b.words.length - a.words.length);
}

/**
 * The catalogue language `text` slips into: the language with the most foreign function words, once at
 * least `FOREIGN_WORDS_LIMIT` of them are present. Undefined when the text reads as its own language.
 *
 * What this cannot do, and no threshold would fix: tell Galician or Catalan from Spanish. They share
 * most of their function words with it, so a paragraph left in the language of a Spanish region reads
 * as Spanish here. The check is for a text left in another of the catalogue's languages, which is
 * the mistake that actually happens when one researcher works through several countries.
 */
export function foreignLanguage(text: string, language: string): ForeignWords | undefined {
  const [best] = foreignWordCounts(text, language);
  return best && best.words.length >= FOREIGN_WORDS_LIMIT ? best : undefined;
}
