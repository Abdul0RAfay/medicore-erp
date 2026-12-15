export const stories = [
  {
    slug: "northbridge",
    org: "Northbridge General Hospital",
    place: "Fictional · seeded tenant",
    kind: "Community hospital",
    title: "The discharge list and the invoice share an MRN.",
    summary:
      "Northbridge is the fictional hospital in the product’s seeded data. The story shows the ward, the pharmacy count, and the bill on one organization — not a measured customer result.",
    figures: [
      ["1 tenant", "Patients, stock, and invoices do not cross to Harborview"],
      ["Same chart", "The invoice is opened from the patient the ward closed"],
      ["Night roster", "Pharmacy hours are a shift, not a group text"],
    ],
    paragraphs: [
      "In the walkthrough, Northbridge’s revenue office used to keep a workbook named for the day of the week. The ward knew who had left. Accounts retyped the encounter. Pharmacy heard about a discharge prescription by phone. The workbook was accurate until mid-afternoon.",
      "The seeded organization puts the patient, the prescription, and the invoice in one tenant. Nursing records vitals. Pharmacy dispenses against the count. Accounts issue the bill from that patient. Claim status sits on the invoice. None of this is a published outcome from a live hospital. It is the shape of the data you can sign in and read.",
      "The house supervisor’s request in the story is small: the night roster has to show pharmacy’s hours. The weekly shift is that list. If the bench is covered until 23:00, the roster says 23:00.",
    ],
  },
  {
    slug: "harborview",
    org: "Harborview Family Clinic",
    place: "Fictional · seeded tenant",
    kind: "Outpatient clinic",
    title: "One front desk. A second booking is refused.",
    summary:
      "Harborview is the second fictional organization in the seed. Its chart does not open Northbridge’s patients. The story is about a shared waiting room and separate clinician hours.",
    figures: [
      ["Own chart", "Harborview’s patient is not on Northbridge’s directory"],
      ["Per clinician", "Two doctors can share 09:10. One doctor cannot"],
      ["Separate role", "The desk does not see the ledger"],
    ],
    paragraphs: [
      "Harborview’s front desk, in the story, ran a day-sheet per clinician. A patient seen in one service came back with a second spelling of the last name. The overlap was an apology, not a rule.",
      "Doctor hours are per person. The overlap check refuses a second appointment on top of one that exists. Search is by name, MRN, or phone inside this organization only. Sign in as Harborview’s admin after Northbridge and the directories do not match. That separation is the point of the tenant, and it is something you can check.",
      "Billing is a different role. The receptionist runs the board. The accountant sees invoices. The clinician sees the day and the chart. The story stops there. It does not claim a reduction in no-shows or a revenue lift.",
    ],
  },
  {
    slug: "plover",
    org: "Plover Diagnostic Centre",
    place: "Fictional · not a signed-in tenant",
    kind: "Diagnostic centre",
    title: "The result is typed onto the order that asked for it.",
    summary:
      "Plover is a fictional diagnostic centre told in the same voice as the seeded hospitals. It is not an account you can sign in to. It shows the lab queue the product actually keeps.",
    figures: [
      ["1 order", "Requisition, status, and result"],
      ["4 statuses", "Ordered, collected, in progress, resulted"],
      ["Not an analyzer", "The bench record, not the machine"],
    ],
    paragraphs: [
      "Plover’s problem, in the story, was the phone. The requisition was a fax, the worksheet was a printout, and the result was a call that a nurse wrote in the margin of a note. The analyzer was never the missing piece.",
      "In MediCore an order names the patient and the tests. Status moves from ordered to collected, in progress, and resulted. The value and a short note are entered on that test. Clinicians read the result from the order. Plover is an illustration of that queue. It is not a reference site, and it is not in the seed.",
      "A diagnostic centre attached to a hospital uses the same patient the ward registered. A standalone lab is still one organization. The product does not drive the scanner. It keeps the record the technologist signs.",
    ],
  },
] as const;

export type Story = (typeof stories)[number];
