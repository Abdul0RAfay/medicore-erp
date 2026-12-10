import { Suspense } from "react";

import { PageSkeleton } from "@/components/shared/page-skeleton";
import { StaffScreen } from "@/modules/staff/components/staff-screen";

export const instant = false;
export const metadata = { title: "Staff" };

export default function StaffPage({ searchParams }: { searchParams: Promise<{ week?: string }> }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <StaffScreen searchParams={searchParams} />
    </Suspense>
  );
}
