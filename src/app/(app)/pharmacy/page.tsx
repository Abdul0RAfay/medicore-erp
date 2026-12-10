import { Suspense } from "react";

import { PageSkeleton } from "@/components/shared/page-skeleton";
import { PharmacyScreen } from "@/modules/pharmacy/components/pharmacy-screen";

export const instant = false;
export const metadata = { title: "Pharmacy" };

export default function PharmacyPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PharmacyScreen />
    </Suspense>
  );
}
