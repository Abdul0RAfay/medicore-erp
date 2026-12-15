import Link from "next/link";

import { Button } from "@/components/ui/button";

export const instant = false;
export const metadata = { title: "Access restricted" };

export default function ForbiddenPage() {
  return (
    <div className="mx-auto max-w-lg border border-rule bg-card px-8 py-10">
      <p className="text-[0.72rem] font-medium tracking-[0.18em] text-copper uppercase">Restricted</p>
      <h1 className="mt-3 text-4xl">Your role cannot open this area</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        MediCore keeps clinical, financial, and operational records separated by role. Ask an
        organization admin if you need access.
      </p>
      <Button asChild className="mt-6">
        <Link href="/dashboard">Return to dashboard</Link>
      </Button>
    </div>
  );
}
