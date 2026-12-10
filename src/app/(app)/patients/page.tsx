import { Suspense } from "react";

import { PageSkeleton } from "@/components/shared/page-skeleton";
import { PatientsScreen } from "@/modules/patients/components/patients-screen";

export const instant = false;
export const metadata = { title: "Patients" };

export default function PatientsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PatientsScreen searchParams={searchParams} />
    </Suspense>
  );
}
