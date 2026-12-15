import { Suspense } from "react";

import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { ShellSkeleton } from "@/components/shared/page-skeleton";
import { NAV_SECTIONS } from "@/config/navigation";
import { can } from "@/config/rbac";
import { getActor } from "@/lib/actor";

export const instant = false;

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<ShellSkeleton />}>
      <AuthenticatedShell>{children}</AuthenticatedShell>
    </Suspense>
  );
}

async function AuthenticatedShell({ children }: { children: React.ReactNode }) {
  const actor = await getActor();
  const sections = NAV_SECTIONS.map((section) => ({
    ...section,
    items: section.items.filter((item) => can(actor.role, item.permission)),
  })).filter((section) => section.items.length > 0);

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 lg:block">
        <AppSidebar sections={sections} organization={actor.organizationName} />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader
          name={actor.name}
          email={actor.email}
          role={actor.role}
          organization={actor.organizationName}
          sections={sections}
        />
        <main id="main" className="flex-1 px-4 py-8 lg:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}
