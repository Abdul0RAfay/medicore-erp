import { Suspense } from "react";

import { PageSkeleton } from "@/components/shared/page-skeleton";
import { PatientDetailScreen } from "@/modules/patients/components/patient-detail";

export const instant = false;
export const metadata = { title: "Patient chart" };

export default function PatientPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PatientDetailScreen params={params} />
    </Suspense>
  );
}
