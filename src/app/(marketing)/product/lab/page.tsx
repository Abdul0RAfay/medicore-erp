import { PhotoFrame } from "@/components/marketing/photos";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta({
  title: "Laboratory",
  description: "A test catalog, orders, and results entered on the test that was requested.",
  path: "/product/lab",
  image: "lab",
});

export default function LabPage() {
  return (
    <>
      <Band tone="ink" innerClassName="pt-14 md:pt-20" className="relative overflow-hidden">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Laboratory</Eyebrow>
            <h1 className="mt-3 text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] text-balance text-paper">
              The evening tech hands the morning tech a status.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-paper/75">
              Not a verbal report. An order with a state: ordered, collected, in progress, or resulted.
            </p>
          </div>
          <div className="lg:col-span-6">
            <PhotoFrame id="lab" priority ratio="aspect-[4/3]" sizes="(min-width: 1024px) 520px, 100vw" />
          </div>
        </div>
      </Band>

      <Band>
        <h2 className="text-4xl">The queue is the work.</h2>
        <div className="mt-8 grid gap-px border border-rule bg-rule md:grid-cols-4">
          {[
            ["Ordered", "The clinician asked. The catalog named the test."],
            ["Collected", "The specimen exists. The floor can see that it does."],
            ["In progress", "The bench has it. It is not back yet."],
            ["Resulted", "A value and a note, on that test."],
          ].map(([title, text]) => (
            <div key={title} className="bg-paper p-5">
              <h3 className="text-2xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </Band>

      <Band tone="card">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 className="text-4xl lg:col-span-5">The analyzer stays the analyzer.</h2>
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7">
            <PhotoFrame id="diagnostics" ratio="aspect-[16/9]" sizes="(min-width: 1024px) 480px, 100vw" />
            <p>MediCore does not drive the centrifuge or the scanner. It keeps the record the technologist signs and the clinician reads.</p>
            <p>Open orders are a count on the dashboard and a queue on the bench. “The CBC is back” is a status, not a conversation in the corridor.</p>
            <p>A lab attached to a hospital uses the patient the ward registered. A standalone lab is still one organization, with its own directory and its own orders.</p>
          </div>
        </div>
      </Band>

      <CtaBand
        title="Walk the bench queue, not the brochure."
        text="Bring a requisition you filled today. We will put it on an order and move the status."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/solutions/diagnostic-centers", label: "Diagnostic centres" }}
      />
    </>
  );
}
