import Link from "next/link";

import { PhotoFrame } from "@/components/marketing/photos";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { pageMeta } from "@/lib/page-meta";

const BUILDINGS = [
  {
    href: "/solutions/hospitals",
    photo: "hospital" as const,
    title: "Hospitals",
    text: "Wards, a night roster, a pharmacy count, a lab queue, and a bill that leaves with the chart.",
  },
  {
    href: "/solutions/clinic-networks",
    photo: "clinic" as const,
    title: "Clinic networks",
    text: "Several sites, one pattern at the desk, and a clinician who cannot be booked twice.",
  },
  {
    href: "/solutions/diagnostic-centers",
    photo: "diagnostics" as const,
    title: "Diagnostic centres",
    text: "The order that went out is the result that comes back. The analyzer stays the analyzer.",
  },
];

export const metadata = pageMeta({
  title: "Solutions",
  description: "How MediCore runs a hospital, a clinic network, and a diagnostic centre.",
  path: "/solutions",
  image: "hospital",
});

export default function SolutionsPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <Eyebrow>Solutions</Eyebrow>
        <div className="mt-4 grid items-end gap-8 lg:grid-cols-12">
          <h1 className="text-[clamp(2.8rem,6vw,4.6rem)] leading-[0.92] text-balance lg:col-span-8">
            Three kinds of building. The same rule: one organization.
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-4">
            A hospital needs a night roster. A clinic network needs a front desk that does not double-book. A diagnostic centre needs a queue. Pharmacy lives on the product page, because the shelf is a desk, not a building type.
          </p>
        </div>
      </Band>
      <Band tone="card" innerClassName="py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-12">
          <Link href={BUILDINGS[0].href} className="group lg:col-span-7">
            <PhotoFrame id={BUILDINGS[0].photo} priority ratio="aspect-[4/3]" sizes="(min-width: 1024px) 680px, 100vw" />
            <h2 className="mt-4 text-4xl group-hover:text-teal">{BUILDINGS[0].title}</h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">{BUILDINGS[0].text}</p>
          </Link>
          <div className="grid gap-8 lg:col-span-5">
            {BUILDINGS.slice(1).map((item) => (
              <Link key={item.href} href={item.href} className="group">
                <PhotoFrame id={item.photo} ratio="aspect-[16/9]" sizes="(min-width: 1024px) 420px, 100vw" />
                <h2 className="mt-3 text-2xl group-hover:text-teal">{item.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </Band>
      <Band>
        <div className="grid gap-8 lg:grid-cols-2">
          <PhotoFrame id="pharmacy" ratio="aspect-[4/3]" sizes="(min-width: 1024px) 520px, 100vw" />
          <div>
            <Eyebrow>Pharmacy</Eyebrow>
            <h2 className="mt-3 text-4xl">The shelf is a desk inside the building.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Hospitals and some clinics run their own window. A retail pharmacy is the same queue: active prescriptions, a count, a supplier. It does not need a fourth solutions page to be real.
            </p>
            <Link href="/product/pharmacy" className="mt-4 inline-block text-sm underline decoration-copper underline-offset-4">
              Pharmacy and inventory
            </Link>
          </div>
        </div>
      </Band>
      <CtaBand
        title="Name the building. We start from that desk."
        text="Hospital, clinic network, or diagnostic centre. The hour follows the queue you already have."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/customers", label: "Fictional organisations" }}
      />
    </>
  );
}
