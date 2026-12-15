import { WordmarkWall } from "@/components/marketing/wordmark-wall";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { SlotImage } from "@/components/marketing/slot-image";
import { pageMeta } from "@/lib/page-meta";

const HANDS = [
  ["Chart", "Demographics, allergies, notes, prescriptions. Stays in the organization."],
  ["Board", "Appointments and doctor hours. The overlap check is inside MediCore."],
  ["Bench", "Orders and results. The analyzer is not driven from here."],
  ["Shelf", "Catalog, reorder, dispense. The count moves when the medicine is handed over."],
  ["Ledger", "Invoices, payments, claim status. A clearinghouse is not attached."],
  ["Roster", "Departments and this week’s shifts. Not a chat thread."],
];

export const metadata = pageMeta({
  title: "Integrations",
  description: "The handoffs MediCore keeps inside one organization, and the systems it does not connect to.",
  path: "/integrations",
});

export default function IntegrationsPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Integrations</Eyebrow>
            <h1 className="mt-3 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] text-balance">
              The handoff is the product. The feed is not.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              MediCore keeps the record the people in the building touch. It does not pretend to be a clearinghouse, an analyzer, or a national record exchange.
            </p>
          </div>
          <SlotImage name="integrations-cover" priority ratio="aspect-[4/3]" sizes="(min-width: 1024px) 520px, 100vw" className="lg:col-span-6" />
        </div>
      </Band>
      <Band tone="card">
        <h2 className="text-4xl">Wordmarks of desks.</h2>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          These are names we set in type. They are not logos of other companies, and they are not a claim that those companies are connected.
        </p>
        <div className="mt-8">
          <WordmarkWall />
        </div>
      </Band>
      <Band>
        <h2 className="text-4xl">What moves, and where it stops.</h2>
        <dl className="mt-8 divide-y divide-rule border-y border-rule">
          {HANDS.map(([term, text]) => (
            <div key={term} className="grid gap-2 py-4 md:grid-cols-[10rem_1fr] md:gap-8">
              <dt className="font-display text-2xl">{term}</dt>
              <dd className="text-sm leading-relaxed text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </Band>
      <Band tone="card">
        <h2 className="max-w-xl text-4xl">Out of scope, on purpose.</h2>
        <ul className="mt-6 max-w-2xl space-y-3 text-sm leading-relaxed text-muted-foreground">
          <li>No HL7 or FHIR feed to an external record.</li>
          <li>No live claim submission to a payer.</li>
          <li>No driver for a laboratory analyzer or a scanner.</li>
          <li>CSV and the screen itself are how a person leaves with a list. There is no hidden interface hiding behind the wordmarks.</li>
        </ul>
      </Band>
      <CtaBand
        title="If the questionnaire names a feed, send the questionnaire."
        text="Group agreements include a security review. Say which connection you actually need. We will say whether it exists."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/security", label: "The controls" }}
      />
    </>
  );
}
