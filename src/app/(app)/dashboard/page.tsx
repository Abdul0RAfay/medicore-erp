import { Suspense } from "react";

import { PageSkeleton } from "@/components/shared/page-skeleton";
import { DashboardScreen } from "@/modules/analytics/components/dashboard-screen";

export const instant = false;
export const metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <DashboardScreen />
    </Suspense>
  );
}
