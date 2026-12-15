import { InvoiceMock } from "@/components/marketing/mocks";
import { PhotoFrame } from "@/components/marketing/photos";
import { SlotImage } from "@/components/marketing/slot-image";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta({
  title: "Billing and claims",
  description: "Invoice lines, payments, a balance, and claim status on the same bill. No clearinghouse submission.",
  path: "/product/billing",
  image: "billing",
});

export default function BillingPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Billing</Eyebrow>
            <h1 className="mt-3 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] text-balance">
              The bill leaves with the chart.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Lines, payments, the remaining balance, and a claim status. Accounts issues the invoice from the patient. They do not reconstruct the visit from three exports at 6 p.m.
            </p>
            <PhotoFrame id="billing" priority className="mt-8" sizes="(min-width: 1024px) 520px, 100vw" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-16">
            <InvoiceMock />
          </div>
        </div>
      </Band>

      <Band tone="card">
        <h2 className="text-4xl">Claim status is four words.</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Drafted", "The bill exists. It has not been sent."],
            ["Submitted", "The office marked it sent. MediCore did not send it."],
            ["Approved", "The payer decision, recorded here."],
            ["Denied", "Also recorded here, next to the balance."],
          ].map(([title, text]) => (
            <li key={title} className="border-t border-copper pt-3">
              <h3 className="text-2xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band>
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <SlotImage name="home-workflow-discharge" ratio="aspect-[4/3]" sizes="(min-width: 1024px) 520px, 100vw" />
          <div>
        <h2 className="max-w-2xl text-4xl">We do not submit to a payer.</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          A clearinghouse connection is not part of the product. The book of record stays accurate when the payer connection lives somewhere else. Outstanding on the dashboard is issued and partial invoices, after payments. Collected is what was posted this month.
        </p>
          </div>
        </div>
      </Band>

      <CtaBand
        title="Bring Tuesday’s discharges."
        text="If accounts cannot open the patient the ward closed at 14:10, another dashboard will not fix it."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/pricing", label: "Where billing sits in the tiers" }}
      />
    </>
  );
}
