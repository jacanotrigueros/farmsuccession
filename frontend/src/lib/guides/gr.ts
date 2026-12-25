/** The questions for GR: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const grGuide = build("GR", "el", [
  {
    slug: "gi-kai-ekkinisi-sti-georgia",
    title: "Γη και εκκίνηση στη γεωργία",
    hint: "Παραχώρηση γης, φόρος και πρώτη εγκατάσταση",
    about:
      "Πώς παραχωρείται δημόσια αγροτική γη, πότε υπάρχει απαλλαγή από τον φόρο μεταβίβασης και ποια ενίσχυση προβλέπεται για νέους αγρότες.",
    stretches: [
      {
        title: "Γη",
        ask: [
          ["Παραχωρείται αγροτική γη με χαμηλό τίμημα;", "gr-low-cost-agricultural-land-use"],
          ["Ποιοι μπορούν να τη ζητήσουν;", "gr-low-cost-agricultural-land-use", "whoCanUseIt"],
          ["Πώς γίνεται η παραχώρηση με δημοπρασία;", "gr-public-land-use-auction"],
          ["Πότε απαλλάσσεται η αγορά αγροτικής γης από τον φόρο μεταβίβασης;", "gr-agricultural-land-transfer-tax-exemption"],
          ["Ποιος δικαιούται την απαλλαγή;", "gr-agricultural-land-transfer-tax-exemption", "whoCanUseIt"],
        ],
      },
      {
        title: "Εκκίνηση",
        ask: [
          ["Πόση είναι η ενίσχυση πρώτης εγκατάστασης;", "gr-p3-75-1-young-farmers"],
          ["Ποιους αφορά η ενίσχυση;", "gr-p3-75-1-young-farmers", "whoCanUseIt"],
          ["Πού μπορώ να εκπαιδευτώ στη γεωργία;", "gr-public-agricultural-vocational-schools"],
        ],
      },
    ],
  },
]);
