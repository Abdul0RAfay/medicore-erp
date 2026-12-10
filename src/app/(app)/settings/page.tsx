import { Suspense } from "react";

import { PageSkeleton } from "@/components/shared/page-skeleton";
import { OrganizationSettingsScreen } from "@/modules/organizations/components/settings-screens";

export const instant = false;
export const metadata = { title: "Organization" };

export default function SettingsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <OrganizationSettingsScreen />
    </Suspense>
  );
}
