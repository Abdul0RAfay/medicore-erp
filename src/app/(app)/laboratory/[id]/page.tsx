import { Suspense } from "react";

import { PageSkeleton } from "@/components/shared/page-skeleton";
import { LabOrderScreen } from "@/modules/laboratory/components/lab-order-screen";

export const instant = false;
export const metadata = { title: "Lab order" };

export default function LabOrderPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <LabOrderScreen params={params} />
    </Suspense>
  );
}
