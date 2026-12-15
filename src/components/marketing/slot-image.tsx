import "server-only";

import fs from "node:fs";
import path from "node:path";

import Image from "next/image";

import { cn } from "@/lib/utils";

/** Second-batch files. Drop `public/images/<name>.webp` in place and the placeholder goes away. */
export const slots = {
  "home-workflow-intake": {
    label: "Intake",
    alt: "A receptionist hands a clipboard and pen to an elderly woman with a cane at a hospital front desk.",
  },
  "home-workflow-consult": {
    label: "Consult",
    alt: "A doctor examines a young man's wrist and writes notes on a paper pad.",
  },
  "home-workflow-dispense": {
    label: "Dispense",
    alt: "A pharmacist hands a paper bag of medicine to a woman through a pharmacy hatch.",
  },
  "home-workflow-discharge": {
    label: "Discharge",
    alt: "A nurse guides an elderly patient in a coat towards the hospital exit where a relative waits.",
  },
  "impact-band": {
    label: "The floor",
    alt: "A long teal-walled hospital corridor in morning light with a porter pushing a wheelchair in the distance.",
  },
  "testimonial-1": {
    label: "Northbridge",
    alt: "A hospital chief operating officer in a navy blazer stands in front of a glass-walled boardroom.",
  },
  "testimonial-2": {
    label: "Night charge",
    alt: "A head nurse in teal scrubs and a cardigan smiles in front of a softly blurred ward.",
  },
  "testimonial-3": {
    label: "Physician",
    alt: "A finance lead with glasses sits at a desk with paper ledgers and a calculator.",
  },
  "story-northbridge": {
    label: "Northbridge",
    alt: "A large general hospital with a covered ambulance bay and staff crossing the plaza on a grey morning.",
  },
  "story-harborview": {
    label: "Harborview",
    alt: "A whitewashed coastal clinic with a teal door above a harbour; two women sit on the steps.",
  },
  "story-third": {
    label: "Plover",
    alt: "A lab technician in a white coat labels sample vials at a bench with analyzers behind him.",
  },
  "integrations-cover": {
    label: "Handoffs",
    alt: "Copper wires and a teal cord joined by a brass connector on cream paper.",
  },
  "careers-office": {
    label: "The desk",
    alt: "An engineer works at a laptop while a clinician in scrubs chats at the next desk in a bright office.",
  },
  "careers-team": {
    label: "On site",
    alt: "A mixed team laughs while sharing lunch on a rooftop terrace.",
  },
  "partners-cover": {
    label: "Partners",
    alt: "Two people shake hands over a desk with a teal folder and a copper pen.",
  },
  "faq-cover": {
    label: "Questions",
    alt: "An overhead view of a blank notebook, blank index cards, a pencil and a teal mug.",
  },
  "changelog-cover": {
    label: "Changelog",
    alt: "A squared stack of paper with a brass ruler, a copper tape dispenser and a teal notebook.",
  },
  "staff-roster": {
    label: "Roster",
    alt: "A night nurse hands over to a day nurse in front of a corkboard roster in early light.",
  },
  "pricing-cover": {
    label: "Pricing",
    alt: "A tidy administrator's desk with a teal ledger, pen, brass scale, calculator and copper lamp.",
  },
  "cta-band": {
    label: "Walkthrough",
    alt: "A quiet hospital courtyard garden with a stone bench and a tree at golden hour.",
  },
} as const;

export type SlotName = keyof typeof slots;

function fileReady(name: string) {
  return fs.existsSync(path.join(process.cwd(), "public", "images", `${name}.webp`));
}

export function SlotImage({
  name,
  priority = false,
  sizes = "(min-width: 1024px) 560px, 100vw",
  ratio = "aspect-[4/3]",
  className,
}: {
  name: SlotName;
  priority?: boolean;
  sizes?: string;
  ratio?: string;
  className?: string;
}) {
  const slot = slots[name];
  const ready = fileReady(name);

  if (!ready) {
    return (
      <figure
        className={cn("relative overflow-hidden border border-rule bg-card", ratio, className)}
        aria-hidden
      >
        <Image
          src="/images/pattern-texture.webp"
          alt=""
          fill
          sizes={sizes}
          className="object-cover opacity-80"
        />
        <span className="absolute top-0 bottom-0 left-0 w-1 bg-copper" />
        <figcaption className="absolute right-3 bottom-3 left-4 text-[0.68rem] tracking-[0.18em] text-ink/80 uppercase">
          {slot.label}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className={cn("relative overflow-hidden border border-rule bg-card", ratio, className)}>
      <Image
        src={`/images/${name}.webp`}
        alt={slot.alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
    </figure>
  );
}
