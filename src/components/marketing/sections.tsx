import Image from "next/image";
import Link from "next/link";

import { slots } from "@/components/marketing/slot-image";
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
    <section className="relative isolate min-h-[28rem] overflow-hidden border-t border-rule">
      <Image
        src="/images/cta-band.webp"
        alt={slots["cta-band"].alt}
        fill
        sizes="100vw"
        className="object-cover object-[72%_center]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-paper/90 via-paper/55 to-transparent" />
      <div className="relative mx-auto flex min-h-[28rem] w-full max-w-[1180px] items-center px-5 py-16 md:px-8 md:py-20">
        <div className="max-w-md">
          <Eyebrow>Next</Eyebrow>
          <h2 className="mt-3 text-4xl text-balance text-ink md:text-5xl">{title}</h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/80">{text}</p>
          <div className="mt-8 flex flex-col items-start gap-3">
            {primary ? (
              <Link
                href={primary.href}
                className="inline-flex h-11 items-center bg-ink px-5 text-sm font-medium text-paper hover:bg-ink/90"
              >
                {primary.label}
              </Link>
            ) : null}
            {secondary ? (
              <Link href={secondary.href} className="text-sm text-ink underline decoration-copper underline-offset-4">
                {secondary.label}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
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
