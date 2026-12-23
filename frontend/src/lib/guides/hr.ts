/** The questions for HR: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const hrGuide = build("HR", "hr", [
  {
    slug: "prijenos-opg-a",
    title: "Prijenos OPG-a i nasljeđivanje",
    hint: "Novi nositelj, porez i državno zemljište",
    about:
      "Kako se mijenja nositelj ili prenosi cijeli OPG, što portal gov.hr navodi o porezu na nasljedstva i darove i gdje su natječaji za državno zemljište.",
    stretches: [
      {
        ask: [
          ["Koja pravila uređuju promjenu nositelja i prijenos OPG-a?", "hr-promjena-nositelja-i-prijenos-opg-a"],
          ["Tko može postati novi nositelj?", "hr-promjena-nositelja-i-prijenos-opg-a", "whoCanUseIt"],
          ["Kome se prijavljuje promjena nositelja?", "hr-promjena-nositelja-i-prijenos-opg-a", "howToAccess"],
          ["Plaća li se porez na naslijeđenu ili darovanu nekretninu?", "hr-porez-na-nasljedstva-i-darove"],
          ["Gdje su natječaji za državno poljoprivredno zemljište?", "hr-zakup-prodaja-drzavnog-poljoprivrednog-zemljista", "howToAccess"],
        ],
      },
    ],
  },
  {
    slug: "potpore-mladim-poljoprivrednicima",
    title: "Potpore mladim poljoprivrednicima",
    hint: "Uspostava, plaćanja i savjetovanje",
    about:
      "Iznos potpore za prvu uspostavu gospodarstva, tko je može tražiti, dodatna plaćanja za mlade i županijske potpore za osnivanje OPG-a.",
    stretches: [
      {
        title: "Nacionalne potpore",
        ask: [
          ["Kolika je potpora za uspostavu mladih poljoprivrednika?", "hr-75-01-uspostava-mladih-poljoprivrednika"],
          ["Tko može tražiti potporu za uspostavu?", "hr-75-01-uspostava-mladih-poljoprivrednika", "whoCanUseIt"],
          ["Koje dodatno plaćanje postoji za mlade poljoprivrednike?", "hr-30-01-dodatna-potpora-dohotku-mladi"],
          ["Mogu li novi poljoprivrednici dobiti prava na plaćanja?", "hr-nacionalna-rezerva-prava-na-placanja"],
          ["Tko savjetuje mlade poljoprivrednike?", "hr-savjetodavna-sluzba-mladi-poljoprivrednici"],
        ],
      },
      {
        title: "Županijske potpore",
        perRegion: "Tko može tražiti potporu za osnivanje OPG-a? ({place})",
        records: [
          ["Osječko-baranjska županija", "hr-obz-prvo-osnivanje-opg-a"],
          ["Splitsko-dalmatinska županija", "hr-sdz-potpora-osnivanju-opg-a"],
        ],
      },
    ],
  },
]);
