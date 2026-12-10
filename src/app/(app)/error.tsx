"use client";

import { Button } from "@/components/ui/button";

export default function AppError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-lg rounded-xl bg-card p-8 text-center ring-1 ring-foreground/10">
      <p className="text-lg font-semibold">This screen could not be loaded</p>
      <p className="mt-2 text-sm text-muted-foreground">
        The request failed before the record could be shown. Try again, or return to the dashboard.
      </p>
      <Button className="mt-4" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
