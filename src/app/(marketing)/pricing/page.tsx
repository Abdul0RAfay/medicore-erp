import Link from "next/link";

import { comparison, pricingFaqs, tiers } from "@/components/marketing/content";
import { SlotImage } from "@/components/marketing/slot-image";
import { Band, CtaBand, Eyebrow, FaqList } from "@/components/marketing/sections";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Pricing",
  description: "Clinic, Hospital, and Group pricing for MediCore, with a comparison of what each tier includes.",
};

export default function PricingPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <Eyebrow>Pricing</Eyebrow>
        <div className="mt-4 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.92] text-balance">
              Priced by the building, not by the seat you forgot to count.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Clinic is the front desk, the chart, the board, and the bill. Hospital adds the shelf, the bench, and the roster. Group is more than one organization, with a security review before anyone goes live.
            </p>
          </div>
          <SlotImage name="pricing-cover" ratio="aspect-[16/9]" sizes="(min-width: 1024px) 420px, 100vw" className="lg:col-span-5" />
        </div>
        <div className="mt-12 grid gap-px border border-rule bg-rule lg:grid-cols-3">
          {tiers.map((tier) => (
            <article key={tier.name} className={cn("flex flex-col bg-paper p-6 md:p-8", tier.featured && "bg-card")}>
              <p className="text-[0.72rem] tracking-[0.18em] text-copper uppercase">
                {tier.featured ? "Most hospitals" : tier.name === "Group" ? "Several sites" : "One site"}
              </p>
              <h2 className="mt-3 text-3xl">{tier.name}</h2>
              <p className="mt-6 font-display text-5xl tracking-tight tabular-nums">{tier.price}</p>
              <p className="mt-1 text-xs text-muted-foreground">{tier.unit}</p>
              <p className="mt-4 text-sm leading-relaxed">{tier.summary}</p>
              <ul className="mt-6 flex-1 divide-y divide-rule border-y border-rule">
                {tier.points.map((point) => (
                  <li key={point} className="py-2 text-sm">
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href={tier.name === "Group" ? "/contact" : "/register"}
                className={cn(
                  "mt-6 inline-flex h-11 items-center justify-center px-4 text-sm font-medium",
                  tier.featured ? "bg-ink text-paper hover:bg-ink/90" : "border border-rule hover:bg-muted",
                )}
              >
                {tier.name === "Group" ? "Talk to us" : "Create an organization"}
              </Link>
            </article>
          ))}
        </div>
      </Band>

      <Band tone="card" id="compare">
        <Eyebrow>Comparison</Eyebrow>
        <h2 className="mt-3 max-w-xl text-4xl text-balance">What is on the plan, line by line.</h2>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-sm">
            <caption className="sr-only">Clinic, Hospital, and Group plan comparison</caption>
            <thead>
              <tr className="border-b border-rule text-left">
                <th scope="col" className="py-3 pr-4 font-medium">
                  Included
                </th>
                <th scope="col" className="px-3 py-3 font-medium">
                  Clinic
                </th>
                <th scope="col" className="bg-ink px-3 py-3 font-medium text-paper">
                  Hospital
                </th>
                <th scope="col" className="px-3 py-3 font-medium">
                  Group
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.feature} className="border-b border-rule">
                  <th scope="row" className="py-3 pr-4 text-left font-normal">
                    {row.feature}
                  </th>
                  <td className="px-3 py-3 text-muted-foreground">{row.clinic}</td>
                  <td className="bg-ink/5 px-3 py-3">{row.hospital}</td>
                  <td className="px-3 py-3 text-muted-foreground">{row.group}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-2xl text-xs leading-relaxed text-muted-foreground">
          Claim status is recorded on the invoice. MediCore does not submit to a clearinghouse. Pharmacy, laboratory, and the weekly roster are Hospital and Group.
        </p>
      </Band>

      <Band id="faq">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-3 text-4xl">Before you pick a tier.</h2>
          </div>
          <FaqList items={pricingFaqs} />
        </div>
      </Band>

      <CtaBand
        title="Not sure which desk you are buying for?"
        text="Tell us the building. Clinic, hospital, lab, or a group of them. The reply names the tier that matches the rooms you actually run."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/security", label: "Read the controls first" }}
      />
    </>
  );
}
