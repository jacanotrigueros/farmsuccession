/** The questions for CY: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const cyGuide = build("CY", "el", [
  {
    slug: "klironomia-misthosi-kai-ekkinisi",
    title: "Κληρονομιά, μίσθωση και εκκίνηση στη γεωργία",
    hint: "Εγγραφή γης, μίσθωση και ενίσχυση νέων",
    about: "Πώς εγγράφεται η γη που κληρονομείται, πότε μεταβιβάζεται μια μίσθωση και ποια ενίσχυση υπάρχει για νέους γεωργούς.",
    stretches: [
      {
        title: "Γη",
        ask: [
          ["Πού βρίσκω οδηγίες για την εγγραφή γης από κληρονομιά;", "cy-inheritance-registration"],
          ["Ποιος υποβάλλει την αίτηση;", "cy-inheritance-registration", "howToAccess"],
          ["Μπορεί να μεταβιβαστεί μια εγγεγραμμένη μίσθωση;", "cy-lease-right-transfer"],
          ["Πόσο κοστίζει η μεταβίβαση μίσθωσης σε παιδί;", "cy-lease-right-transfer", "howToAccess"],
          ["Πώς ζητείται κρατική γη;", "cy-state-land-disposal", "howToAccess"],
        ],
      },
      {
        title: "Εκκίνηση",
        ask: [
          ["Ποια ενίσχυση υπάρχει για την πρώτη εγκατάσταση νέων γεωργών;", "cy-young-farmers-first-establishment"],
          ["Ποιοι είναι δικαιούχοι;", "cy-young-farmers-first-establishment", "whoCanUseIt"],
          ["Ποιος δίνει συμβουλές στους γεωργούς;", "cy-agricultural-extension"],
        ],
      },
    ],
  },
]);
