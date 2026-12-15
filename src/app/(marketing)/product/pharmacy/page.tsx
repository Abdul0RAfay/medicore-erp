import { PhotoFrame } from "@/components/marketing/photos";
import { SlotImage } from "@/components/marketing/slot-image";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { pageMeta } from "@/lib/page-meta";

const SHELF = [
  ["Albuterol inhaler", "6 on hand", "Reorder at 12"],
  ["Lisinopril 10 mg", "40 on hand", "Reorder at 80"],
  ["Amoxicillin 500 mg", "240 on hand", "Above the line"],
];

export const metadata = pageMeta({
  title: "Pharmacy and inventory",
  description: "Catalog, suppliers, reorder levels, and a dispense that decrements the count on the shelf.",
  path: "/product/pharmacy",
  image: "pharmacy",
});

export default function PharmacyPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:order-2">
            <Eyebrow>Pharmacy</Eyebrow>
            <h1 className="mt-3 text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.95] text-balance">
              Hand over what the shelf can spare.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              The queue is active prescriptions. Dispensing looks at quantity on hand first, then writes the dispense, then the count is lower.
            </p>
          </div>
          <div className="lg:col-span-7 lg:order-1">
            <PhotoFrame id="pharmacy" priority sizes="(min-width: 1024px) 640px, 100vw" />
          </div>
        </div>
      </Band>

      <Band tone="card">
        <h2 className="text-4xl">Low stock is a list, not a red circle.</h2>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          A reorder level is a decision someone already made. The alert names the medicine, the count, and the level.
        </p>
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[32rem] text-sm">
            <caption className="sr-only">Example shelf counts</caption>
            <thead>
              <tr className="border-b border-rule text-left text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
                <th className="py-3 font-medium">Medicine</th>
                <th className="py-3 font-medium">On hand</th>
                <th className="py-3 font-medium">Line</th>
              </tr>
            </thead>
            <tbody>
              {SHELF.map(([name, onHand, line]) => (
                <tr key={name} className="border-b border-rule">
                  <th scope="row" className="py-3 text-left font-normal">{name}</th>
                  <td className="py-3 tabular-nums">{onHand}</td>
                  <td className="py-3 text-muted-foreground">{line}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Band>

      <Band>
        <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SlotImage name="home-workflow-dispense" ratio="aspect-[4/3]" sizes="(min-width: 1024px) 420px, 100vw" />
          <h2 className="text-4xl">Three writes, one shelf.</h2>
        </div>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            ["Catalog", "Name, form, supplier, quantity, reorder level."],
            ["Adjustment", "The shipment that arrived, or the vial that broke."],
            ["Dispense", "Checks the count, then decrements it against the prescription."],
          ].map(([title, text], index) => (
            <li key={title}>
              <p className="font-display text-3xl text-copper">0{index + 1}</p>
              <h3 className="mt-2 text-2xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </Band>

      <CtaBand
        title="Bring the sticky note from the monitor."
        text="If the supplier lives on a note, the medicine does not remember who you call. The catalog does."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/product/lab", label: "The bench is next door" }}
      />
    </>
  );
}
