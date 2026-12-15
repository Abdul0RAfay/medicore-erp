import { PhotoFrame } from "@/components/marketing/photos";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { pageMeta } from "@/lib/page-meta";

const ON_THE_CHART = [
  ["Demographics", "Name, MRN, phone, address, emergency contact, insurer, policy number."],
  ["Allergies", "Substance, severity, reaction. Visible before a prescription is written."],
  ["History and vitals", "Conditions and the measurements nursing recorded on this visit."],
  ["Notes", "The clinical note, signed by the person who wrote it."],
  ["Prescriptions", "Drug, dose, frequency, duration, quantity — the same catalog the pharmacy stocks."],
];

export const metadata = pageMeta({
  title: "Clinical records",
  description: "One chart for demographics, allergies, vitals, notes, and prescriptions, scoped to a single organization.",
  path: "/product/clinical",
  image: "clinical",
});

export default function ClinicalPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Clinical records</Eyebrow>
            <h1 className="mt-3 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] text-balance">
              The note starts from the allergy, not a blank page.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Search is by name, MRN, or phone. The chart that opens is this organization’s chart. A second clinic on the same installation cannot see it.
            </p>
          </div>
          <div className="lg:col-span-6">
            <PhotoFrame id="clinical" priority sizes="(min-width: 1024px) 560px, 100vw" />
          </div>
        </div>
      </Band>

      <Band tone="card">
        <h2 className="max-w-xl text-4xl">What is actually on the chart.</h2>
        <dl className="mt-8 divide-y divide-rule border-y border-rule">
          {ON_THE_CHART.map(([term, text]) => (
            <div key={term} className="grid gap-2 py-4 md:grid-cols-[14rem_1fr] md:gap-8">
              <dt className="font-medium">{term}</dt>
              <dd className="text-sm leading-relaxed text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </Band>

      <Band>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Who writes</Eyebrow>
            <h2 className="mt-3 text-4xl">The front desk does not sign the note.</h2>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground lg:col-span-7 lg:col-start-6">
            <PhotoFrame id="heroWardNight" ratio="aspect-[16/9]" sizes="(min-width: 1024px) 520px, 100vw" />
            <p>Reception registers the person and can correct a phone number or an address. That is demographics.</p>
            <p>Nursing records vitals and can maintain allergies. The physician writes the note and the prescription. Pharmacy dispenses against that prescription. Accounts never needs the note to issue an invoice. They need the patient.</p>
            <p>The permission map is the same one the navigation uses. A role that cannot write the chart does not get the form.</p>
          </div>
        </div>
      </Band>

      <Band tone="ink">
        <p className="max-w-3xl font-display text-3xl leading-snug text-paper md:text-4xl">
          The MRN is the handle the appointment, the lab order, and the invoice use. A free-text name is how two charts get born for one person.
        </p>
      </Band>

      <CtaBand
        title="Open a chart in the walkthrough."
        text="We start from search, then the allergy, then the note. Not from a tour of empty settings."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/product/scheduling", label: "Next: scheduling" }}
      />
    </>
  );
}
