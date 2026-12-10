import { Suspense } from "react";

import { PageSkeleton } from "@/components/shared/page-skeleton";
import { BillingScreen } from "@/modules/billing/components/billing-screen";

export const instant = false;
export const metadata = { title: "Billing" };

export default function BillingPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <BillingScreen />
    </Suspense>
  );
}
