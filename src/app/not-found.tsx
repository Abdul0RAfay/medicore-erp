import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-medium tracking-[0.16em] text-primary uppercase">404</p>
      <h1 className="mt-2 text-3xl font-semibold">That page is not on the chart</h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        The record or route you asked for is not available in this organization.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Back to MediCore</Link>
      </Button>
    </div>
  );
}
