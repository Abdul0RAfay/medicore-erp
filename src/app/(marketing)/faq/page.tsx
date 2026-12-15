import { pricingFaqs, securityFaqs } from "@/components/marketing/content";
import { Band, CtaBand, Eyebrow, FaqList } from "@/components/marketing/sections";
import { SlotImage } from "@/components/marketing/slot-image";
import { pageMeta } from "@/lib/page-meta";

const FLOOR = [
  {
    q: "Can one login see every module?",
    a: "No. Navigation, routes, and the service check use the same role map. A receptionist books. A pharmacist dispenses. An accountant bills. A missing card on the dashboard is the control.",
  },
  {
    q: "Are Northbridge and Harborview real customers?",
    a: "No. They are fictional organisations created by the seed so you can sign in and see that one tenant cannot open the other’s chart. Plover Diagnostic Centre is fictional and is not a login.",
  },
  {
    q: "Where do I ask for a walkthrough or a role?",
    a: "The contact form. Name the building, or name the role in the first line. A reply is promised at the work email on that form.",
  },
];

export const metadata = pageMeta({
  title: "FAQ",
  description: "Tenancy, claims, roles, fictional organisations, and the controls MediCore does not claim.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>FAQ</Eyebrow>
            <h1 className="mt-3 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] text-balance">
              The questions the floor actually asks.
            </h1>
          </div>
          <SlotImage name="faq-cover" priority ratio="aspect-[4/3]" sizes="(min-width: 1024px) 420px, 100vw" className="lg:col-span-5" />
        </div>
      </Band>
      <Band>
        <h2 className="text-3xl">The building</h2>
        <FaqList items={FLOOR} />
      </Band>
      <Band tone="card">
        <h2 className="text-3xl">Pricing</h2>
        <FaqList items={pricingFaqs} />
      </Band>
      <Band>
        <h2 className="text-3xl">Security</h2>
        <FaqList items={securityFaqs} />
      </Band>
      <CtaBand
        title="If your question is not here, it is probably a desk."
        text="Tell us which one. We will answer in prose, not a badge."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/security", label: "Security page" }}
      />
    </>
  );
}
