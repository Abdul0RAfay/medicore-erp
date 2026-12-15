import Link from "next/link";

import { cn } from "@/lib/utils";

export function Wordmark({
  href = "/",
  tone = "ink",
  className,
}: {
  href?: string;
  tone?: "ink" | "paper";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper",
        tone === "paper" ? "text-paper" : "text-ink",
        className,
      )}
    >
      <span className="relative flex size-8 items-end justify-center border border-current" aria-hidden>
        <span className="font-display text-[1.35rem] leading-none">M</span>
        <span className="absolute right-0 bottom-0 size-1.5 bg-copper" />
      </span>
      <span className="font-display text-[1.35rem] leading-none tracking-tight">MediCore</span>
    </Link>
  );
}
