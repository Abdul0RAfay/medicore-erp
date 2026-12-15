import Link from "next/link";

import { PhotoFrame } from "@/components/marketing/photos";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { SlotImage } from "@/components/marketing/slot-image";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta({
  title: "Clinic networks",
  description: "Several sites, one front-desk pattern, and a schedule that does not double-book a clinician.",
  path: "/solutions/clinic-networks",
  image: "clinic",
});

export default function ClinicNetworksPage() {
  return (
    <>
      <section className="border-b border-rule">
        <div className="mx-auto grid w-full max-w-[1180px] gap-8 px-5 pt-14 md:px-8 md:pt-20 lg:grid-cols-12">
          <div className="lg:col-span-12">
            <Eyebrow>Clinic networks</Eyebrow>
            <h1 className="mt-3 max-w-3xl text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] text-balance">
              Several services. One front desk. No second booking.
            </h1>
          </div>
          <PhotoFrame id="clinic" priority ratio="aspect-[16/9]" sizes="(min-width: 1024px) 1100px, 100vw" className="lg:col-span-12" />
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground lg:col-span-6">
            Internal medicine and the afternoon procedure share a waiting room. They do not share a physician’s hour. Doctor hours are per person. The overlap check is per doctor.
          </p>
        </div>
        <div className="h-12" />
      </section>
      <Band tone="card">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl">The second visit finds the first chart.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Search is by name, MRN, or phone, inside that organization. A patient seen in one service is not re-registered, with a second spelling, when they come back to another. Harborview, in the seed, is this kind of clinic. Its directory does not contain Northbridge’s patients.
            </p>
            <Link href="/customers/harborview" className="mt-4 inline-block text-sm underline decoration-copper underline-offset-4">
              The Harborview story
            </Link>
          </div>
          <PhotoFrame id="scheduling" sizes="(min-width: 1024px) 520px, 100vw" />
        </div>
      </Band>
      <Band>
        <h2 className="text-4xl">What each site still owns.</h2>
        <div className="mt-8 grid gap-px border border-rule bg-rule md:grid-cols-3">
          {[
            ["Front desk", "One search. Booking against real hours."],
            ["Clinicians", "Each opens only their board and their notes."],
            ["Billing", "A different role. The same patient."],
          ].map(([title, text]) => (
            <div key={title} className="bg-paper p-6">
              <h3 className="text-2xl">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </Band>
      <Band tone="card">
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SlotImage name="story-harborview" ratio="aspect-[4/3]" sizes="(min-width: 1024px) 480px, 100vw" />
          <p className="font-display text-3xl leading-snug text-balance">
            A network is several organizations, or one organization with several clinicians. Group pricing is the first. Clinic pricing is the second. The charts do not mix either way.
          </p>
        </div>
      </Band>
      <CtaBand
        title="Bring the day-sheet that nobody trusts after lunch."
        text="If the shared calendar and the paper list disagree, that is the hour we start with."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/pricing", label: "Clinic and group tiers" }}
      />
    </>
  );
}
