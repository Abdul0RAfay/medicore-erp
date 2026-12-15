import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { SlotImage } from "@/components/marketing/slot-image";
import { pageMeta } from "@/lib/page-meta";

const KINDS = [
  ["Regional implementers", "You already know the hospital. You run the four weeks: desks, hours, shelf, first close."],
  ["Billing offices", "You live in the invoice. You do not need us to pretend we submit the claim."],
  ["Clinical advisors", "You have stood at the bench or the ward desk. You tell us when a screen is lying."],
];

export const metadata = pageMeta({
  title: "Partners",
  description: "How implementation partners work with MediCore. No vendor logo wall.",
  path: "/partners",
});

export default function PartnersPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Partners</Eyebrow>
            <h1 className="mt-3 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] text-balance">
              People who already know the building.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              A partner implements MediCore. They do not resell a logo. There is no wall of other companies’ marks on this page, because those marks would be a claim we have not made.
            </p>
          </div>
          <SlotImage name="partners-cover" priority ratio="aspect-[4/3]" sizes="(min-width: 1024px) 520px, 100vw" className="lg:col-span-6" />
        </div>
      </Band>
      <Band tone="card">
        <h2 className="text-4xl">Three kinds of practice.</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {KINDS.map(([title, text], index) => (
            <article key={title} className="border-t border-copper pt-4">
              <p className="text-[0.72rem] tracking-[0.16em] text-muted-foreground uppercase">0{index + 1}</p>
              <h3 className="mt-2 text-2xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </Band>
      <Band>
        <div className="grid gap-8 lg:grid-cols-2">
          <SlotImage name="careers-office" ratio="aspect-[16/9]" sizes="(min-width: 1024px) 520px, 100vw" />
          <div>
            <h2 className="text-4xl">What we ask before we say yes.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              You can name a hospital you have implemented in, without turning that hospital into an advertisement. You will not describe MediCore as certified, connected to a clearinghouse, or integrated with a record system it does not speak to. The security page is the script.
            </p>
          </div>
        </div>
      </Band>
      <CtaBand
        title="Write as a practice, not as a logo."
        text="Use the walkthrough form. Say which buildings you already sit in, and which desk you would start with."
        primary={{ href: "/contact", label: "Write to the desk" }}
        secondary={{ href: "/security", label: "Read the limits first" }}
      />
    </>
  );
}
