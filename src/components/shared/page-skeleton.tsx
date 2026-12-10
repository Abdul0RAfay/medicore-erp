export function PageSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-muted" />
      <div className="h-4 w-80 animate-pulse rounded bg-muted" />
      <div className="h-64 animate-pulse rounded-xl bg-muted" />
    </div>
  );
}

export function ShellSkeleton() {
  return (
    <div className="flex min-h-screen">
      <div className="hidden w-64 bg-[#10242a] lg:block" />
      <div className="flex-1 p-8">
        <PageSkeleton />
      </div>
    </div>
  );
}
