import Link from "next/link";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { can } from "@/config/rbac";
import { requirePermission } from "@/lib/actor";
import { PatientTable } from "@/modules/patients/components/patient-table";
import { listPatients } from "@/modules/patients/services/patient.service";

export async function PatientsScreen({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const actor = await requirePermission("patients:read");
  const { q } = await searchParams;
  const patients = await listPatients(actor, { q });

  return (
    <div>
      <PageHeader
        eyebrow="Clinical"
        title="Patients"
        description="Every chart on this list belongs to your organization."
        actions={
          can(actor.role, "patients:write") ? (
            <Button asChild>
              <Link href="/patients/new">Register patient</Link>
            </Button>
          ) : null
        }
      />
      <form className="mb-4 flex max-w-md gap-2" action="/patients">
        <Input name="q" defaultValue={q ?? ""} placeholder="Search name, MRN, or phone" className="h-9" />
        <Button type="submit" variant="outline">Search</Button>
      </form>
      <PatientTable data={patients} />
    </div>
  );
}
