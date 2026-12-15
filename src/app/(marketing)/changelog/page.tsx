import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { SlotImage } from "@/components/marketing/slot-image";
import { pageMeta } from "@/lib/page-meta";

const ENTRIES = [
  {
    date: "15 December 2026",
    title: "Photographs in the sections, not only the hero",
    text: "Marketing pages carry editorial stills inside feature rows, stories, and the closing band. The courtyard photograph holds the call to action in its open sky.",
  },
  {
    date: "15 December 2026",
    title: "Separate pages for each desk and each building",
    text: "Clinical records, scheduling, pharmacy, laboratory, billing, and staff each have a page. Hospitals, clinic networks, and diagnostic centres do too. Customer stories are labeled as fictional organisations.",
  },
  {
    date: "December 2026",
    title: "The ledger interface",
    text: "Paper, teal ink, and a copper mark replace the earlier generic shell. The signed-in dashboard, tables, and forms use the same tokens. Auth and tenancy were not rewritten.",
  },
  {
    date: "November 2026",
    title: "Claim status stays on the invoice",
    text: "Drafted, submitted, approved, denied. The product records the status. It does not submit the claim.",
  },
  {
    date: "October 2026",
    title: "Dispense checks the shelf first",
    text: "A prescription cannot decrement a count the shelf does not hold. Low stock names the item and the reorder level.",
  },
];

export const metadata = pageMeta({
  title: "Changelog",
  description: "What changed in MediCore, dated. Product behavior, not a list of slogans.",
  path: "/changelog",
});

export default function ChangelogPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <Eyebrow>Changelog</Eyebrow>
        <h1 className="mt-3 max-w-3xl text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] text-balance">
          Dated changes. No release theatre.
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
          If a line does not say what a person at a desk can now do, or what the product still refuses to do, it does not belong here.
        </p>
        <SlotImage
          name="changelog-cover"
          priority
          ratio="aspect-[16/9]"
          sizes="(min-width: 1180px) 1100px, 100vw"
          className="mt-10"
        />
        <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted-foreground">
          The darkest still in the set. The type stays on the paper, not on the photograph.
        </p>
      </Band>
      <Band tone="card">
        <ol className="border-t border-rule">
          {ENTRIES.map((entry) => (
            <li key={entry.title} className="grid gap-3 border-b border-rule py-6 md:grid-cols-[12rem_1fr] md:gap-8">
              <time className="text-xs tracking-[0.14em] text-copper uppercase">{entry.date}</time>
              <div>
                <h2 className="text-2xl">{entry.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{entry.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Band>
      <CtaBand
        title="If you need a change that is not on this list, say which desk."
        text="The walkthrough is a better place for that than a feature ballot."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/resources", label: "Field notes" }}
      />
    </>
  );
}
