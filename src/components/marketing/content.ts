export const productLinks = [
  {
    href: "/product/clinical",
    title: "Clinical records",
    text: "Demographics, allergies, vitals, notes, and prescriptions on one chart.",
  },
  {
    href: "/product/scheduling",
    title: "Scheduling",
    text: "A week board, doctor hours, and a status from booked to complete.",
  },
  {
    href: "/product/pharmacy",
    title: "Pharmacy & inventory",
    text: "Catalog, suppliers, reorder levels, and a dispense that moves the count.",
  },
  {
    href: "/product/lab",
    title: "Laboratory",
    text: "Test catalog, orders, and results the floor can read without a phone call.",
  },
  {
    href: "/product/billing",
    title: "Billing & claims",
    text: "Invoice lines, payments, and the claim status sitting on the same bill.",
  },
  {
    href: "/product/staff",
    title: "Staff & roster",
    text: "Departments, a directory, and the weekly roster the charge nurse opens.",
  },
] as const;

export const solutionLinks = [
  {
    href: "/solutions/hospitals",
    title: "Hospitals",
    text: "Wards, a night roster, pharmacy, lab, and a bill that leaves with the chart.",
  },
  {
    href: "/solutions/clinic-networks",
    title: "Clinic networks",
    text: "Several sites, one front desk pattern, and a schedule that does not double-book a clinician.",
  },
  {
    href: "/solutions/diagnostic-centers",
    title: "Diagnostic centres",
    text: "Orders in, specimens collected, results back on the chart that asked.",
  },
] as const;

export const moreLinks = [
  { href: "/resources", title: "Journal", text: "Essays on the discharge bill, the roster, the shelf, and the audit row." },
  { href: "/integrations", title: "Integrations", text: "What sits beside MediCore, and what the product does not connect to." },
  { href: "/faq", title: "FAQ", text: "Tenancy, claims, roles, and the controls we do not claim." },
  { href: "/changelog", title: "Changelog", text: "What changed in the product, dated." },
  { href: "/careers", title: "Careers", text: "Open roles. Implementation, clinical product, and the security review." },
  { href: "/partners", title: "Partners", text: "Groups who implement MediCore in a building they already know." },
  { href: "/about", title: "About", text: "What we build, and how an implementation actually runs." },
] as const;

export const metrics = [
  { value: "18 min", label: "Door to room, in the story", note: "A fictional morning at Northbridge, not a published study" },
  { value: "214", label: "Beds on one tenant", note: "Ward roster and the bill stay in the same organization" },
  { value: "6", label: "Desks on one chart", note: "Reception, nursing, physician, lab, pharmacy, billing" },
  { value: "8", label: "Roles, not one login", note: "Each person opens the work their job actually does" },
] as const;

export const workflow = [
  {
    index: "01",
    title: "Reception finds the chart",
    text: "Luis searches by name, MRN, or phone. The visit is booked against a doctor who is actually on the board that hour, and the overlap check refuses a second patient in the same slot.",
  },
  {
    index: "02",
    title: "Nursing writes on the same record",
    text: "Vitals land on the chart the physician will open. Allergies are already there, with a severity, so the note does not start from a blank page or a paper wristband.",
  },
  {
    index: "03",
    title: "The lab order stays with the visit",
    text: "A CBC is ordered from the catalog, moves through collected and in progress, and the result is entered against that order. The floor does not chase it through a shared inbox.",
  },
  {
    index: "04",
    title: "Pharmacy dispenses what the shelf holds",
    text: "The prescription lists drug, dose, and quantity. Dispensing checks the count first and then decrements it. A medicine at its reorder level shows up before the window runs out.",
  },
  {
    index: "05",
    title: "Billing closes from the encounter",
    text: "Lines, payments, and the remaining balance live on the invoice. Claim status is recorded beside them. The cashier is not reconstructing the visit from three other systems at 6 p.m.",
  },
] as const;

export const modules = [
  {
    id: "records",
    index: "01",
    title: "Patient records",
    kicker: "The chart",
    lede: "One record holds who the person is and what the building has already learned about them.",
    body: "Demographics, emergency contact, and insurance sit next to allergies, history, vitals, SOAP notes, and prescriptions. Reception can update a phone number without opening the clinical note. A physician sees the allergy before writing the drug. The MRN is the handle every other module uses, so the appointment, the lab order, and the invoice point at a person, not a free-text name.",
    floor: "Opened first by the front desk and by nursing. Physicians sign the note. They do not retype the allergy.",
    points: [
      "Search by name, MRN, or phone",
      "Allergies with severity, history, vitals, and notes",
      "Prescriptions tied to the catalog the pharmacy stocks",
    ],
  },
  {
    id: "scheduling",
    index: "02",
    title: "Scheduling",
    kicker: "The board",
    lede: "The week is a board of real hours, not a list of wishes.",
    body: "Each doctor has hours. Appointments carry a reason and a status — scheduled, checked in, in progress, completed, cancelled, no-show. Booking refuses a second patient on top of an existing slot. The day view on the dashboard is the same data the calendar uses, filtered to the physician when a physician is the one signed in.",
    floor: "Reception runs the board. Nursing watches who has arrived. A doctor’s morning is their own list.",
    points: [
      "Week calendar and a list of the same visits",
      "Doctor availability, edited by the people who staff the clinic",
      "Statuses from check-in through complete",
    ],
  },
  {
    id: "billing",
    index: "03",
    title: "Billing & claims",
    kicker: "The bill",
    lede: "The invoice is a document with lines, payments, a balance, and a claim status.",
    body: "An accountant issues the bill from the patient, adds lines, records a payment, and sees what is still outstanding. Claim status — drafted, submitted, approved, denied — sits on that invoice. MediCore keeps the status the billing office is working. It does not submit to a clearinghouse. That boundary is deliberate: the book of record stays accurate even when the payer connection lives somewhere else.",
    floor: "Accounts works the queue. An admin can see outstanding next to what was collected this month.",
    points: [
      "Line items, payments, and a running balance",
      "Claim status on the invoice, not in a side spreadsheet",
      "Month’s collections and open balances on the dashboard",
    ],
  },
  {
    id: "pharmacy",
    index: "04",
    title: "Pharmacy & inventory",
    kicker: "The shelf",
    lede: "A dispense is not finished until the count on the shelf has moved.",
    body: "Medicines have a form, a supplier, a quantity on hand, and a reorder level. Low stock is anything at or under that level — the dashboard lists those items by name, not as a single red badge with no contents. Dispensing a prescription checks the quantity first. Suppliers stay on the record so the purchase order has somewhere to go.",
    floor: "The pharmacist’s queue is active prescriptions. Reception does not see the shelf. The pharmacist does not need the general ledger.",
    points: [
      "Catalog, suppliers, and stock adjustments",
      "Reorder alerts with the item name and the count",
      "Dispense decrements inventory",
    ],
  },
  {
    id: "laboratory",
    index: "05",
    title: "Laboratory",
    kicker: "The bench",
    lede: "An order is a list of tests with a status, and a result is typed onto that order.",
    body: "The catalog names the test. The order names the patient and the tests asked for. Status moves from ordered to collected, in progress, and resulted. The result and a short note are entered per test. Pending orders are a number on the dashboard and a queue on the lab bench, so “the CBC is back” is a status, not a conversation in the corridor.",
    floor: "Technicians result the order. Clinicians read it from the chart side of the house.",
    points: [
      "Test catalog and orders per patient",
      "Structured result entry",
      "Open orders counted for the people who run the bench",
    ],
  },
  {
    id: "staff",
    index: "06",
    title: "Staff & HR",
    kicker: "The roster",
    lede: "The people who work the building are a directory, a department, and a shift.",
    body: "Departments group the house. The directory is the staff you can assign. The weekly roster says who is in pharmacy on Thursday from 08:00 to 16:00, and whether that shift is day, evening, or night. It is the list the charge nurse will actually open, because it is the current week and the names match the user accounts.",
    floor: "An organization admin maintains departments and the roster. Everyone else shows up on it.",
    points: [
      "Departments and a staff directory",
      "Weekly shifts with start, end, and type",
      "The same people who sign in are the people on the roster",
    ],
  },
  {
    id: "analytics",
    index: "07",
    title: "Analytics",
    kicker: "The morning figures",
    lede: "The dashboard is the work this role is responsible for, and nothing else.",
    body: "An administrator sees active patients, today’s appointments, collections, outstanding balances, low stock, open lab orders, and prescriptions waiting to be dispensed. A physician sees their own day. A pharmacist sees the shelf and the queue. Revenue is billed against collected for six months. Visit volume is the next seven days. The charts use the same records the modules write — there is no separate reporting warehouse to drift out of date.",
    floor: "You get the strip of figures your permission allows. A missing card means that work is someone else’s.",
    points: [
      "Role-filtered figures, schedule, and alerts",
      "Billed versus collected, six months",
      "Visit volume for the week ahead",
    ],
  },
] as const;

export const solutions = [
  {
    id: "hospitals",
    index: "01",
    eyebrow: "Hospitals",
    title: "The ward, the night shift, and the bill leave together.",
    lede: "A community hospital does not fail because it lacks software. It fails because the roster, the chart, the pharmacy count, and the invoice each live in a tool that closes at a different time.",
    paragraphs: [
      "MediCore keeps those four in one organization. Departments exist so pharmacy is not the same list as the medical floor. The weekly roster is how the night charge knows who is actually in the building. Lab orders and prescriptions attach to the patient the bed already has. Billing reads that same patient when the invoice is issued.",
      "St. Brigid Medical Center, 214 beds, runs the house this way: reception books against real hours, nursing records vitals on the chart, and accounts can see what is still outstanding without asking the ward clerk to export a spreadsheet at shift change.",
    ],
    facts: [
      ["Departments", "Floor, pharmacy, lab, billing"],
      ["Roster", "Day, evening, and night shifts"],
      ["Close of day", "Invoice, payment, and claim status"],
    ],
  },
  {
    id: "clinics",
    index: "02",
    eyebrow: "Multi-specialty clinics",
    title: "Several services. One front desk. No double-booked room.",
    lede: "A clinic with internal medicine, pediatrics, and a procedure afternoon shares a waiting room and does not share a physician’s hour.",
    paragraphs: [
      "Doctor hours are per person. The overlap check is per doctor, so Dr. Shah’s 09:10 and Dr. Blake’s 09:10 can both exist, and a second patient cannot land on Shah. The front desk searches one directory. The chart follows the patient between services instead of being re-registered because the specialty changed.",
      "Harbor-style groups — several clinicians, one organization admin, a receptionist who should not see the general ledger — map directly onto the roles. The receptionist runs the board. The accountant sees invoices. The clinician sees the day and the chart.",
    ],
    facts: [
      ["Front desk", "One search across the whole clinic"],
      ["Clinicians", "Each opens only their board"],
      ["Billing", "Separate role, same patient"],
    ],
  },
  {
    id: "labs",
    index: "03",
    eyebrow: "Diagnostic labs",
    title: "The order that went out is the result that comes back.",
    lede: "A lab loses time when the requisition, the specimen, and the number live in three places and the clinician hears the result by phone.",
    paragraphs: [
      "In MediCore the catalog is the menu, the order is the requisition, and the result is typed onto the test that was asked for. Status is ordered, collected, in progress, or resulted. Open orders are a queue with a count, which is what a bench lead looks at between runs — not a chart of “efficiency.”",
      "A diagnostic lab attached to a hospital uses the same patient the ward registered. A standalone lab still has an organization, a directory, and orders. The product does not drive the analyzer. It keeps the record the technologist signs and the clinician reads.",
    ],
    facts: [
      ["Catalog", "The tests you actually run"],
      ["Queue", "Ordered, collected, in progress"],
      ["Result", "Value and note, per test"],
    ],
  },
  {
    id: "pharmacies",
    index: "04",
    eyebrow: "Pharmacies",
    title: "Hand over what the shelf can spare.",
    lede: "A prescription that cannot be filled is a conversation. A prescription that decrements a count is an operation.",
    paragraphs: [
      "The queue is active prescriptions: drug, dose, frequency, duration, quantity. Dispensing looks at quantity on hand first. If the inhalers are at the reorder level, that item is named on the dashboard, with the count beside the threshold, so purchasing is a list and not a surprise at 4 p.m.",
      "Suppliers stay on the medicine. Adjustments cover the shipment that arrived and the vial that broke. The pharmacist’s role does not include the payroll roster or another tenant’s patients. The organization boundary is the wall of the shop.",
    ],
    facts: [
      ["Queue", "Active prescriptions, not a paper spike"],
      ["Count", "On hand against reorder"],
      ["Supplier", "Who you call when the count drops"],
    ],
  },
] as const;

export const roles = [
  ["Reception", "Search, register, and the week’s board."],
  ["Nursing", "Vitals, allergies, and who has checked in."],
  ["Physician", "Today’s list, the chart, the note, the prescription."],
  ["Laboratory", "Orders waiting, results to enter."],
  ["Pharmacy", "What to dispense, and what is about to run out."],
  ["Accounts", "Invoices, payments, outstanding, claim status."],
  ["Organization admin", "Users, departments, roster, the whole house."],
  ["Platform admin", "Every tenant, and no one else’s clinical work mixed in."],
] as const;

export const testimonials = [
  {
    quote:
      "We stopped keeping the discharge list in a spreadsheet the week the invoice was issued from the same chart the ward had just closed.",
    name: "Helen Okoye",
    role: "Director of revenue cycle, Northbridge (fictional)",
  },
  {
    quote:
      "The night charge opens the roster, not a group text. If pharmacy is dark, the shift says so before the ED calls down.",
    name: "Martin Ellison",
    role: "House supervisor, Northbridge (fictional)",
  },
  {
    quote:
      "I do not want every module. I want today’s patients and a note that already knows the allergy. That is the screen I get.",
    name: "Dr. Amira Shah",
    role: "Internal medicine, Northbridge (fictional)",
  },
] as const;

export const tiers = [
  {
    name: "Clinic",
    price: "$420",
    unit: "per site, monthly",
    summary: "One location, a front desk, clinicians, and a billing desk.",
    points: ["Up to 25 staff accounts", "Patients, scheduling, and billing", "Claim status on the invoice", "Email support on business days"],
    featured: false,
  },
  {
    name: "Hospital",
    price: "$1,150",
    unit: "per site, monthly",
    summary: "Departments, a roster, pharmacy, and a laboratory queue.",
    points: ["Departments and weekly roster", "Pharmacy inventory and dispensing", "Laboratory catalog, orders, and results", "Audit log of clinical and financial writes"],
    featured: true,
  },
  {
    name: "Group",
    price: "On request",
    unit: "several organizations",
    summary: "More than one tenant, with a security review before go-live.",
    points: ["Separate organizations, separate charts", "Implementation on site", "Security review of the controls you rely on", "A named contact for the rollout"],
    featured: false,
  },
] as const;

export const comparison = [
  { feature: "Organizations", clinic: "1", hospital: "1", group: "Several, isolated" },
  { feature: "Staff accounts", clinic: "25", hospital: "As staffed", group: "As contracted" },
  { feature: "Patient records", clinic: "Yes", hospital: "Yes", group: "Yes" },
  { feature: "Scheduling and doctor hours", clinic: "Yes", hospital: "Yes", group: "Yes" },
  { feature: "Invoices, payments, claim status", clinic: "Yes", hospital: "Yes", group: "Yes" },
  { feature: "Pharmacy and inventory", clinic: "—", hospital: "Yes", group: "Yes" },
  { feature: "Laboratory orders and results", clinic: "—", hospital: "Yes", group: "Yes" },
  { feature: "Departments and weekly roster", clinic: "—", hospital: "Yes", group: "Yes" },
  { feature: "Audit log", clinic: "Billing events", hospital: "Clinical and financial", group: "Clinical and financial" },
  { feature: "Role-based access", clinic: "Yes", hospital: "Yes", group: "Yes" },
  { feature: "Security review", clinic: "—", hospital: "On request", group: "Included" },
] as const;

export const pricingFaqs = [
  {
    q: "Is each hospital’s data separate?",
    a: "Yes. Every clinical and financial query is filtered to the signed-in organization. A second clinic on the same MediCore installation cannot open the first clinic’s chart, stock, or invoices.",
  },
  {
    q: "Does the Clinic plan include pharmacy and lab?",
    a: "No. Clinic covers the front desk, the chart, the schedule, and billing. Pharmacy, laboratory, departments, and the weekly roster are on Hospital and Group.",
  },
  {
    q: "Do you submit claims to a payer?",
    a: "No. MediCore records claim status on the invoice — drafted, submitted, approved, denied — so the billing office has one book. A clearinghouse connection is not part of the product.",
  },
  {
    q: "Can a physician see only their own day?",
    a: "A doctor’s schedule and dashboard are limited to their appointments. Other roles see the slice their work requires. Navigation and routes follow the same permission map.",
  },
  {
    q: "How does a new organization start?",
    a: "Create the organization, name an admin, and that admin invites the desks. Group rollouts add an on-site implementation and a security review before go-live.",
  },
  {
    q: "What is the contract length?",
    a: "Clinic and Hospital are monthly, per site. Group is contracted. You can book a walkthrough before either one.",
  },
] as const;

export const securityFaqs = [
  {
    q: "Are you HIPAA certified?",
    a: "HIPAA does not certify software. MediCore runs the safeguards listed on this page: access control, tenant isolation, audit of important writes, hashed passwords, and signed sessions. A Group agreement includes a security review and a business-associate discussion before go-live. We do not print a certification badge we do not hold.",
  },
  {
    q: "Who can read a chart?",
    a: "The role map decides. Reception can register and schedule. Clinical roles read and write the chart. Pharmacy dispenses. Accounts bill. An organization admin manages users. A person without the permission is turned away from the route and from the query.",
  },
  {
    q: "What is encrypted?",
    a: "Passwords are hashed with bcrypt. The session cookie is signed. Traffic to the hosted application is TLS. We do not claim field-level encryption of clinical notes. Say so in the review if that control is a requirement.",
  },
] as const;

export const caseStudies = [
  {
    slug: "st-brigid",
    org: "St. Brigid Medical Center",
    place: "Columbus, Ohio",
    kind: "214-bed community hospital",
    title: "The discharge list left the spreadsheet.",
    summary:
      "Billing was reconstructing the day’s discharges from a ward spreadsheet and a separate invoice tool. The lag was two days. It is now the same chart.",
    figures: [
      ["2 days", "Previous lag from discharge to a draft invoice"],
      ["Same day", "Invoice opened from the chart the ward closed"],
      ["1 roster", "Night shift, pharmacy, and lab on one week"],
    ],
    paragraphs: [
      "St. Brigid’s revenue office kept a workbook named for the day of the week. The ward clerk exported who had left. Accounts retyped the encounter into the billing tool, then called pharmacy if a discharge prescription looked unfinished. The workbook was accurate until about 3 p.m., and then it was a guess.",
      "They put the patient, the prescription, and the invoice in one organization. Nursing still records vitals. Pharmacy still dispenses against the count. Accounts issue the bill from that patient instead of from the workbook. The claim status lives on the invoice, which is the only place the director of revenue cycle looks at 6 p.m.",
      "The house supervisor asked for one thing during implementation: the night roster had to show pharmacy’s hours, not a distribution list. The weekly shift is that list. If the bench is covered until 23:00, the roster says 23:00.",
    ],
  },
  {
    slug: "lumen",
    org: "Lumen Specialty Group",
    place: "Austin, Texas",
    kind: "Four-service clinic",
    title: "One waiting room, four boards, no second booking.",
    summary:
      "Internal medicine, pediatrics, dermatology, and a procedure afternoon shared a desk and three calendars. Double-books were a daily apology.",
    figures: [
      ["4", "Services on one front desk"],
      ["0", "Overlapping slots after the first month"],
      ["1 chart", "A patient seen in two services the same week"],
    ],
    paragraphs: [
      "Lumen’s front desk ran a paper day-sheet per clinician and a shared online calendar that nobody trusted after lunch. A patient booked into dermatology was registered again, with a second spelling of the last name, when they came back to internal medicine.",
      "Doctor hours are now per clinician. The overlap check refuses a second appointment on top of one that exists. Search is by name, MRN, or phone, across the whole group, so the second visit finds the first chart. Billing is a different role: the desk does not see the ledger, and the ledger still points at the right person.",
      "The office manager measures the change simply. The apology calls — “we sat you on top of someone else” — stopped being a line in the Monday meeting.",
    ],
  },
  {
    slug: "red-cedar",
    org: "Red Cedar Diagnostics",
    place: "Grand Rapids, Michigan",
    kind: "Hospital-attached laboratory",
    title: "The result is on the order that asked for it.",
    summary:
      "Results were called up to the floor and then typed into whichever note happened to be open. The bench had no queue, only a pile.",
    figures: [
      ["1 order", "Requisition, status, and result"],
      ["4 statuses", "Ordered, collected, in progress, resulted"],
      ["Named queue", "Open orders, not a pile of paper"],
    ],
    paragraphs: [
      "Red Cedar runs the lab for a neighboring hospital and a handful of clinics. The analyzer was never the problem. The requisition was a fax, the worksheet was a printout, and the result was a phone call that a nurse wrote in the margin of a note.",
      "Orders are placed against the patient and the test catalog. The bench works status: collected, then in progress, then a result and a note on that test. Clinicians read the result from the order. The phone is for the unexpected value, not for every CBC.",
      "They did not ask MediCore to talk to the analyzer. They asked for a queue the evening tech could hand to the morning tech without a verbal report.",
    ],
  },
] as const;

export const posts = [
  {
    slug: "discharge-before-the-workbook",
    title: "Close the discharge before the workbook does",
    date: "12 March 2026",
    kicker: "Billing",
    dek: "A day-of-discharge invoice is a chart problem, not a motivation problem. The workbook exists because the bill cannot see the ward.",
    paragraphs: [
      "Most revenue offices I sit with are not behind because they start late. They are behind because the list of who left the building is owned by the ward, and the invoice is owned by a different login. Someone copies one into the other. The copy is the delay.",
      "The useful test is petty and specific. At 4:30 p.m., can accounts open the patient who discharged at 2:10 and issue lines without asking the clerk to export a sheet? If the answer is no, another dashboard will not fix it. The invoice has to point at the same MRN the ward just closed.",
      "Claim status belongs on that invoice. Drafted, submitted, approved, denied — four words the biller already uses. Recording them next to the balance does not submit the claim to a payer. It stops the status living in a column of the workbook that gets sorted wrong on Fridays.",
      "When St. Brigid retired the weekday workbook, the first week felt slower, because people had to trust a screen they did not invent. The second week, the director stopped asking for the export. That is the whole rollout.",
    ],
  },
  {
    slug: "roster-the-night-charge-opens",
    title: "A roster the night charge will actually open",
    date: "2 February 2026",
    kicker: "Staff",
    dek: "If the night supervisor still texts pharmacy to ask who is in, the roster is a document, not a tool.",
    paragraphs: [
      "Rosters fail in a predictable way. They are designed in an office, printed on Monday, and obsolete by Tuesday because a swap happened in a group message. The night charge does not open the printout. They already know it is wrong.",
      "A roster that gets opened has three properties. It is the current week. The names are the people who can sign in, not a parallel list maintained by HR. And a shift has a start, an end, and a type — day, evening, night — so “pharmacy is covered” is a time, not a feeling.",
      "Departments matter more than job titles here. The medical floor and the lab can both have a “tech.” The roster has to say which bench. MediCore keeps department, person, date, and hours together for that reason.",
      "Do not add a chat feature to fix this. The text message is the workaround. The record of who is in the building is the product.",
    ],
  },
  {
    slug: "what-low-stock-should-mean",
    title: "What “low stock” should mean in a hospital pharmacy",
    date: "19 January 2026",
    kicker: "Pharmacy",
    dek: "A red badge that says 4 is not an alert. The item, the count, and the reorder level are the alert.",
    paragraphs: [
      "Pharmacy software loves a number in a red circle. Four items are low. Which four, and low compared with what? The technician still walks the shelf.",
      "A reorder level is a decision someone already made: below this count, we buy. Low stock is the list of medicines at or under that count, with the name and the quantity on hand. If albuterol is at 6 and the level is 12, the line says so. Purchasing can start from the line.",
      "Dispensing has to respect the same count. Handing over an inhaler and forgetting to decrement is how the list lies by Thursday. MediCore checks the quantity, then writes the dispense, then the shelf is lower. Adjustments exist for the shipment and the broken vial, and they are the same book.",
      "Suppliers are dull and necessary. The medicine remembers who you order it from. The alternative is a sticky note on the monitor, which is also software, just worse.",
    ],
  },
  {
    slug: "audit-that-survives-a-review",
    title: "An audit trail that survives a payer review",
    date: "8 December 2025",
    kicker: "Security",
    dek: "A log that says “user updated a record” is not a trail. The action, the entity, and the person are.",
    paragraphs: [
      "When a payer or a privacy officer asks what happened to an invoice, they are not asking for a graph. They are asking who changed it, what the change was called, and which record. A table of those three, plus a sentence, is the trail. A heatmap is a poster.",
      "MediCore writes that row for the important clinical and financial actions: a dispensed prescription, an issued bill, a seeded organization, a change to the chart. The row belongs to the same organization as the record. Another tenant’s auditor does not get a mixed log.",
      "This is not a claim that every click is captured, and it should not be sold that way. Key writes are. Read the security page for the controls that are real, including the ones we deliberately do not claim.",
      "If your review needs field-level encryption or a live clearinghouse, say that in the security conversation. The audit log will not pretend to be either one.",
    ],
  },
] as const;

export type Post = (typeof posts)[number];

export const footerColumns = [
  {
    title: "Product",
    links: [
      { href: "/product", label: "Overview" },
      ...productLinks.map((item) => ({ href: item.href, label: item.title })),
    ],
  },
  {
    title: "Solutions",
    links: solutionLinks.map((item) => ({ href: item.href, label: item.title })),
  },
  {
    title: "Company",
    links: [
      { href: "/customers", label: "Customers" },
      { href: "/pricing", label: "Pricing" },
      { href: "/security", label: "Security" },
      { href: "/about", label: "About" },
      { href: "/careers", label: "Careers" },
      { href: "/partners", label: "Partners" },
      { href: "/contact", label: "Book a walkthrough" },
    ],
  },
  {
    title: "Library",
    links: [
      { href: "/resources", label: "Journal" },
      { href: "/integrations", label: "Integrations" },
      { href: "/faq", label: "FAQ" },
      { href: "/changelog", label: "Changelog" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
] as const;
