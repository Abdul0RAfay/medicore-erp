export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="border border-rule bg-card px-6 py-10">
      <span className="block h-px w-10 bg-copper" aria-hidden />
      <p className="mt-4 font-display text-2xl tracking-tight">{title}</p>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}
