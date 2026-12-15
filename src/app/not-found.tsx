import Link from "next/link";

import { Wordmark } from "@/components/marketing/wordmark";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col px-6 py-10">
      <Wordmark />
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center">
        <p className="text-[0.72rem] tracking-[0.18em] text-copper uppercase">404</p>
        <h1 className="mt-3 text-5xl text-balance">That page is not on the chart.</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          The address does not match a public page or a record you can open.
        </p>
        <div className="mt-8 flex flex-wrap gap-5">
          <Link href="/" className="inline-flex h-11 items-center bg-ink px-5 text-sm font-medium text-paper">
            Back to MediCore
          </Link>
          <Link href="/contact" className="text-sm underline decoration-copper underline-offset-4">
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
