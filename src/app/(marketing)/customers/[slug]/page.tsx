import Link from "next/link";
import { notFound } from "next/navigation";

import { PhotoFrame, type PhotoId } from "@/components/marketing/photos";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { SlotImage, type SlotName } from "@/components/marketing/slot-image";
import { stories } from "@/components/marketing/stories";
import { pageMeta } from "@/lib/page-meta";

const COVER: Record<string, SlotName> = {
  northbridge: "story-northbridge",
  harborview: "story-harborview",
  plover: "story-third",
};

const ASIDE: Record<string, PhotoId> = {
  northbridge: "hospital",
  harborview: "clinic",
  plover: "diagnostics",
};

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);
  if (!story) return { title: "Customers" };
  return pageMeta({
    title: story.org,
    description: story.summary,
    path: `/customers/${story.slug}`,
    image: ASIDE[story.slug],
  });
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = stories.find((item) => item.slug === slug);
  if (!story) notFound();
  const others = stories.filter((item) => item.slug !== story.slug);

  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <p className="text-[0.72rem] tracking-[0.18em] text-copper uppercase">{story.place}</p>
        <h1 className="mt-3 max-w-3xl text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] text-balance">{story.title}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">{story.summary}</p>
        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <SlotImage name={COVER[story.slug]} priority ratio="aspect-[16/9]" sizes="(min-width: 1024px) 760px, 100vw" className="lg:col-span-8" />
          <PhotoFrame id={ASIDE[story.slug]} ratio="aspect-[4/3]" sizes="(min-width: 1024px) 320px, 100vw" className="lg:col-span-4" />
        </div>
      </Band>
      <Band tone="card">
        <dl className="grid border border-rule md:grid-cols-3">
          {story.figures.map(([value, label]) => (
            <div key={label} className="border-b border-rule px-5 py-5 last:border-b-0 md:border-r md:border-b-0 md:last:border-r-0">
              <dt className="font-display text-3xl tracking-tight">{value}</dt>
              <dd className="mt-2 text-sm text-muted-foreground">{label}</dd>
            </div>
          ))}
        </dl>
      </Band>
      <Band>
        <div className="mx-auto max-w-2xl space-y-5">
          {story.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="text-base leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </Band>
      <Band tone="card">
        <Eyebrow>Also fictional</Eyebrow>
        <ul className="mt-6 divide-y divide-rule border-y border-rule">
          {others.map((item) => (
            <li key={item.slug}>
              <Link href={`/customers/${item.slug}`} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                <span className="font-display text-2xl">{item.org}</span>
                <span className="text-sm text-muted-foreground">{item.kind}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Band>
      <CtaBand
        title="The illustration stops at the sign-in screen."
        text="Northbridge and Harborview can be opened. Plover cannot. Your building is the one that matters in the walkthrough."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/login", label: "Sign in" }}
      />
    </>
  );
}
