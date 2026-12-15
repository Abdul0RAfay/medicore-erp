import { PhotoFrame } from "@/components/marketing/photos";
import { securityFaqs } from "@/components/marketing/content";
import { Band, CtaBand, Eyebrow, FaqList } from "@/components/marketing/sections";

const controls = [
  {
    title: "Tenant isolation",
    text: "Every patient, appointment, invoice, medicine, lab order, shift, and audit row belongs to one organization. Services filter on that organization id. A signed-in user does not choose the tenant in the request. A second clinic on the same installation cannot open the first clinic’s chart.",
  },
  {
    title: "Role-based access",
    text: "Eight roles: platform admin, organization admin, doctor, nurse, receptionist, pharmacist, lab technician, accountant. Navigation, route checks, and the service-layer permission are the same map. A receptionist can book. A receptionist cannot dispense. A doctor’s day is their own appointments.",
  },
  {
    title: "Audit trail",
    text: "Important clinical and financial writes append a row: who, which action, which record, and a sentence. The row stays in the same organization as the record. It is a table a reviewer can read. It is not a claim that every click is stored.",
  },
  {
    title: "Passwords and sessions",
    text: "Passwords are hashed with bcrypt. Sessions are signed Auth.js cookies. A deactivated user or a suspended organization is refused by the data layer even if a cookie is still in the browser.",
  },
  {
    title: "Transport",
    text: "The hosted application is served over TLS. That protects the session on the wire. It is not field-level encryption of notes, and this page does not say that it is.",
  },
  {
    title: "Minimum necessary, in practice",
    text: "The dashboard hides figures the role cannot use. Pharmacy sees the shelf and the dispense queue. Accounts sees invoices. The missing card is the control, not an empty state.",
  },
];

const refused = [
  ["HIPAA certification", "There isn’t one to hold. Safeguards are listed above. A badge is not."],
  ["A live clearinghouse", "Claim status is stored on the invoice. The claim is not submitted to a payer from MediCore."],
  ["Field-level encryption", "Notes are not encrypted column by column. Ask for it in a Group review if you require it."],
  ["HL7 or FHIR feeds", "The chart, the order, and the result are inside MediCore. They are not exchanged with an external record system."],
  ["A penetration-test stamp", "We will walk through the controls. We will not invent a report."],
];

export const metadata = {
  title: "Security",
  description:
    "How MediCore isolates tenants, limits roles, audits important writes, and hashes passwords — and the controls it does not claim.",
};

export default function SecurityPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <Eyebrow>Security & compliance</Eyebrow>
        <div className="mt-4 grid gap-8 lg:grid-cols-12">
          <h1 className="text-[clamp(2.8rem,6vw,4.6rem)] leading-[0.92] text-balance lg:col-span-8">
            Controls you can point at. No badge we do not hold.
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-4 lg:pt-3">
            Healthcare software gets asked for HIPAA, encryption, and an audit trail, often in that order and often vaguely. This page is the specific list: what runs in the product, and what a security review should not pretend is there.
          </p>
        </div>
        <PhotoFrame id="security" priority ratio="aspect-[16/9]" sizes="(min-width: 1024px) 1100px, 100vw" className="mt-10" />
      </Band>

      <Band tone="card" id="controls">
        <h2 className="max-w-xl text-4xl">What the product actually enforces.</h2>
        <ol className="mt-10 border-t border-rule">
          {controls.map((control, index) => (
            <li key={control.title} className="grid gap-3 border-b border-rule py-6 md:grid-cols-[8rem_1fr] md:gap-8">
              <span className="font-display text-2xl text-copper tabular-nums">0{index + 1}</span>
              <div>
                <h3 className="text-2xl">{control.title}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{control.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Band>

      <Band id="limits">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Out of scope</Eyebrow>
            <h2 className="mt-3 text-4xl text-balance">What we will not print on a slide.</h2>
          </div>
          <dl className="divide-y divide-rule border-y border-rule lg:col-span-8">
            {refused.map(([title, text]) => (
              <div key={title} className="grid gap-2 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <dt className="text-sm font-medium">{title}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Band>

      <Band tone="card">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <Eyebrow>Asked outright</Eyebrow>
            <h2 className="mt-3 text-4xl">The three questions.</h2>
          </div>
          <FaqList items={securityFaqs} />
        </div>
      </Band>

      <CtaBand
        title="Bring the questionnaire."
        text="Group agreements include a security review and a business-associate discussion before go-live. Send the questions with the walkthrough request."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/pricing", label: "See where the review is included" }}
      />
    </>
  );
}
