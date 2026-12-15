import { PhotoFrame } from "@/components/marketing/photos";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta({
  title: "Terms",
  description: "The terms for using MediCore: one organization, the roles you assign, and the limits of the product.",
  path: "/terms",
  image: "journal",
});

export default function TermsPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Terms</Eyebrow>
            <h1 className="mt-3 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] text-balance">
              You run your organization. We run the software that keeps it separate.
            </h1>
            <p className="mt-4 text-sm text-muted-foreground">Last updated 15 December 2026.</p>
          </div>
          <PhotoFrame id="journal" className="lg:col-span-5" ratio="aspect-[4/3]" sizes="(min-width: 1024px) 420px, 100vw" />
        </div>
      </Band>
      <Band tone="card">
        <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>An organization admin is responsible for who is invited, which role they hold, and the clinical and financial records that organization enters. MediCore filters those records by organization. It does not review them for clinical correctness.</p>
          <p>Clinic and Hospital plans are monthly, per site, as listed on the pricing page. Group is contracted, and includes a security review before go-live. Creating an organization in the product starts that organization. It does not, by itself, sign a business associate agreement.</p>
          <p>You will not use the product to reach another organization’s records, to probe accounts that are not yours, or to present MediCore as certified, as a clearinghouse, or as connected to a system the security page says it does not speak to.</p>
          <p>The service is provided as the software behaves today, including the limits written on the security and integrations pages. Those limits are part of the agreement, not footnotes to be marketed away.</p>
          <p>Northbridge, Harborview, and Plover on the public site are fictional. Seeded sign-ins exist so an organization can be demonstrated. They are not an offer of those hospitals as customers.</p>
        </div>
      </Band>
      <CtaBand
        title="Questions about a contract belong in the walkthrough."
        text="Group pricing is where a security review and a business-associate discussion are scheduled, before anyone goes live."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/pricing", label: "Pricing" }}
      />
    </>
  );
}
