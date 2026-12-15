import Link from "next/link";

import { PhotoFrame } from "@/components/marketing/photos";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { SlotImage, type SlotName } from "@/components/marketing/slot-image";
import { stories } from "@/components/marketing/stories";
import { pageMeta } from "@/lib/page-meta";

const COVERS: Record<(typeof stories)[number]["slug"], SlotName> = {
  northbridge: "story-northbridge",
  harborview: "story-harborview",
  plover: "story-third",
};

export const metadata = pageMeta({
  title: "Customers",
  description: "Three fictional organisations — Northbridge, Harborview, and Plover — showing how the chart, the board, and the bench sit in MediCore.",
  path: "/customers",
  image: "customers",
});

export default function CustomersPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Fictional organisations</Eyebrow>
            <h1 className="mt-3 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] text-balance">
              Stories you can check against the seed, not a reference list.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Northbridge General Hospital and Harborview Family Clinic are the two organisations created by the seed. Plover Diagnostic Centre is fictional in the same voice and is not a login. None of these pages is a measured customer result.
            </p>
          </div>
          <PhotoFrame id="customers" priority className="lg:col-span-5" sizes="(min-width: 1024px) 420px, 100vw" />
        </div>
      </Band>
      {stories.map((story, index) => (
        <Band key={story.slug} tone={index % 2 === 1 ? "card" : "paper"}>
          <article className="grid items-center gap-8 lg:grid-cols-12">
            <SlotImage
              name={COVERS[story.slug]}
              ratio="aspect-[4/3]"
              sizes="(min-width: 1024px) 480px, 100vw"
              className={index % 2 === 1 ? "lg:order-2 lg:col-span-5" : "lg:col-span-5"}
            />
            <div className="lg:col-span-6">
              <p className="text-[0.72rem] tracking-[0.18em] text-copper uppercase">{story.place}</p>
              <h2 className="mt-2 text-4xl">{story.org}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{story.summary}</p>
              <Link href={`/customers/${story.slug}`} className="mt-4 inline-block text-sm underline decoration-copper underline-offset-4">
                {story.title}
              </Link>
            </div>
          </article>
        </Band>
      ))}
      <CtaBand
        title="Your workbook has a name too."
        text="The stories are illustrations. The walkthrough uses the list you actually keep."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/product", label: "The desks they use" }}
      />
    </>
  );
}
