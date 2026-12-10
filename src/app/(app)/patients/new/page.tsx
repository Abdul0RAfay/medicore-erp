import { Suspense } from "react";

import { PageHeader } from "@/components/shared/page-header";
import { PageSkeleton } from "@/components/shared/page-skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { requirePermission } from "@/lib/actor";
import { PatientForm } from "@/modules/patients/components/patient-form";

export const instant = false;
export const metadata = { title: "Register patient" };

export default function NewPatientPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <NewPatientScreen />
    </Suspense>
  );
}

async function NewPatientScreen() {
  await requirePermission("patients:write");
  return (
    <div>
      <PageHeader eyebrow="Clinical" title="Register a patient" description="A medical record number is assigned automatically." />
      <Card>
        <CardContent className="pt-4">
          <PatientForm />
        </CardContent>
      </Card>
    </div>
  );
}
