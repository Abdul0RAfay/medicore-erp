import { Suspense } from "react";

import { PageSkeleton } from "@/components/shared/page-skeleton";
import { AppointmentsScreen } from "@/modules/appointments/components/appointments-screen";

export const instant = false;
export const metadata = { title: "Appointments" };

export default function AppointmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ week?: string }>;
}) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <AppointmentsScreen searchParams={searchParams} />
    </Suspense>
  );
}
