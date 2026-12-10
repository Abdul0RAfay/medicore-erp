import { Suspense } from "react";

import { PageSkeleton } from "@/components/shared/page-skeleton";
import { TenantsScreen } from "@/modules/organizations/components/settings-screens";

export const instant = false;
export const metadata = { title: "Tenants" };

export default function TenantsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <TenantsScreen />
    </Suspense>
  );
}
