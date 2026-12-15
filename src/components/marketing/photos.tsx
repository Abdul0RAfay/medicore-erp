import Image from "next/image";

import { cn } from "@/lib/utils";

export const photos = {
  heroWardNight: {
    src: "/images/hero-ward-night.webp",
    width: 1280,
    height: 720,
    alt: "Two nurses in teal scrubs reviewing a paper chart and a tablet at a ward nurse station at night.",
  },
  clinical: {
    src: "/images/product-clinical.webp",
    width: 1152,
    height: 864,
    alt: "A doctor writes clinical notes by hand while talking with an older patient in a consultation room.",
  },
  pharmacy: {
    src: "/images/product-pharmacy.webp",
    width: 1152,
    height: 864,
    alt: "A pharmacist in a teal apron checks a medicine box against a paper dispensing slip in front of stocked shelves.",
  },
  lab: {
    src: "/images/product-lab.webp",
    width: 1152,
    height: 864,
    alt: "A laboratory technician in safety glasses and gloves loads sample tubes into a rack beside a centrifuge and microscope.",
  },
  billing: {
    src: "/images/product-billing.webp",
    width: 1152,
    height: 864,
    alt: "A billing clerk reviews stacked paper invoices next to a ledger book and calculator.",
  },
  scheduling: {
    src: "/images/product-scheduling.webp",
    width: 1152,
    height: 864,
    alt: "A charge nurse places a shift strip on a wall rostering board in a hospital corridor.",
  },
  hospital: {
    src: "/images/solutions-hospital.webp",
    width: 1152,
    height: 864,
    alt: "A multi-storey hospital building at dusk with lit windows and people walking to the entrance.",
  },
  clinic: {
    src: "/images/solutions-clinic-network.webp",
    width: 1152,
    height: 864,
    alt: "A receptionist greets a mother and child at the front desk of a small neighbourhood clinic.",
  },
  diagnostics: {
    src: "/images/solutions-diagnostics.webp",
    width: 1152,
    height: 864,
    alt: "A radiographer helps a patient sit on the table of an MRI scanner in a quiet scan room.",
  },
  security: {
    src: "/images/security-abstract.webp",
    width: 1280,
    height: 720,
    alt: "Layered cream and teal paper with a perforated copper sheet and a small folded seal, an abstract image of protection.",
  },
  about: {
    src: "/images/about-team.webp",
    width: 1280,
    height: 720,
    alt: "Clinicians and software engineers lean over a hand-drawn hospital floor plan on a shared table.",
  },
  customers: {
    src: "/images/customers-story.webp",
    width: 1152,
    height: 864,
    alt: "A hospital administrator in a dark jacket stands in a bright hospital atrium holding a folder.",
  },
  journal: {
    src: "/images/blog-cover.webp",
    width: 1152,
    height: 864,
    alt: "A flat-lay of a teal cloth ledger, fountain pen, copper paper clip, stethoscope and a cup of tea on a paper-coloured desk.",
  },
  careers: {
    src: "/images/careers-cover.webp",
    width: 1152,
    height: 864,
    alt: "A resident doctor and a senior surgeon chat over coffee in a sunlit hospital stairwell.",
  },
} as const;

export type PhotoId = keyof typeof photos;

export function PhotoFrame({
  id,
  priority = false,
  sizes = "(min-width: 1024px) 560px, 100vw",
  ratio = "aspect-[4/3]",
  className,
}: {
  id: PhotoId;
  priority?: boolean;
  sizes?: string;
  ratio?: string;
  className?: string;
}) {
  const photo = photos[id];
  return (
    <figure className={cn("relative overflow-hidden border border-rule bg-card", ratio, className)}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
    </figure>
  );
}

export function PaperTexture({ className }: { className?: string }) {
  return (
    <Image
      src="/images/pattern-texture.webp"
      alt=""
      fill
      sizes="100vw"
      aria-hidden
      className={cn("pointer-events-none object-cover opacity-40", className)}
    />
  );
}
