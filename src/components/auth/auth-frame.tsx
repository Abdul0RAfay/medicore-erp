import Link from "next/link";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Wordmark } from "@/components/marketing/wordmark";

export function AuthFrame({
  kicker,
  title,
  lede,
  children,
}: {
  kicker: string;
  title: string;
  lede: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[0.9fr_1.1fr]">
      <aside className="flex flex-col justify-between bg-ink px-6 py-8 text-paper lg:px-12 lg:py-10">
        <div className="flex items-center justify-between gap-4">
          <Wordmark tone="paper" />
          <ThemeToggle />
        </div>
        <div className="py-12">
          <p className="text-[0.72rem] tracking-[0.18em] text-copper uppercase">{kicker}</p>
          <p className="mt-4 max-w-md font-display text-4xl leading-[1.05] tracking-tight text-balance md:text-5xl">
            {title}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/70">{lede}</p>
        </div>
        <p className="text-xs text-paper/50">
          <Link href="/security" className="underline decoration-copper/80 underline-offset-4 hover:text-paper">
            Security & compliance
          </Link>
          <span className="px-2" aria-hidden>
            ·
          </span>
          <Link href="/contact" className="underline decoration-copper/80 underline-offset-4 hover:text-paper">
            Book a walkthrough
          </Link>
        </p>
      </aside>
      <div className="flex items-center justify-center px-5 py-12 md:px-10">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
