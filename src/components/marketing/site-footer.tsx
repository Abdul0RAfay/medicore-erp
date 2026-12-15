import Link from "next/link";

import { footerColumns } from "./content";
import { Wordmark } from "./wordmark";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto w-full max-w-[1180px] px-5 py-16 md:px-8">
        <div className="grid gap-12 border-b border-paper/15 pb-12 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Wordmark tone="paper" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/70">
              Healthcare operations software. The chart, the roster, and the bill, held in one organization.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {footerColumns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <p className="text-[0.72rem] tracking-[0.18em] text-copper uppercase">{column.title}</p>
                <ul className="mt-3 grid gap-2">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-paper/80 hover:text-paper">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 MediCore. All rights reserved.</p>
          <p className="flex gap-4">
            <Link href="/login" className="hover:text-paper">
              Sign in
            </Link>
            <Link href="/register" className="hover:text-paper">
              Create an organization
            </Link>
            <Link href="/privacy" className="hover:text-paper">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-paper">
              Terms
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
