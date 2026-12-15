import { PhotoFrame } from "@/components/marketing/photos";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta({
  title: "Privacy",
  description: "What MediCore stores, who can read it, and what we do not do with an organization’s records.",
  path: "/privacy",
  image: "security",
});

export default function PrivacyPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Privacy</Eyebrow>
            <h1 className="mt-3 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] text-balance">
              The chart belongs to the organization that wrote it.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              This page describes the product as it runs. It is not a certification, and it is not a business associate agreement. Group contracts cover that discussion before go-live.
            </p>
          </div>
          <PhotoFrame id="security" priority className="lg:col-span-5" ratio="aspect-[16/9]" sizes="(min-width: 1024px) 420px, 100vw" />
        </div>
      </Band>
      <Band tone="card">
        <h2 className="text-3xl">What is stored</h2>
        <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>Account data: name, email, a bcrypt hash of the password, role, and organization. Sessions are signed cookies.</p>
          <p>Operational data the organization enters: patients, appointments, invoices, medicines, lab orders, staff shifts, and audit rows of important writes. Every one of those rows carries the organization id. Queries filter on it.</p>
          <p>The walkthrough form on this site confirms in the browser. It does not, today, store the request on a server or send email.</p>
        </div>
      </Band>
      <Band>
        <h2 className="text-3xl">Who can read it</h2>
        <div className="mt-6 max-w-3xl space-y-4 text-sm leading-relaxed text-muted-foreground">
          <p>People in that organization, and only the slice their role allows. Another organization cannot open the chart, the shelf, or the invoices. A platform admin can see tenant records across organizations; that role is not a clinical login for a single ward.</p>
          <p>We do not sell patient records, and we do not use them to train a model. The photographs on the marketing site are generated stills. They are not pictures of your patients.</p>
        </div>
      </Band>
      <Band tone="card">
        <h2 className="text-3xl">What this page does not promise</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Field-level encryption of notes, a HIPAA certification, and a published penetration-test report are not claims we make. Transport to the hosted application is TLS. Passwords are hashed. If a review needs a control that is not on the security page, ask for it before go-live.
        </p>
      </Band>
      <CtaBand
        title="Send the privacy questions with the walkthrough."
        text="We would rather answer them in writing than leave them as a badge on this page."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/security", label: "Security controls" }}
      />
    </>
  );
}
