import Link from "next/link";

import { posts } from "@/components/marketing/content";
import { PhotoFrame } from "@/components/marketing/photos";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";

export const metadata = {
  title: "Journal",
  description: "Notes on discharge billing, rosters, pharmacy reorder levels, and audit trails — from the MediCore desk.",
};

export default function ResourcesPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <Eyebrow>Journal</Eyebrow>
        <div className="mt-4 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.92] text-balance">
              Field notes, not a content calendar.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Short essays on the operations MediCore is for: the discharge bill, the night roster, the reorder list, the audit row. No product announcements dressed as advice.
            </p>
          </div>
          <PhotoFrame id="journal" priority ratio="aspect-[4/3]" sizes="(min-width: 1024px) 420px, 100vw" className="lg:col-span-5" />
        </div>
        <ol className="mt-12 border-t border-rule">
          {posts.map((post, index) => (
            <li key={post.slug} className="border-b border-rule">
              <Link href={`/resources/${post.slug}`} className="grid gap-3 py-7 md:grid-cols-[6rem_8rem_1fr] md:items-baseline md:gap-8">
                <span className="font-display text-2xl text-copper tabular-nums">0{index + 1}</span>
                <span className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
                  {post.kicker}
                  <span className="mt-1 block normal-case tracking-normal">{post.date}</span>
                </span>
                <span>
                  <span className="font-display text-3xl tracking-tight text-balance">{post.title}</span>
                  <span className="mt-2 block max-w-2xl text-sm leading-relaxed text-muted-foreground">{post.dek}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </Band>
      <CtaBand
        title="If the essay is about your Tuesday, bring the Tuesday."
        text="The walkthrough is more useful than another essay. Name the desk."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/product", label: "Read the product" }}
      />
    </>
  );
}
