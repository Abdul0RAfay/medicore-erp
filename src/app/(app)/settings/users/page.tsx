import { Suspense } from "react";

import { PageSkeleton } from "@/components/shared/page-skeleton";
import { UsersScreen } from "@/modules/organizations/components/settings-screens";

export const instant = false;
export const metadata = { title: "Users" };

export default function UsersPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <UsersScreen />
    </Suspense>
  );
}
