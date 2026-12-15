import Link from "next/link";

import { metrics, modules, roles, testimonials, workflow } from "@/components/marketing/content";
import { DashboardMock, FloorPlate } from "@/components/marketing/mocks";
import { Band, CtaBand, Eyebrow, MetricStrip } from "@/components/marketing/sections";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: { absolute: `${siteConfig.name} · ${siteConfig.tagline}` },
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <>
      <section className="border-b border-rule">
        <div className="mx-auto grid w-full max-w-[1180px] gap-12 px-5 pt-12 pb-6 md:px-8 md:pt-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[0.72rem] tracking-[0.18em] text-muted-foreground uppercase">
              Operations · for the building, not the brochure
            </p>
            <h1 className="mt-4 max-w-[14ch] text-[clamp(3.1rem,7vw,5.6rem)] leading-[0.9] text-balance">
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
                Read the seven modules
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 lg:mb-2">
            <DashboardMock />
          </div>
        </div>
        <div className="mx-auto w-full max-w-[1180px] px-5 md:px-8">
          <MetricStrip items={metrics} />
        </div>
        <div className="h-8" />
      </section>

      <Band>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>A Tuesday</Eyebrow>
            <h2 className="mt-3 text-4xl text-balance md:text-5xl">From the front door to the cashier window.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Five handoffs. None of them is a phone call to ask where the chart went.
            </p>
          </div>
          <ol className="border-t border-rule">
            {workflow.map((step) => (
              <li key={step.index} className="grid gap-3 border-b border-rule py-6 sm:grid-cols-[4rem_1fr]">
                <span className="font-display text-2xl text-copper tabular-nums">{step.index}</span>
                <div>
                  <h3 className="text-2xl">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Band>

      <Band tone="card" id="modules">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <Eyebrow>Index</Eyebrow>
            <h2 className="mt-3 text-4xl md:text-5xl">Seven modules. The MRN is the thread.</h2>
          </div>
          <Link href="/product" className="text-sm underline decoration-copper underline-offset-[5px]">
            Open the product pages
          </Link>
        </div>
        <div className="mt-10 border-t border-rule">
          {modules.map((module) => (
            <Link
              key={module.id}
              href={`/product#${module.id}`}
              className="grid gap-2 border-b border-rule py-5 transition-colors hover:bg-paper sm:grid-cols-[4rem_14rem_1fr] sm:items-baseline sm:gap-6"
            >
              <span className="font-display text-xl text-copper tabular-nums">{module.index}</span>
              <span className="font-display text-2xl tracking-tight">{module.title}</span>
              <span className="text-sm leading-relaxed text-muted-foreground">{module.lede}</span>
            </Link>
          ))}
        </div>
      </Band>

      <Band>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <FloorPlate />
            <p className="mt-3 text-xs text-muted-foreground">
              Ward, pharmacy, laboratory, cashier. Four rooms, one tenant, no extra logo row.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow>Who opens what</Eyebrow>
            <h2 className="mt-3 text-4xl text-balance">The morning screen depends on the job.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Eight roles. Navigation and the actions behind it follow the same map, so a receptionist
              does not inherit the general ledger and a pharmacist does not inherit the roster.
            </p>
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
        <Eyebrow>From the floor</Eyebrow>
        <figure className="mt-6 max-w-3xl">
          <blockquote className="font-display text-3xl leading-snug text-balance text-paper md:text-4xl">
            “{testimonials[0].quote}”
          </blockquote>
          <figcaption className="mt-6 text-sm text-paper/70">
            <span className="text-paper">{testimonials[0].name}</span>
            {" · "}
            {testimonials[0].role}
          </figcaption>
        </figure>
        <div className="mt-12 grid gap-8 border-t border-paper/15 pt-8 md:grid-cols-2">
          {testimonials.slice(1).map((item) => (
            <figure key={item.name}>
              <blockquote className="text-sm leading-relaxed text-paper/85">“{item.quote}”</blockquote>
              <figcaption className="mt-3 text-xs text-paper/60">
                {item.name} · {item.role}
              </figcaption>
            </figure>
          ))}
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
