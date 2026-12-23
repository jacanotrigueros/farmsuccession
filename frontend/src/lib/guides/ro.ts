/** The questions for RO: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const roGuide = build("RO", "ro", [
  {
    slug: "vanzarea-si-preluarea-terenului-agricol",
    title: "Vânzarea și preluarea terenului agricol",
    hint: "Preempțiune, transferul exploatației și terenurile statului",
    about:
      "Cum se vinde un teren agricol extravilan, ce termen există pentru anunțarea APIA la transferul fermei și cum se cer terenuri ale statului.",
    stretches: [
      {
        title: "Vânzare și transfer",
        ask: [
          ["Cum se vinde un teren agricol extravilan?", "ro-ads-vanzare-teren-agricol-preemptiune"],
          ["Unde se depune oferta de vânzare?", "ro-ads-vanzare-teren-agricol-preemptiune", "howToAccess"],
          ["Ce se întâmplă cu plata APIA dacă ferma este transferată?", "ro-apia-transfer-exploatatie"],
        ],
      },
      {
        title: "Teren pentru a începe",
        ask: [
          ["Pot tinerii fermieri să ia teren de la stat?", "ro-ads-terenuri-stat-tineri-fermieri"],
          ["Cine poate cere terenuri ale statului?", "ro-ads-terenuri-stat-tineri-fermieri", "whoCanUseIt"],
          ["Cum se închiriază o pajiște comunală?", "ro-inchiriere-pajisti-comunale"],
        ],
      },
    ],
  },
  {
    slug: "sprijin-tineri-fermieri",
    title: "Sprijin pentru tinerii fermieri",
    hint: "Instalare, investiții, plăți și cursuri",
    about: "Valoarea sprijinului pentru instalare, cine îl poate cere, plata APIA pentru tineri și unde se găsesc cursuri de calificare.",
    stretches: [
      {
        title: "Sprijin financiar",
        ask: [
          ["Cât este sprijinul pentru instalarea tinerilor fermieri?", "ro-afir-dr30-instalarea-tinerilor-fermieri"],
          ["Cine poate cere sprijinul DR-30?", "ro-afir-dr30-instalarea-tinerilor-fermieri", "whoCanUseIt"],
          ["Cum se depune cererea?", "ro-afir-dr30-instalarea-tinerilor-fermieri", "howToAccess"],
          ["Cine poate cere sprijinul pentru investiții DR-12?", "ro-afir-dr12-investitii-tineri-fermieri", "whoCanUseIt"],
          ["Ce plată anuală există pentru tinerii fermieri?", "ro-apia-pd-03-tineri-fermieri"],
        ],
      },
      {
        title: "Cursuri și consiliere",
        ask: [
          ["Unde găsesc cursuri de calificare în agricultură?", "ro-daj-cursuri-formare-profesionala"],
          ["Cine poate urma cursurile gratuite pentru șomeri?", "ro-anofm-cursuri-gratuite-agricultura", "whoCanUseIt"],
          ["Consultanța din zona montană este gratuită?", "ro-anzm-consultanta-zona-montana", "notes"],
        ],
      },
    ],
  },
]);
