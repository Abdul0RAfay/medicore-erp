import Link from "next/link";

import { cn } from "@/lib/utils";

export function Band({
  id,
  children,
  tone = "paper",
  className,
  innerClassName,
}: {
  id?: string;
  children: React.ReactNode;
  tone?: "paper" | "ink" | "card";
  className?: string;
  innerClassName?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "border-b border-rule",
        tone === "ink" && "border-paper/15 bg-ink text-paper",
        tone === "card" && "bg-card/70",
        className,
      )}
    >
      <div className={cn("mx-auto w-full max-w-[1180px] px-5 py-16 md:px-8 md:py-24", innerClassName)}>
        {children}
      </div>
    </section>
  );
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("text-[0.72rem] font-medium tracking-[0.18em] text-copper uppercase", className)}>
      {children}
    </p>
  );
}

export function MetricStrip({
  items,
}: {
  items: readonly { value: string; label: string; note: string }[];
}) {
  return (
    <div className="grid border-y border-rule sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="border-rule px-5 py-6 sm:border-l sm:first:border-l-0 lg:px-6">
          <p className="font-display text-4xl tracking-tight text-ink tabular-nums">{item.value}</p>
          <p className="mt-2 text-sm font-medium">{item.label}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.note}</p>
        </div>
      ))}
    </div>
  );
}

export function CtaBand({
  title,
  text,
  primary,
  secondary,
}: {
  title: string;
  text: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <Band tone="ink" className="border-b-0">
      <div className="grid items-end gap-10 lg:grid-cols-[1.4fr_0.8fr]">
        <div>
          <Eyebrow className="text-copper">Next</Eyebrow>
          <h2 className="mt-3 max-w-xl text-4xl text-balance text-paper md:text-5xl">{title}</h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-paper/75">{text}</p>
        </div>
        <div className="flex flex-col items-start gap-3 lg:items-end">
          {primary ? (
            <Link
              href={primary.href}
              className="inline-flex h-11 items-center bg-paper px-5 text-sm font-medium text-ink hover:bg-paper/90"
            >
              {primary.label}
            </Link>
          ) : null}
          {secondary ? (
            <Link
              href={secondary.href}
              className="text-sm text-paper underline decoration-copper underline-offset-4 hover:decoration-paper"
            >
              {secondary.label}
            </Link>
          ) : null}
        </div>
      </div>
    </Band>
  );
}

export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-rule border-y border-rule">
      {items.map((item) => (
        <details key={item.q} className="group py-5">
          <summary className="cursor-pointer list-none font-display text-xl tracking-tight text-balance [&::-webkit-details-marker]:hidden">
            <span className="flex items-baseline justify-between gap-6">
              {item.q}
              <span className="font-sans text-sm text-copper group-open:hidden" aria-hidden>
                Open
              </span>
              <span className="hidden font-sans text-sm text-copper group-open:inline" aria-hidden>
                Close
              </span>
            </span>
          </summary>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
