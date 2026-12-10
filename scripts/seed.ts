import { hash } from "bcryptjs";

import { DEMO_ACCOUNTS, DEMO_PASSWORD, HARBORVIEW_SLUG, NORTHBRIDGE_SLUG } from "../src/config/demo";
import { connectDB } from "../src/lib/db";
import { Appointment, Availability } from "../src/modules/appointments/models/appointment.model";
import { AuditLog } from "../src/modules/audit/models/audit-log.model";
import { InsuranceClaim, Invoice, Payment } from "../src/modules/billing/models/billing.model";
import { LabOrder, LabTest } from "../src/modules/laboratory/models/laboratory.model";
import { Organization } from "../src/modules/organizations/models/organization.model";
import { User } from "../src/modules/organizations/models/user.model";
import { Allergy, MedicalHistory, Prescription, VisitNote, Vital } from "../src/modules/patients/models/emr.model";
import { Patient } from "../src/modules/patients/models/patient.model";
import { Dispense, Medicine, StockMovement, Supplier } from "../src/modules/pharmacy/models/pharmacy.model";
import { Department, Shift } from "../src/modules/staff/models/staff.model";

function at(dayOffset: number, hours: number, minutes = 0) {
  const date = new Date();
  date.setDate(date.getDate() + dayOffset);
  date.setHours(hours, minutes, 0, 0);
  return date;
}

function monthsAgo(count: number) {
  const date = new Date();
  date.setMonth(date.getMonth() - count);
  date.setDate(14);
  date.setHours(11, 0, 0, 0);
  return date;
}

function dayKey(offset: number) {
  const date = at(offset, 12);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

async function main() {
  await connectDB();
  const slugs = [NORTHBRIDGE_SLUG, HARBORVIEW_SLUG];
  const existing = await Organization.find({ slug: { $in: slugs } });
  const ids = existing.map((organization) => organization._id);
  const emails = DEMO_ACCOUNTS.map((account) => account.email);
  if (ids.length) {
    const scope = { organizationId: { $in: ids } };
    await Promise.all([
      User.deleteMany({ $or: [{ organizationId: { $in: ids } }, { email: { $in: emails } }] }),
      Patient.deleteMany(scope),
      Allergy.deleteMany(scope),
      MedicalHistory.deleteMany(scope),
      Vital.deleteMany(scope),
      VisitNote.deleteMany(scope),
      Prescription.deleteMany(scope),
      Appointment.deleteMany(scope),
      Availability.deleteMany(scope),
      Invoice.deleteMany(scope),
      Payment.deleteMany(scope),
      InsuranceClaim.deleteMany(scope),
      Supplier.deleteMany(scope),
      Medicine.deleteMany(scope),
      StockMovement.deleteMany(scope),
      Dispense.deleteMany(scope),
      LabTest.deleteMany(scope),
      LabOrder.deleteMany(scope),
      Department.deleteMany(scope),
      Shift.deleteMany(scope),
      AuditLog.deleteMany(scope),
      Organization.deleteMany({ _id: { $in: ids } }),
    ]);
  } else {
    await User.deleteMany({ email: { $in: emails } });
  }

  const passwordHash = await hash(DEMO_PASSWORD, 10);
  const northbridge = await Organization.create({
    name: "Northbridge General Hospital",
    slug: NORTHBRIDGE_SLUG,
    type: "hospital",
    email: "hello@northbridge.demo",
    phone: "(617) 555-0148",
    address: "480 Harbor Avenue",
    city: "Boston, MA",
    plan: "hospital",
    status: "active",
    counters: { patient: 12, invoice: 8, labOrder: 4 },
  });
  const harborview = await Organization.create({
    name: "Harborview Family Clinic",
    slug: HARBORVIEW_SLUG,
    type: "clinic",
    email: "hello@harborview.demo",
    phone: "(617) 555-0190",
    address: "18 Pier Street",
    city: "Quincy, MA",
    plan: "starter",
    status: "active",
    counters: { patient: 1, invoice: 1, labOrder: 0 },
  });

  const departmentNames = [
    ["Emergency", "ED", "Acute intake and stabilization"],
    ["Cardiology", "CARD", "Heart failure and rhythm clinic"],
    ["General Medicine", "GM", "Adult primary and hospital medicine"],
    ["Pediatrics", "PEDS", "Children and adolescents"],
    ["Laboratory", "LAB", "Specimen processing and results"],
    ["Pharmacy", "PHARM", "Inpatient and discharge dispensing"],
    ["Finance", "FIN", "Revenue cycle"],
    ["Nursing", "NURS", "Ward and clinic nursing"],
  ] as const;
  const departments = await Department.insertMany(
    departmentNames.map(([name, code, description]) => ({
      organizationId: northbridge._id,
      name,
      code,
      description,
    })),
  );
  const departmentId = (name: string) => departments.find((item) => item.name === name)?._id;

  const users = await User.insertMany(
    DEMO_ACCOUNTS.filter((account) => account.organizationSlug === NORTHBRIDGE_SLUG).map((account) => ({
      organizationId: northbridge._id,
      departmentId: account.department ? departmentId(account.department) : undefined,
      name: account.name,
      email: account.email,
      passwordHash,
      role: account.role,
      title: account.title,
      status: "active",
    })),
  );
  const userId = (email: string) => {
    const user = users.find((item) => item.email === email);
    if (!user) throw new Error(`Missing demo user ${email}`);
    return user._id;
  };

  const harborAdmin = await User.create({
    organizationId: harborview._id,
    name: "Maya Chen",
    email: "admin@harborview.demo",
    passwordHash,
    role: "ORG_ADMIN",
    title: "Clinic director",
    status: "active",
  });

  const people = [
    ["Margaret", "Chen", "1958-04-12", "female", "A+", "Penicillin", "severe", "Hypertension", "Northwind Health", "NW-441290"],
    ["Oliver", "Grant", "2019-09-02", "male", "O+", "", "", "Mild persistent asthma", "Harbor Mutual", "HM-22018"],
    ["Sofia", "Alvarez", "1992-01-28", "female", "B+", "Sulfa", "moderate", "Migraine", "Atlas Care", "AC-88311"],
    ["James", "Whitaker", "1972-11-03", "male", "O-", "", "", "Type 2 diabetes", "Northwind Health", "NW-100284"],
    ["Aisha", "Rahman", "1985-06-19", "female", "AB+", "", "", "Asthma", "Atlas Care", "AC-22910"],
    ["Robert", "Klein", "1949-02-08", "male", "A-", "Iodine contrast", "moderate", "Heart failure", "Senior Shield", "SS-7741"],
    ["Nina", "Patel", "1997-12-14", "female", "B-", "", "", "Annual physical", "Harbor Mutual", "HM-55821"],
    ["Daniel", "Brooks", "1980-08-30", "male", "O+", "NSAIDs", "mild", "Knee osteoarthritis", "Self-pay", ""],
    ["Helen", "Park", "1964-05-22", "female", "A+", "", "", "Hypothyroidism", "Northwind Health", "NW-33012"],
    ["Malik", "Johnson", "2003-03-17", "male", "B+", "", "", "Sports injury", "Campus Health", "CH-1902"],
    ["Claire", "Dubois", "1968-10-09", "female", "O+", "", "", "Hyperlipidemia", "Atlas Care", "AC-44109"],
    ["Ethan", "Walsh", "2011-07-25", "male", "A+", "Peanuts", "severe", "Allergic rhinitis", "Harbor Mutual", "HM-8821"],
  ] as const;

  const patients = await Patient.insertMany(
    people.map((person, index) => ({
      organizationId: northbridge._id,
      mrn: `MRN-${String(index + 1).padStart(5, "0")}`,
      firstName: person[0],
      lastName: person[1],
      dateOfBirth: person[2],
      gender: person[3],
      bloodGroup: person[4],
      phone: `(617) 555-${String(1100 + index)}`,
      email: `${person[0].toLowerCase()}.${person[1].toLowerCase()}@patients.demo`,
      address: `${20 + index} Commonwealth Ave`,
      city: "Boston, MA",
      emergencyContactName: "Family contact",
      emergencyContactPhone: "(617) 555-0100",
      insuranceProvider: person[8],
      insurancePolicyNumber: person[9],
      status: "active",
    })),
  );
  const patient = (lastName: string) => {
    const found = patients.find((item) => item.lastName === lastName);
    if (!found) throw new Error(lastName);
    return found;
  };

  await Allergy.insertMany(
    people
      .filter((person) => person[5])
      .map((person) => ({
        organizationId: northbridge._id,
        patientId: patient(person[1])._id,
        substance: person[5],
        severity: person[6] || "mild",
        reaction: "Documented reaction on file",
      })),
  );
  await MedicalHistory.insertMany(
    people.map((person) => ({
      organizationId: northbridge._id,
      patientId: patient(person[1])._id,
      condition: person[7],
      status: person[7].includes("Annual") ? "resolved" : "chronic",
      diagnosedOn: "2022-06-01",
      notes: "Carried forward from the referring chart.",
    })),
  );

  const doctor = userId("doctor@northbridge.demo");
  const doctor2 = userId("doctor.blake@northbridge.demo");
  const nurse = userId("nurse@northbridge.demo");

  await Vital.insertMany([
    { organizationId: northbridge._id, patientId: patient("Chen")._id, recordedBy: nurse, systolic: 148, diastolic: 92, heartRate: 78, temperatureC: 36.7, spo2: 97, weightKg: 71, heightCm: 162 },
    { organizationId: northbridge._id, patientId: patient("Whitaker")._id, recordedBy: nurse, systolic: 132, diastolic: 84, heartRate: 88, temperatureC: 36.8, spo2: 98, weightKg: 96, heightCm: 178 },
    { organizationId: northbridge._id, patientId: patient("Klein")._id, recordedBy: nurse, systolic: 118, diastolic: 70, heartRate: 64, temperatureC: 36.5, spo2: 94, weightKg: 82, heightCm: 174 },
  ]);
  await VisitNote.insertMany([
    {
      organizationId: northbridge._id,
      patientId: patient("Chen")._id,
      doctorId: doctor,
      subjective: "Home readings remain high in the morning.",
      objective: "BP 148/92, lungs clear, no edema.",
      assessment: "Hypertension above goal.",
      plan: "Increase lisinopril and repeat BMP in two weeks.",
    },
    {
      organizationId: northbridge._id,
      patientId: patient("Whitaker")._id,
      doctorId: doctor2,
      subjective: "Occasional thirst, missed evening metformin.",
      objective: "Weight stable. Foot exam intact.",
      assessment: "Type 2 diabetes, control slipping.",
      plan: "Reinforce dosing and order HbA1c.",
    },
  ]);

  const suppliers = await Supplier.insertMany([
    { organizationId: northbridge._id, name: "MedSupply Co", contactName: "Ibrahim Cole", phone: "(800) 555-2010", email: "orders@medsupply.demo" },
    { organizationId: northbridge._id, name: "Harbor Pharmaceuticals", contactName: "Leah Ortiz", phone: "(800) 555-2044", email: "wholesale@harbor.demo" },
  ]);

  const catalog = [
    ["Lisinopril 10mg", "Lisinopril", "LIS-10", "cardiovascular", 40, 18, 1200],
    ["Metformin 500mg", "Metformin", "MET-500", "endocrine", 80, 30, 800],
    ["Atorvastatin 20mg", "Atorvastatin", "ATO-20", "cardiovascular", 12, 25, 1500],
    ["Albuterol inhaler", "Albuterol", "ALB-INH", "respiratory", 6, 10, 4200],
    ["Amoxicillin 500mg", "Amoxicillin", "AMX-500", "antibiotic", 50, 20, 900],
    ["Ibuprofen 200mg", "Ibuprofen", "IBU-200", "analgesic", 100, 40, 500],
    ["Acetaminophen 500mg", "Acetaminophen", "ACE-500", "analgesic", 90, 40, 450],
    ["Omeprazole 20mg", "Omeprazole", "OME-20", "gastrointestinal", 8, 15, 1100],
  ] as const;
  const medicines = await Medicine.insertMany(
    catalog.map((item) => ({
      organizationId: northbridge._id,
      supplierId: suppliers[0]?._id,
      name: item[0],
      genericName: item[1],
      sku: item[2],
      category: item[3],
      unit: item[0].includes("inhaler") ? "inhaler" : "tablet",
      quantityOnHand: item[4],
      reorderLevel: item[5],
      unitPriceCents: item[6],
    })),
  );
  const medicine = (sku: string) => {
    const found = medicines.find((item) => item.sku === sku);
    if (!found) throw new Error(sku);
    return found;
  };

  const activeRx = await Prescription.create({
    organizationId: northbridge._id,
    patientId: patient("Chen")._id,
    doctorId: doctor,
    status: "active",
    items: [
      { medicineId: medicine("LIS-10")._id, medicineName: "Lisinopril 10mg", dosage: "10 mg", frequency: "daily", duration: "30 days", quantity: 30, instructions: "Morning" },
    ],
  });
  const dispensedRx = await Prescription.create({
    organizationId: northbridge._id,
    patientId: patient("Rahman")._id,
    doctorId: doctor2,
    status: "dispensed",
    dispensedAt: at(-1, 15),
    dispensedBy: userId("pharmacy@northbridge.demo"),
    items: [
      { medicineId: medicine("ALB-INH")._id, medicineName: "Albuterol inhaler", dosage: "2 puffs", frequency: "as needed", duration: "30 days", quantity: 1, instructions: "Shake well" },
    ],
  });
  await Dispense.create({
    organizationId: northbridge._id,
    prescriptionId: dispensedRx._id,
    patientId: patient("Rahman")._id,
    medicineId: medicine("ALB-INH")._id,
    quantity: 1,
    dispensedBy: userId("pharmacy@northbridge.demo"),
  });
  await StockMovement.insertMany(
    medicines.map((item) => ({
      organizationId: northbridge._id,
      medicineId: item._id,
      delta: item.quantityOnHand,
      reason: "Opening balance",
      actorId: userId("pharmacy@northbridge.demo"),
    })),
  );

  await Availability.insertMany(
    [1, 2, 3, 4, 5].flatMap((dayOfWeek) => [
      { organizationId: northbridge._id, doctorId: doctor, dayOfWeek, startTime: "09:00", endTime: "16:00" },
      { organizationId: northbridge._id, doctorId: doctor2, dayOfWeek, startTime: "08:00", endTime: "15:00" },
    ]),
  );

  const visits = [
    [0, 9, 0, "Chen", doctor, "scheduled", "Blood pressure follow-up"],
    [0, 10, 30, "Whitaker", doctor2, "checked_in", "Diabetes review"],
    [0, 13, 0, "Klein", doctor, "in_progress", "Heart failure clinic"],
    [1, 9, 30, "Alvarez", doctor2, "scheduled", "Migraine follow-up"],
    [1, 11, 0, "Grant", doctor2, "scheduled", "Asthma check"],
    [2, 14, 0, "Park", doctor, "scheduled", "Thyroid labs review"],
    [-1, 9, 0, "Patel", doctor2, "completed", "Annual physical"],
    [-2, 15, 0, "Brooks", doctor2, "no_show", "Knee pain"],
  ] as const;
  await Appointment.insertMany(
    visits.map((visit) => ({
      organizationId: northbridge._id,
      patientId: patient(visit[3])._id,
      doctorId: visit[4],
      start: at(visit[0], visit[1], visit[2]),
      end: at(visit[0], visit[1], visit[2] + 30),
      type: "consultation",
      status: visit[5],
      reason: visit[6],
    })),
  );

  const invoiceSpecs = [
    ["Chen", 0, "issued", 18000, 0, "draft"],
    ["Whitaker", 1, "partial", 24000, 10000, "submitted"],
    ["Klein", 2, "paid", 42000, 42000, "paid"],
    ["Park", 3, "issued", 9600, 0, "denied"],
    ["Dubois", 4, "paid", 15000, 15000, "approved"],
    ["Patel", 5, "paid", 12000, 12000, "paid"],
  ] as const;
  for (const [index, spec] of invoiceSpecs.entries()) {
    const createdAt = monthsAgo(spec[1]);
    const invoice = await Invoice.create({
      organizationId: northbridge._id,
      patientId: patient(spec[0])._id,
      invoiceNumber: `INV-${String(index + 1).padStart(5, "0")}`,
      items: [{ description: "Outpatient visit", quantity: 1, unitPriceCents: spec[3] }],
      subtotalCents: spec[3],
      taxCents: 0,
      totalCents: spec[3],
      paidCents: spec[4],
      status: spec[2],
      dueDate: createdAt.toISOString().slice(0, 10),
      createdBy: userId("accounts@northbridge.demo"),
      createdAt,
      updatedAt: createdAt,
    });
    if (spec[4] > 0) {
      await Payment.create({
        organizationId: northbridge._id,
        invoiceId: invoice._id,
        amountCents: spec[4],
        method: "card",
        reference: `PAY-${index + 1}`,
        receivedBy: userId("accounts@northbridge.demo"),
        createdAt,
      });
    }
    await InsuranceClaim.create({
      organizationId: northbridge._id,
      invoiceId: invoice._id,
      patientId: patient(spec[0])._id,
      payer: patient(spec[0]).insuranceProvider || "Self-pay",
      policyNumber: patient(spec[0]).insurancePolicyNumber || "SELF",
      amountCents: spec[3],
      status: spec[5],
      notes: "Seeded claim for the demo revenue cycle.",
      submittedAt: spec[5] === "draft" ? undefined : createdAt,
    });
  }

  const tests = await LabTest.insertMany([
    { organizationId: northbridge._id, code: "CBC", name: "Complete blood count", category: "Hematology", specimen: "Blood", unit: "", referenceRange: "see panel", priceCents: 4500, turnaroundHours: 8 },
    { organizationId: northbridge._id, code: "HBA1C", name: "Hemoglobin A1c", category: "Chemistry", specimen: "Blood", unit: "%", referenceRange: "4.0-5.6", priceCents: 3800, turnaroundHours: 24 },
    { organizationId: northbridge._id, code: "TSH", name: "Thyroid stimulating hormone", category: "Endocrine", specimen: "Blood", unit: "mIU/L", referenceRange: "0.4-4.0", priceCents: 5200, turnaroundHours: 24 },
    { organizationId: northbridge._id, code: "LIPID", name: "Lipid panel", category: "Chemistry", specimen: "Blood", unit: "mg/dL", referenceRange: "LDL < 100", priceCents: 6100, turnaroundHours: 24 },
  ]);
  const testByCode = (code: string) => {
    const found = tests.find((item) => item.code === code);
    if (!found) throw new Error(code);
    return found;
  };
  await LabOrder.create({
    organizationId: northbridge._id,
    orderNumber: "LAB-00001",
    patientId: patient("Whitaker")._id,
    orderedBy: doctor2,
    priority: "routine",
    status: "in_progress",
    clinicalNotes: "Confirm glycemic control.",
    tests: [
      { testId: testByCode("HBA1C")._id, code: "HBA1C", name: "Hemoglobin A1c", unit: "%", referenceRange: "4.0-5.6", status: "pending", result: "", notes: "" },
    ],
  });
  await LabOrder.create({
    organizationId: northbridge._id,
    orderNumber: "LAB-00002",
    patientId: patient("Park")._id,
    orderedBy: doctor,
    priority: "routine",
    status: "resulted",
    resultedAt: at(-3, 16),
    resultedBy: userId("lab@northbridge.demo"),
    tests: [
      { testId: testByCode("TSH")._id, code: "TSH", name: "Thyroid stimulating hormone", unit: "mIU/L", referenceRange: "0.4-4.0", status: "resulted", result: "6.2", notes: "Above range" },
    ],
  });
  await LabOrder.create({
    organizationId: northbridge._id,
    orderNumber: "LAB-00003",
    patientId: patient("Dubois")._id,
    orderedBy: doctor,
    priority: "urgent",
    status: "ordered",
    tests: [
      { testId: testByCode("LIPID")._id, code: "LIPID", name: "Lipid panel", unit: "mg/dL", referenceRange: "LDL < 100", status: "pending", result: "", notes: "" },
      { testId: testByCode("CBC")._id, code: "CBC", name: "Complete blood count", unit: "", referenceRange: "see panel", status: "pending", result: "", notes: "" },
    ],
  });

  await Shift.insertMany([
    { organizationId: northbridge._id, userId: nurse, departmentId: departmentId("Nursing"), date: dayKey(0), startTime: "07:00", endTime: "15:00", shiftType: "day" },
    { organizationId: northbridge._id, userId: doctor, departmentId: departmentId("Cardiology"), date: dayKey(0), startTime: "09:00", endTime: "16:00", shiftType: "day" },
    { organizationId: northbridge._id, userId: doctor2, departmentId: departmentId("General Medicine"), date: dayKey(0), startTime: "08:00", endTime: "15:00", shiftType: "day" },
    { organizationId: northbridge._id, userId: userId("pharmacy@northbridge.demo"), departmentId: departmentId("Pharmacy"), date: dayKey(0), startTime: "08:00", endTime: "16:00", shiftType: "day" },
    { organizationId: northbridge._id, userId: userId("lab@northbridge.demo"), departmentId: departmentId("Laboratory"), date: dayKey(1), startTime: "07:00", endTime: "15:00", shiftType: "day" },
    { organizationId: northbridge._id, userId: nurse, departmentId: departmentId("Nursing"), date: dayKey(1), startTime: "15:00", endTime: "23:00", shiftType: "evening" },
  ]);

  await AuditLog.insertMany([
    { organizationId: northbridge._id, userId: userId("superadmin@northbridge.demo"), action: "organization.seeded", entity: "Organization", entityId: String(northbridge._id), summary: "Loaded the Northbridge demo dataset" },
    { organizationId: northbridge._id, userId: doctor, action: "emr.prescription_created", entity: "Prescription", entityId: String(activeRx._id), summary: "Prescribed lisinopril for Margaret Chen" },
    { organizationId: northbridge._id, userId: userId("pharmacy@northbridge.demo"), action: "pharmacy.dispensed", entity: "Prescription", entityId: String(dispensedRx._id), summary: "Dispensed an albuterol inhaler" },
  ]);

  const isolated = await Patient.create({
    organizationId: harborview._id,
    mrn: "MRN-00001",
    firstName: "Isolation",
    lastName: "Patient",
    dateOfBirth: "1990-01-01",
    gender: "female",
    phone: "(617) 555-0199",
    city: "Quincy, MA",
    insuranceProvider: "Harbor Mutual",
    insurancePolicyNumber: "HV-1",
    status: "active",
  });
  await Appointment.create({
    organizationId: harborview._id,
    patientId: isolated._id,
    doctorId: harborAdmin._id,
    start: at(0, 11),
    end: at(0, 11, 30),
    reason: "New patient visit",
    status: "scheduled",
    type: "consultation",
  });
  await Invoice.create({
    organizationId: harborview._id,
    patientId: isolated._id,
    invoiceNumber: "INV-00001",
    items: [{ description: "New patient visit", quantity: 1, unitPriceCents: 15000 }],
    subtotalCents: 15000,
    taxCents: 0,
    totalCents: 15000,
    paidCents: 0,
    status: "issued",
    dueDate: dayKey(14),
    createdBy: harborAdmin._id,
  });
  await AuditLog.create({
    organizationId: harborview._id,
    userId: harborAdmin._id,
    action: "organization.seeded",
    entity: "Organization",
    entityId: String(harborview._id),
    summary: "Loaded the Harborview isolation dataset",
  });

  console.log("Seeded Northbridge General Hospital and Harborview Family Clinic.");
  console.log(`Demo password: ${DEMO_PASSWORD}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
