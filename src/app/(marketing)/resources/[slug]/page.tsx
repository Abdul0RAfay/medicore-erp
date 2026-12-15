import Link from "next/link";
import { notFound } from "next/navigation";

import { posts } from "@/components/marketing/content";
import { PhotoFrame } from "@/components/marketing/photos";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) return { title: "Journal" };
  return { title: post.title, description: post.dek };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();
  const others = posts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <Eyebrow>{post.kicker}</Eyebrow>
        <h1 className="mt-4 max-w-3xl text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.95] text-balance">{post.title}</h1>
        <p className="mt-4 text-sm text-muted-foreground">{post.date}</p>
        <p className="mt-8 max-w-2xl font-display text-2xl leading-snug text-balance">{post.dek}</p>
        <PhotoFrame id="journal" ratio="aspect-[16/9]" sizes="(min-width: 1024px) 720px, 100vw" className="mt-8 max-w-2xl" />
        <div className="mt-10 max-w-2xl space-y-5">
          {post.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-base leading-relaxed text-ink/85">
              {paragraph}
            </p>
          ))}
        </div>
      </Band>
      <Band tone="card">
        <h2 className="text-3xl">Also in the journal</h2>
        <ul className="mt-6 divide-y divide-rule border-y border-rule">
          {others.map((item) => (
            <li key={item.slug}>
              <Link href={`/resources/${item.slug}`} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                <span className="font-display text-xl">{item.title}</span>
                <span className="text-xs text-muted-foreground">{item.date}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm">
          <Link href="/resources" className="underline decoration-copper underline-offset-4">
            All essays
          </Link>
        </p>
      </Band>
      <CtaBand
        title="The essay stops. The desk does not."
        text="If this is the problem on your floor, book a walkthrough that starts on that screen."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/security", label: "Security & compliance" }}
      />
    </>
  );
}
