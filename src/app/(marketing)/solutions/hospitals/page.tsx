import Link from "next/link";

import { PhotoFrame } from "@/components/marketing/photos";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { SlotImage } from "@/components/marketing/slot-image";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta({
  title: "Hospitals",
  description: "Wards, a night roster, pharmacy, laboratory, and a bill that leaves with the chart.",
  path: "/solutions/hospitals",
  image: "hospital",
});

export default function HospitalsPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Hospitals</Eyebrow>
            <h1 className="mt-3 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] text-balance">
              The ward, the night shift, and the bill leave together.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              A community hospital does not fail for lack of software. It fails because the roster, the chart, the pharmacy count, and the invoice each close at a different time.
            </p>
          </div>
          <PhotoFrame id="hospital" priority className="lg:col-span-6" sizes="(min-width: 1024px) 560px, 100vw" />
        </div>
      </Band>
      <Band tone="card">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <PhotoFrame id="heroWardNight" ratio="aspect-[16/9]" sizes="(min-width: 1024px) 540px, 100vw" />
          <div>
            <h2 className="text-4xl">Handover is a record, not a recollection.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Nursing writes vitals on the chart the physician opens. The night roster says who is in pharmacy until 23:00. Accounts issue the invoice from the patient the ward just closed. Northbridge, in the seeded walkthrough, is this shape of building. It is fictional. You can sign in and see the separation from Harborview.
            </p>
            <Link href="/customers/northbridge" className="mt-4 inline-block text-sm underline decoration-copper underline-offset-4">
              Read the Northbridge story
            </Link>
          </div>
        </div>
      </Band>
      <Band>
        <h2 className="text-4xl">Four rooms, one tenant.</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <figure>
            <PhotoFrame id="pharmacy" sizes="(min-width: 768px) 50vw, 100vw" />
            <figcaption className="mt-3 text-sm text-muted-foreground">The window. Dispense moves the count.</figcaption>
          </figure>
          <figure>
            <PhotoFrame id="lab" sizes="(min-width: 768px) 50vw, 100vw" />
            <figcaption className="mt-3 text-sm text-muted-foreground">The bench. Status replaces the phone call.</figcaption>
          </figure>
        </div>
      </Band>
      <Band tone="card">
        <div className="grid gap-8 lg:grid-cols-[1fr_16rem]">
          <SlotImage name="story-northbridge" ratio="aspect-[16/9]" sizes="(min-width: 1024px) 720px, 100vw" />
          <dl className="divide-y divide-rule border-y border-rule">
            {[
              ["Departments", "Floor, pharmacy, lab, billing"],
              ["Roster", "Day, evening, night"],
              ["Close of day", "Invoice, payment, claim status"],
            ].map(([label, value]) => (
              <div key={label} className="py-4">
                <dt className="text-[10px] tracking-[0.16em] text-muted-foreground uppercase">{label}</dt>
                <dd className="mt-1 text-sm">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Band>
      <CtaBand
        title="Bring the night roster and Tuesday’s discharges."
        text="Those two lists tell us whether the building is already one organization or three workbooks."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/product/staff", label: "How the roster works" }}
      />
    </>
  );
}
