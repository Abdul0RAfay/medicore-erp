import Link from "next/link";

import { productLinks } from "@/components/marketing/content";
import { PhotoFrame, type PhotoId } from "@/components/marketing/photos";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { pageMeta } from "@/lib/page-meta";

const FEATURED: { href: string; photo: PhotoId; title: string; text: string }[] = [
  {
    href: "/product/clinical",
    photo: "clinical",
    title: "Clinical records",
    text: "The chart holds the person, the allergy, the note, and the prescription. Reception can change a phone number without opening the note.",
  },
  {
    href: "/product/pharmacy",
    photo: "pharmacy",
    title: "Pharmacy",
    text: "A dispense checks the shelf, then the count moves. Low stock names the item.",
  },
  {
    href: "/product/lab",
    photo: "lab",
    title: "Laboratory",
    text: "The order, the status, and the result stay on the test that was asked for.",
  },
];

export const metadata = pageMeta({
  title: "Product",
  description: "Clinical records, scheduling, pharmacy, laboratory, billing, and the staff roster — each a desk, one organization.",
  path: "/product",
  image: "clinical",
});

export default function ProductPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <Eyebrow>Product</Eyebrow>
        <div className="mt-4 grid items-end gap-10 lg:grid-cols-12">
          <h1 className="text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.92] text-balance lg:col-span-7">
            Six desks. One MRN between them.
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-5">
            The overview is the map. Each desk has its own page: what is recorded, who is allowed to write it, and where the product stops.
          </p>
        </div>
      </Band>

      <Band tone="card" innerClassName="py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <Link href={FEATURED[0].href} className="group lg:col-span-7">
            <PhotoFrame id={FEATURED[0].photo} priority sizes="(min-width: 1024px) 640px, 100vw" ratio="aspect-[4/3]" />
            <h2 className="mt-4 text-3xl group-hover:text-teal">{FEATURED[0].title}</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{FEATURED[0].text}</p>
          </Link>
          <div className="grid gap-8 lg:col-span-5">
            {FEATURED.slice(1).map((item) => (
              <Link key={item.href} href={item.href} className="group grid gap-4 sm:grid-cols-[9rem_1fr] sm:items-center">
                <PhotoFrame id={item.photo} sizes="180px" ratio="aspect-[4/3]" />
                <span>
                  <span className="font-display text-2xl group-hover:text-teal">{item.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{item.text}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Band>

      <Band>
        <Eyebrow>The rest of the floor</Eyebrow>
        <h2 className="mt-3 max-w-xl text-4xl">Scheduling, the bill, and the roster.</h2>
        <ul className="mt-8 divide-y divide-rule border-y border-rule">
          {productLinks
            .filter((item) => !FEATURED.some((feature) => feature.href === item.href))
            .map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="grid gap-2 py-5 sm:grid-cols-[14rem_1fr] sm:items-baseline">
                  <span className="font-display text-2xl">{item.title}</span>
                  <span className="text-sm text-muted-foreground">{item.text}</span>
                </Link>
              </li>
            ))}
        </ul>
      </Band>

      <Band id="analytics" tone="card">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Analytics</Eyebrow>
            <h2 className="mt-3 text-4xl">The morning figures follow the role.</h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7">
            An administrator sees patients, today’s board, collections, outstanding balances, low stock, open lab orders, and prescriptions waiting. A physician sees their own day. A pharmacist sees the shelf. There is no separate reporting warehouse. The charts read the same records the desks write. Analytics stays on the signed-in dashboard rather than a seventh marketing page, because the screen changes with the person who signed in.
          </p>
        </div>
      </Band>

      <CtaBand
        title="Pick the desk the walkthrough should open."
        text="Clinical, scheduling, pharmacy, lab, billing, or the roster. One hour, one role."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/solutions", label: "Hospitals, clinics, diagnostic centres" }}
      />
    </>
  );
}
