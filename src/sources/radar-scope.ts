/** What this directory wants to hear about from the grants register. Titles are matched without accents. */
import type { Scope } from "./bdns.ts";
import type { EuropeScope } from "./europe.ts";

export const SCOPE: Scope = {
  queries: ["agricultores agricultoras agrario", "agraria agrícola ganaderos", "relevo agricultores"],
  topic: /agri|agrari|agricult|ganader|explotaci|tierras|labrad|nekazar/u,
  // Social programmes for young offenders also speak of placing them in farm work.
  exclude: /medidas judiciales/u,
  signal:
    /jove|joves|xove|mozos|mozas|gazte|relevo|relleu|remuda|primera instalacion|incorporacion|cese de actividad|banco de tierras|traspaso/u,
};

/** The same interest in the languages of the other registers. */
export const EUROPE: EuropeScope = {
  netherlands: { topic: /landbouw|boer|agrar/u, signal: /jonge|overname|opvolg|vestiging/u },
  germany: {
    topic: /landwirt|agrar|hofnachfolg|hofuber/u,
    signal: /junglandwirt|junge[nr]? landwirt|nachfolg|hofuber|existenzgrund|niederlassung/u,
  },
  greece: { subjects: ["νέων γεωργών"], topic: /γεωργ/u, signal: /^.{0,40}(προσκληση|προκηρυξη)/u },
  slovakia: { topic: /polnohospod|farmar/u, signal: /mlad|generacn|zacinajuc/u },
  france: {
    keywords: ["jeune agriculteur", "installation agricole", "transmission exploitation agricole"],
    topic: /agri|exploitation|fermier/u,
    signal: /jeune|installation|transmission|reprise|cession/u,
  },
};
