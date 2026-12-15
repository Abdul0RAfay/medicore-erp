import { modules } from "@/components/marketing/content";
import { ModuleMock } from "@/components/marketing/mocks";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";

export const metadata = {
  title: "Product",
  description:
    "Patient records, scheduling, billing and claims, pharmacy, laboratory, staff, and analytics — one organization, one MRN.",
};

export default function ProductPage() {
  return (
    <>
      <Band className="pb-0" innerClassName="pt-14 pb-10 md:pt-20">
        <Eyebrow>Product</Eyebrow>
        <div className="mt-4 grid gap-8 lg:grid-cols-12">
          <h1 className="text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.92] text-balance lg:col-span-8">
            The record the building already shares, written down once.
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-4 lg:pt-4">
            Seven modules. Each one is a desk. They meet at the patient, and they never meet another
            organization’s patient. Start with the chart or jump to the shelf.
          </p>
        </div>
        <nav aria-label="Modules" className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t border-rule pt-4">
          {modules.map((module) => (
            <a key={module.id} href={`#${module.id}`} className="text-sm text-muted-foreground hover:text-ink">
              <span className="mr-2 text-copper tabular-nums">{module.index}</span>
              {module.title}
            </a>
          ))}
        </nav>
      </Band>

      {modules.map((module, index) => (
        <Band key={module.id} id={module.id} tone={index % 2 === 1 ? "card" : "paper"}>
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className={index % 2 === 1 ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"}>
              <p className="font-display text-5xl text-copper tabular-nums">{module.index}</p>
              <Eyebrow className="mt-4">{module.kicker}</Eyebrow>
              <h2 className="mt-3 text-4xl text-balance md:text-5xl">{module.title}</h2>
              <p className="mt-4 text-lg leading-snug text-ink/80">{module.lede}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{module.body}</p>
              <ul className="mt-6 divide-y divide-rule border-y border-rule">
                {module.points.map((point) => (
                  <li key={point} className="py-2 text-sm">
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed">
                <span className="text-copper">On the floor. </span>
                {module.floor}
              </p>
            </div>
            <div className={index % 2 === 1 ? "lg:order-1 lg:col-span-5" : "lg:col-span-5 lg:col-start-8"}>
              <ModuleMock id={module.id} />
            </div>
          </div>
        </Band>
      ))}

      <CtaBand
        title="See it as the role you actually hold."
        text="An administrator, a physician, a pharmacist, and an accountant do not get the same morning. The walkthrough follows one of those desks."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/solutions", label: "Hospitals, clinics, labs, pharmacies" }}
      />
    </>
  );
}
