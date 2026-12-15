import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { SlotImage } from "@/components/marketing/slot-image";
import { pageMeta } from "@/lib/page-meta";

const OPENINGS = [
  {
    title: "Implementation lead",
    where: "On site for the four-week rollout",
    text: "You sit with the desks, name the roles, and come back for the first Tuesday of invoices. You do not hand the building a slide and leave.",
  },
  {
    title: "Clinical product",
    where: "Remote, with days on a ward",
    text: "You write the chart, the board, and the bench the way the floor already talks. You refuse a feature that only looks like a chart.",
  },
  {
    title: "Security review",
    where: "With Group agreements",
    text: "You walk a privacy officer through tenant isolation, roles, the audit row, and the controls we do not claim. You do not invent a certification.",
  },
];

export const metadata = pageMeta({
  title: "Careers",
  description: "Open roles at MediCore: implementation, clinical product, and security review.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Careers</Eyebrow>
            <h1 className="mt-3 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] text-balance">
              The person who configured the roles comes back on Tuesday.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Three open roles. Write through the walkthrough form and name the role in the first line. There is no separate applicant portal.
            </p>
          </div>
          <SlotImage name="careers-office" priority ratio="aspect-[4/3]" sizes="(min-width: 1024px) 420px, 100vw" className="lg:col-span-5" />
        </div>
      </Band>
      <Band tone="card">
        <SlotImage name="careers-team" ratio="aspect-[16/9]" sizes="(min-width: 1024px) 1100px, 100vw" />
        <p className="mt-3 text-xs text-muted-foreground">On site. The roster and the first close of day need a witness.</p>
      </Band>
      <Band>
        <h2 className="text-4xl">Open roles</h2>
        <ol className="mt-8 border-t border-rule">
          {OPENINGS.map((role, index) => (
            <li key={role.title} className="grid gap-3 border-b border-rule py-6 md:grid-cols-[4rem_1fr]">
              <span className="font-display text-2xl text-copper">0{index + 1}</span>
              <div>
                <h3 className="text-2xl">{role.title}</h3>
                <p className="mt-1 text-xs tracking-[0.14em] text-muted-foreground uppercase">{role.where}</p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{role.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Band>
      <Band tone="card">
        <h2 className="text-3xl">How a note should read.</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Say which desk you have actually stood at, and which list you are tired of copying. A general letter about passion for healthcare will not be the one we answer first.
        </p>
      </Band>
      <CtaBand
        title="Name the role in the first line."
        text="The same form as a walkthrough. We reply at the work email."
        primary={{ href: "/contact", label: "Write to the desk" }}
        secondary={{ href: "/about", label: "How an implementation runs" }}
      />
    </>
  );
}
