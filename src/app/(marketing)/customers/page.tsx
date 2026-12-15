import Link from "next/link";

import { caseStudies } from "@/components/marketing/content";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";

export const metadata = {
  title: "Customers",
  description:
    "How St. Brigid, Lumen Specialty Group, and Red Cedar Diagnostics run the chart, the board, and the bench on MediCore.",
};

export default function CustomersPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <Eyebrow>Customers</Eyebrow>
        <div className="mt-4 grid gap-8 lg:grid-cols-12">
          <h1 className="text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.92] text-balance lg:col-span-8">
            Three buildings. The problem was never “engagement.”
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-4 lg:pt-3">
            A workbook, a double-booked hour, a result that lived in a phone call. The stories below are those operations, after the record moved.
          </p>
        </div>
      </Band>

      {caseStudies.map((study, index) => (
        <Band key={study.slug} id={study.slug} tone={index % 2 === 1 ? "card" : "paper"}>
          <article className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[0.72rem] tracking-[0.18em] text-copper uppercase">{study.kind}</p>
              <h2 className="mt-3 text-4xl text-balance">{study.org}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{study.place}</p>
              <dl className="mt-8 border-t border-rule">
                {study.figures.map(([value, label]) => (
                  <div key={label} className="border-b border-rule py-4">
                    <dt className="font-display text-3xl tracking-tight">{value}</dt>
                    <dd className="mt-1 text-sm text-muted-foreground">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <h3 className="text-3xl text-balance md:text-4xl">{study.title}</h3>
              <p className="mt-4 text-base leading-relaxed">{study.summary}</p>
              {study.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
              <p className="mt-6 text-sm">
                <Link href="/contact" className="underline decoration-copper underline-offset-4">
                  Ask for a walkthrough like {study.org.split(" ")[0]}’s
                </Link>
              </p>
            </div>
          </article>
        </Band>
      ))}

      <CtaBand
        title="Your workbook has a name too."
        text="Bring the spreadsheet, the day-sheet, or the pile on the bench. The walkthrough starts there."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/product", label: "See the modules they use" }}
      />
    </>
  );
}
