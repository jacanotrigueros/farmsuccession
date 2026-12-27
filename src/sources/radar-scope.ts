/** What this directory wants to hear about from the grants register. Titles are matched without accents. */
import type { Scope } from "./bdns.ts";

export const SCOPE: Scope = {
  queries: ["agricultores agricultoras agrario", "agraria agrícola ganaderos", "relevo agricultores"],
  topic: /agri|agrari|agricult|ganader|explotaci|tierras|labrad|nekazar/u,
  signal:
    /jove|joves|xove|mozos|mozas|gazte|relevo|relleu|remuda|primera instalacion|incorporacion|cese de actividad|banco de tierras|traspaso/u,
};
