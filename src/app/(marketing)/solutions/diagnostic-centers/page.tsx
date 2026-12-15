import Link from "next/link";

import { PhotoFrame } from "@/components/marketing/photos";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { SlotImage } from "@/components/marketing/slot-image";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta({
  title: "Diagnostic centres",
  description: "Orders, specimen status, and results typed onto the test that was requested.",
  path: "/solutions/diagnostic-centers",
  image: "diagnostics",
});

export default function DiagnosticCentersPage() {
  return (
    <>
      <Band tone="ink" innerClassName="pt-14 md:pt-20">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Diagnostic centres</Eyebrow>
            <h1 className="mt-3 text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.95] text-balance text-paper">
              The result is on the order that asked for it.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-paper/75">
              A centre loses time when the requisition, the specimen, and the number live in three places and the clinician hears the result by phone.
            </p>
          </div>
          <PhotoFrame id="diagnostics" priority className="lg:col-span-6" sizes="(min-width: 1024px) 520px, 100vw" />
        </div>
      </Band>
      <Band>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <PhotoFrame id="lab" sizes="(min-width: 1024px) 520px, 100vw" />
          <div>
            <h2 className="text-4xl">Four statuses. One queue.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Ordered, collected, in progress, resulted. The evening tech hands the morning tech that list. MediCore does not drive the scanner or the analyzer. It keeps the record the technologist signs.
            </p>
          </div>
        </div>
      </Band>
      <Band tone="card">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <Eyebrow>A third fictional organisation</Eyebrow>
            <h2 className="mt-3 text-4xl">Plover is not a login.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Northbridge and Harborview are seeded tenants. Plover Diagnostic Centre is told in the same voice and is not an account. It exists so the bench has a story that is not pretending to be a reference site.
            </p>
            <Link href="/customers/plover" className="mt-4 inline-block text-sm underline decoration-copper underline-offset-4">
              Read Plover
            </Link>
          </div>
          <SlotImage name="story-third" ratio="aspect-[4/3]" sizes="(min-width: 1024px) 520px, 100vw" />
        </div>
      </Band>
      <Band>
        <h2 className="max-w-2xl text-4xl">Attached to a hospital, or standing alone.</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          A lab inside a hospital uses the patient the ward registered. A standalone centre is still one organization, with its own directory and its own orders. Either way the phone is for the unexpected value, not for every CBC.
        </p>
      </Band>
      <CtaBand
        title="Bring a requisition from this morning."
        text="We will put it on an order and move it from collected to resulted. That is the whole demonstration."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/product/lab", label: "The laboratory desk" }}
      />
    </>
  );
}
