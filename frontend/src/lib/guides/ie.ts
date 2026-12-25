/** The questions for IE: each one names the record of this edition that answers it. */
import { build } from "./build.ts";

export const ieGuide = build("IE", "en", [
  {
    slug: "transferring-a-farm",
    title: "Transferring a farm",
    hint: "Succession partnership, advice grant and leasing",
    about: "Help with the cost of succession advice, the succession farm partnership, long-term leasing and what to do when a farmer dies.",
    stretches: [
      {
        title: "Planning the transfer",
        ask: [
          ["Is there help with the cost of succession advice?", "ie-succession-planning-advice-grant"],
          ["Who can apply for the advice grant?", "ie-succession-planning-advice-grant", "whoCanUseIt"],
          ["What is a succession farm partnership worth?", "ie-succession-farm-partnership"],
          ["Who can register a succession farm partnership?", "ie-succession-farm-partnership", "whoCanUseIt"],
          ["Where can a family get advice on transferring the farm?", "ie-teagasc-succession-clinics"],
          ["Who helps the family when a farmer dies?", "ie-inheritance-enquiry-unit"],
        ],
      },
      {
        title: "Finding or letting land",
        ask: [
          ["How can I find a farmer or a farm outside the family?", "ie-land-mobility-service"],
          ["Is income from long-term leasing taxed less?", "ie-long-term-land-leasing-tax-relief"],
          ["Which leases qualify for the relief?", "ie-long-term-land-leasing-tax-relief", "whoCanUseIt"],
        ],
      },
    ],
  },
  {
    slug: "tax-on-transferring-a-farm",
    title: "Tax reliefs when a farm changes hands",
    hint: "Stamp duty, gift, inheritance and capital gains tax",
    about: "The reliefs from stamp duty, gift and inheritance tax and capital gains tax that the records document, and who can claim them.",
    stretches: [
      {
        title: "Receiving the farm",
        ask: [
          [
            "How much does agricultural relief reduce the taxable value of a gift or inheritance?",
            "ie-agricultural-relief-gift-inheritance-tax",
          ],
          ["Who qualifies for agricultural relief?", "ie-agricultural-relief-gift-inheritance-tax", "whoCanUseIt"],
          ["Do young trained farmers pay stamp duty?", "ie-young-trained-farmer-stamp-duty-relief"],
          ["What is the stamp duty between relatives?", "ie-consanguinity-stamp-duty-relief"],
          ["What must a relative do to keep the lower rate?", "ie-consanguinity-stamp-duty-relief", "whoCanUseIt"],
        ],
      },
      {
        title: "Handing it on",
        ask: [
          ["Do I pay capital gains tax when I pass on the farm?", "ie-capital-gains-retirement-relief"],
          ["Do I have to stop farming to get retirement relief?", "ie-capital-gains-retirement-relief", "whoCanUseIt"],
        ],
      },
    ],
  },
  {
    slug: "support-for-young-farmers",
    title: "Support for young farmers",
    hint: "Payments, entitlements, grants and the Green Cert",
    about: "Income support, payment entitlements, investment grants and training for farmers who are starting, with who can apply.",
    stretches: [
      {
        title: "Payments and grants",
        ask: [
          ["What is the income support for young farmers?", "ie-young-farmers-income-support"],
          ["Who can get it?", "ie-young-farmers-income-support", "whoCanUseIt"],
          ["Can a young farmer get payment entitlements?", "ie-national-reserve-young-farmer"],
          ["What grant is there for buildings and equipment?", "ie-young-farmer-capital-investment-scheme"],
          ["Who can apply for the investment grant?", "ie-young-farmer-capital-investment-scheme", "whoCanUseIt"],
        ],
      },
      {
        title: "Training",
        ask: [
          ["How do I get the Green Cert?", "ie-teagasc-green-cert"],
          ["Who can take the Green Cert?", "ie-teagasc-green-cert", "whoCanUseIt"],
        ],
      },
    ],
  },
]);
