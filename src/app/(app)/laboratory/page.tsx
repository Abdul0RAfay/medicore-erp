import { Suspense } from "react";

import { PageSkeleton } from "@/components/shared/page-skeleton";
import { LaboratoryScreen } from "@/modules/laboratory/components/laboratory-screen";

export const instant = false;
export const metadata = { title: "Laboratory" };

export default function LaboratoryPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <LaboratoryScreen />
    </Suspense>
  );
}
