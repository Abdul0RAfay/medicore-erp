import { notFound } from "next/navigation";

import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { can } from "@/config/rbac";
import { requirePermission } from "@/lib/actor";
import { AppError } from "@/lib/errors";
import {
  AllergyForm,
  HistoryForm,
  NoteForm,
  PrescriptionForm,
  VitalForm,
} from "@/modules/patients/components/emr-forms";
import { PatientForm } from "@/modules/patients/components/patient-form";
import { getPatientChart } from "@/modules/patients/services/patient.service";
import { listMedicineOptions } from "@/modules/pharmacy/services/pharmacy.service";

export async function PatientDetailScreen({ params }: { params: Promise<{ id: string }> }) {
  const actor = await requirePermission("patients:read");
  const { id } = await params;
  let chart: Awaited<ReturnType<typeof getPatientChart>>;
  try {
    chart = await getPatientChart(actor, id);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }
  const { patient } = chart;
  const medicines = can(actor.role, "prescriptions:write") ? await listMedicineOptions(actor) : [];

  return (
    <div>
      <PageHeader
        eyebrow={patient.mrn}
        title={patient.fullName}
        description={`${patient.gender} · ${patient.age ?? "—"} years · ${patient.city || "No city"} · ${patient.bloodGroup}`}
        actions={<StatusBadge status={patient.status} />}
      />
      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Card size="sm">
          <CardHeader>
            <CardTitle>Demographics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>{patient.phone || "No phone"}</p>
            <p>{patient.email || "No email"}</p>
            <p>{patient.address || "No address"}</p>
            <p>Emergency: {patient.emergencyContactName || "—"} {patient.emergencyContactPhone}</p>
            <p>Insurance: {patient.insuranceProvider || "Self-pay"} {patient.insurancePolicyNumber}</p>
            {patient.notes ? <p className="text-muted-foreground">{patient.notes}</p> : null}
          </CardContent>
        </Card>
        <Tabs defaultValue={chart.canReadEmr ? "chart" : "profile"}>
          <TabsList>
            {chart.canReadEmr ? <TabsTrigger value="chart">Chart</TabsTrigger> : null}
            {can(actor.role, "patients:write") ? <TabsTrigger value="profile">Edit</TabsTrigger> : null}
          </TabsList>
          {chart.canReadEmr ? (
            <TabsContent value="chart" className="grid gap-4">
              <div className="grid gap-4 lg:grid-cols-2">
                <RecordCard title="Allergies">
                  {chart.allergies.map((item) => (
                    <p key={item.id} className="text-sm">
                      {item.substance} · <span className="capitalize">{item.severity}</span>
                      {item.reaction ? ` · ${item.reaction}` : ""}
                    </p>
                  ))}
                  {can(actor.role, "emr:write") ? <AllergyForm patientId={patient.id} /> : null}
                </RecordCard>
                <RecordCard title="History">
                  {chart.history.map((item) => (
                    <p key={item.id} className="text-sm">
                      {item.condition} · <span className="capitalize">{item.status}</span>
                    </p>
                  ))}
                  {can(actor.role, "emr:write") ? <HistoryForm patientId={patient.id} /> : null}
                </RecordCard>
                <RecordCard title="Vitals">
                  {chart.vitals.map((item) => (
                    <p key={item.id} className="text-sm">
                      {item.when}: BP {item.systolic ?? "—"}/{item.diastolic ?? "—"} · HR {item.heartRate ?? "—"} · SpO2 {item.spo2 ?? "—"}
                    </p>
                  ))}
                  {can(actor.role, "emr:write") ? <VitalForm patientId={patient.id} /> : null}
                </RecordCard>
                <RecordCard title="Visit notes">
                  {chart.notes.map((item) => (
                    <div key={item.id} className="text-sm">
                      <p className="font-medium">{item.doctor} · {item.when}</p>
                      <p>{item.assessment}</p>
                    </div>
                  ))}
                  {can(actor.role, "emr:write") ? <NoteForm patientId={patient.id} /> : null}
                </RecordCard>
              </div>
              <RecordCard title="Prescriptions">
                {chart.prescriptions.map((item) => (
                  <div key={item.id} className="text-sm">
                    <p className="font-medium">{item.when} · {item.doctor} · {item.status}</p>
                    <p>{item.items.map((line) => `${line.medicineName} ${line.dosage} ${line.frequency}`).join(" · ")}</p>
                  </div>
                ))}
                {can(actor.role, "prescriptions:write") ? (
                  <PrescriptionForm patientId={patient.id} medicines={medicines} />
                ) : null}
              </RecordCard>
            </TabsContent>
          ) : null}
          {can(actor.role, "patients:write") ? (
            <TabsContent value="profile">
              <Card>
                <CardContent className="pt-4">
                  <PatientForm
                    patientId={patient.id}
                    defaults={{
                      firstName: patient.firstName,
                      lastName: patient.lastName,
                      dateOfBirth: patient.dateOfBirth,
                      gender: patient.gender,
                      phone: patient.phone,
                      email: patient.email,
                      address: patient.address,
                      city: patient.city,
                      bloodGroup: patient.bloodGroup,
                      emergencyContactName: patient.emergencyContactName,
                      emergencyContactPhone: patient.emergencyContactPhone,
                      insuranceProvider: patient.insuranceProvider,
                      insurancePolicyNumber: patient.insurancePolicyNumber,
                      notes: patient.notes,
                    }}
                  />
                </CardContent>
              </Card>
            </TabsContent>
          ) : null}
        </Tabs>
      </div>
    </div>
  );
}

function RecordCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-display text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">{children}</CardContent>
    </Card>
  );
}
