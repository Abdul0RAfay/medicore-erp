import Link from "next/link";

import { metrics, modules, roles } from "@/components/marketing/content";
import { DashboardMock } from "@/components/marketing/mocks";
import { PhotoFrame } from "@/components/marketing/photos";
import { Band, CtaBand, Eyebrow, MetricStrip } from "@/components/marketing/sections";
import { SlotImage, type SlotName } from "@/components/marketing/slot-image";
import { TestimonialCarousel } from "@/components/marketing/testimonial-carousel";
import { WordmarkWall } from "@/components/marketing/wordmark-wall";
import { siteConfig } from "@/config/site";

const MODULE_HREFS: Record<string, string> = {
  records: "/product/clinical",
  scheduling: "/product/scheduling",
  billing: "/product/billing",
  pharmacy: "/product/pharmacy",
  laboratory: "/product/lab",
  staff: "/product/staff",
  analytics: "/product#analytics",
};

const BEATS: { slot: SlotName; index: string; title: string; text: string }[] = [
  {
    slot: "home-workflow-intake",
    index: "01",
    title: "Reception finds the chart",
    text: "The clipboard is the search: name, MRN, or phone. The visit is booked against a doctor who is actually on the board that hour.",
  },
  {
    slot: "home-workflow-consult",
    index: "02",
    title: "The note is written in the room",
    text: "The physician examines, then writes. Allergies are already on the chart, so the note does not start from a blank page. Nursing’s vitals are on that same record.",
  },
  {
    slot: "home-workflow-dispense",
    index: "03",
    title: "Pharmacy hands over what the shelf holds",
    text: "The bag crosses the hatch only after the count is checked. Dispensing then moves the quantity on hand. The lab result, if one was ordered, is already on the visit.",
  },
  {
    slot: "home-workflow-discharge",
    index: "04",
    title: "The patient and the bill leave together",
    text: "A nurse walks them to the door. Accounts issue the invoice from the same MRN, with the claim status on that bill, not from a workbook rebuilt at 6 p.m.",
  },
];

export const metadata = {
  title: { absolute: `${siteConfig.name} · ${siteConfig.tagline}` },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.product,
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero-ward-night.webp",
        width: 1280,
        height: 720,
        alt: "Two nurses in teal scrubs reviewing a paper chart and a tablet at a ward nurse station at night.",
      },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <section className="border-b border-rule">
        <div className="mx-auto grid w-full max-w-[1180px] gap-12 px-5 pt-12 pb-6 md:px-8 md:pt-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-[0.72rem] tracking-[0.18em] text-muted-foreground uppercase">
              Operations · for the building, not the brochure
            </p>
            <h1 className="mt-4 max-w-[12ch] text-[clamp(3.1rem,7vw,5.4rem)] leading-[0.9] text-balance">
              The chart, the roster, and the bill.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              MediCore is how a hospital, clinic, lab, or pharmacy runs the day: who is on the board,
              what the bench sent back, which inhalers are left, and what the payer still owes. One
              organization. The next organization cannot see it.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link href="/contact" className="inline-flex h-11 items-center bg-ink px-5 text-sm font-medium text-paper hover:bg-ink/90">
                Book a walkthrough
              </Link>
              <Link href="/product" className="text-sm underline decoration-copper underline-offset-[5px] hover:decoration-ink">
                Read the six desks
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <PhotoFrame id="heroWardNight" priority ratio="aspect-[16/9]" sizes="(min-width: 1024px) 560px, 100vw" />
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Night handover. The chart is paper in the photograph and a record in the product. Both have to agree.
            </p>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[1180px] px-5 md:px-8">
          <MetricStrip items={metrics} />
        </div>
        <div className="h-8" />
      </section>

      <Band>
        <div className="max-w-xl">
          <Eyebrow>A Tuesday</Eyebrow>
          <h2 className="mt-3 text-4xl text-balance md:text-5xl">From the front door to the cashier window.</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Four handoffs. The lab sits between the consult and the dispense: the order stays on the visit, and the result is typed onto that order.
          </p>
        </div>
        <ol className="mt-12 grid gap-12">
          {BEATS.map((beat, index) => (
            <li key={beat.slot} className="grid items-center gap-6 border-t border-rule pt-8 lg:grid-cols-12">
              <div className={index % 2 === 1 ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"}>
                <SlotImage name={beat.slot} sizes="(min-width: 1024px) 640px, 100vw" ratio="aspect-[16/9]" />
              </div>
              <div className={index % 2 === 1 ? "lg:order-1 lg:col-span-4" : "lg:col-span-4 lg:col-start-9"}>
                <p className="font-display text-3xl text-copper tabular-nums">{beat.index}</p>
                <h3 className="mt-2 text-3xl">{beat.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{beat.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Band>

      <Band tone="card">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>What the morning screen holds</Eyebrow>
            <h2 className="mt-3 text-4xl text-balance">Figures for the role that signed in.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Not a poster of every module. The administrator sees the house. The physician sees their day. The pharmacist sees the shelf.
            </p>
          </div>
          <div className="lg:col-span-7">
            <DashboardMock />
          </div>
        </div>
      </Band>

      <Band>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SlotImage name="impact-band" ratio="aspect-[16/9]" sizes="(min-width: 1024px) 680px, 100vw" />
          </div>
          <div className="lg:col-span-5">
            <Eyebrow>Impact</Eyebrow>
            <h2 className="mt-3 text-4xl text-balance">Three things that stop being a copy.</h2>
            <ul className="mt-6 divide-y divide-rule border-y border-rule">
              {[
                ["The person", "Appointment, order, and invoice share an MRN."],
                ["The tenant", "Northbridge and Harborview are separate fictional organisations. Their charts do not cross."],
                ["The night", "Coverage is a shift with an end time, not a text message."],
              ].map(([title, text]) => (
                <li key={title} className="py-4">
                  <p className="font-medium">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      <Band tone="card" id="modules">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <Eyebrow>Index</Eyebrow>
            <h2 className="mt-3 text-4xl md:text-5xl">Six desks, and the figures that follow them.</h2>
          </div>
          <Link href="/product" className="text-sm underline decoration-copper underline-offset-[5px]">
            Open the product
          </Link>
        </div>
        <div className="mt-10 border-t border-rule">
          {modules.map((module) => (
            <Link
              key={module.id}
              href={MODULE_HREFS[module.id] ?? "/product"}
              className="grid gap-2 border-b border-rule py-5 hover:bg-paper sm:grid-cols-[4rem_14rem_1fr] sm:items-baseline sm:gap-6"
            >
              <span className="font-display text-xl text-copper tabular-nums">{module.index}</span>
              <span className="font-display text-2xl tracking-tight">{module.title}</span>
              <span className="text-sm leading-relaxed text-muted-foreground">{module.lede}</span>
            </Link>
          ))}
        </div>
      </Band>

      <Band>
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="grid gap-4 lg:col-span-5">
            <PhotoFrame id="clinic" sizes="(min-width: 1024px) 420px, 100vw" ratio="aspect-[4/3]" />
            <p className="text-xs text-muted-foreground">Front desk, ward, bench, window, cashier. The photograph is the building. The list is who opens which screen.</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow>Who opens what</Eyebrow>
            <h2 className="mt-3 text-4xl text-balance">The morning screen depends on the job.</h2>
            <dl className="mt-8 divide-y divide-rule border-y border-rule">
              {roles.map(([role, duty]) => (
                <div key={role} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="text-sm font-medium">{role}</dt>
                  <dd className="text-sm text-muted-foreground">{duty}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Band>

      <Band tone="ink">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Voices from the fictional organisations</Eyebrow>
            <p className="mt-3 max-w-md text-sm text-paper/70">
              Northbridge and Harborview are seeded tenants you can sign in to. The lines below are written for that walkthrough. They are not customer quotations.
            </p>
            <div className="mt-8">
              <TestimonialCarousel />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 lg:col-span-5">
            <SlotImage name="testimonial-1" ratio="aspect-[3/4]" sizes="180px" />
            <SlotImage name="testimonial-2" ratio="aspect-[3/4]" sizes="180px" />
            <SlotImage name="testimonial-3" ratio="aspect-[3/4]" sizes="180px" />
          </div>
        </div>
      </Band>

      <Band>
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Handoffs</Eyebrow>
            <h2 className="mt-3 text-4xl text-balance">Names of desks, not vendors.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              MediCore does not carry another company’s mark. The wall is the work that already moves through the building.
            </p>
            <Link href="/integrations" className="mt-4 inline-block text-sm underline decoration-copper underline-offset-4">
              What we connect, and what we do not
            </Link>
          </div>
          <div className="lg:col-span-7">
            <SlotImage name="integrations-cover" ratio="aspect-[16/9]" sizes="(min-width: 1024px) 640px, 100vw" className="mb-4" />
            <WordmarkWall />
          </div>
        </div>
      </Band>

      <CtaBand
        title="Bring the workbook, the roster, and the shelf count."
        text="A walkthrough uses your desks — front, ward, pharmacy, lab, billing — and shows the screen each one actually gets."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/pricing", label: "See clinic, hospital, and group pricing" }}
      />
    </>
  );
}
