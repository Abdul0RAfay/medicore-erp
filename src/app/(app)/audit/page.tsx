import { Suspense } from "react";

import { PageSkeleton } from "@/components/shared/page-skeleton";
import { AuditScreen } from "@/modules/audit/components/audit-screen";

export const instant = false;
export const metadata = { title: "Audit log" };

export default function AuditPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; entity?: string }>;
}) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <AuditScreen searchParams={searchParams} />
    </Suspense>
  );
}
