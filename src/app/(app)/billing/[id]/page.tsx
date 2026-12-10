import { Suspense } from "react";

import { PageSkeleton } from "@/components/shared/page-skeleton";
import { InvoiceScreen } from "@/modules/billing/components/invoice-screen";

export const instant = false;
export const metadata = { title: "Invoice" };

export default function InvoicePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <InvoiceScreen params={params} />
    </Suspense>
  );
}
