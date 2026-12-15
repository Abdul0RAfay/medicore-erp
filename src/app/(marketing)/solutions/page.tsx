import Link from "next/link";

import { solutions } from "@/components/marketing/content";
import { FloorPlate, InvoiceMock, LabMock, PharmacyMock, ScheduleMock } from "@/components/marketing/mocks";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";

const figures = [FloorPlate, ScheduleMock, LabMock, PharmacyMock] as const;

export const metadata = {
  title: "Solutions",
  description:
    "How MediCore runs a hospital, a multi-specialty clinic, a diagnostic lab, and a pharmacy — the desks, not a slogan.",
};

export default function SolutionsPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <Eyebrow>Solutions</Eyebrow>
        <div className="mt-4 grid items-end gap-8 lg:grid-cols-12">
          <h1 className="text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.92] text-balance lg:col-span-8">
            Four kinds of building. The same rule: one organization.
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-4">
            A hospital needs a night roster. A clinic needs a front desk that does not double-book.
            A lab needs a queue. A pharmacy needs a count. The product does not pretend those are the same morning.
          </p>
        </div>
      </Band>

      {solutions.map((solution, index) => {
        const Figure = figures[index] ?? InvoiceMock;
        return (
          <Band key={solution.id} id={solution.id} tone={index % 2 === 0 ? "card" : "paper"}>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-[0.72rem] tracking-[0.18em] text-copper uppercase">
                  {solution.index} · {solution.eyebrow}
                </p>
                <h2 className="mt-3 text-4xl text-balance md:text-[2.7rem] md:leading-[1.05]">{solution.title}</h2>
                <p className="mt-4 text-base leading-relaxed text-ink/80">{solution.lede}</p>
                {solution.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
                <dl className="mt-8 grid border border-rule sm:grid-cols-3">
                  {solution.facts.map(([label, value]) => (
                    <div key={label} className="border-b border-rule px-4 py-4 last:border-b-0 sm:border-r sm:border-b-0 sm:last:border-r-0">
                      <dt className="text-[10px] tracking-[0.16em] text-muted-foreground uppercase">{label}</dt>
                      <dd className="mt-2 text-sm">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="lg:col-span-5">
                {Figure === FloorPlate ? <FloorPlate /> : <Figure />}
                {index === 0 ? (
                  <p className="mt-4 text-sm">
                    <Link href="/customers" className="underline decoration-copper underline-offset-4">
                      Read how St. Brigid retired the discharge workbook
                    </Link>
                  </p>
                ) : null}
              </div>
            </div>
          </Band>
        );
      })}

      <CtaBand
        title="Name the building. We will start from that desk."
        text="Hospital, clinic, lab, or pharmacy — the walkthrough follows the queue you already have, not a tour of every screen."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/customers", label: "Customer stories" }}
      />
    </>
  );
}