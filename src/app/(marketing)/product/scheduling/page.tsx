import { PhotoFrame } from "@/components/marketing/photos";
import { SlotImage } from "@/components/marketing/slot-image";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { pageMeta } from "@/lib/page-meta";

const STATUSES = ["Scheduled", "Checked in", "In progress", "Completed", "Cancelled", "No-show"];

export const metadata = pageMeta({
  title: "Scheduling",
  description: "A week board, doctor hours, and an overlap check that refuses a second patient in the same slot.",
  path: "/product/scheduling",
  image: "scheduling",
});

export default function SchedulingPage() {
  return (
    <>
      <section className="border-b border-rule">
        <div className="mx-auto w-full max-w-[1180px] px-5 pt-14 pb-8 md:px-8 md:pt-20">
          <Eyebrow>Scheduling</Eyebrow>
          <h1 className="mt-3 max-w-3xl text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95] text-balance">
            Two clinicians can share 09:10. One clinician cannot.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
            The board is the week. Each appointment has a reason and a status. Booking checks the doctor’s existing slot before it writes another one.
          </p>
        </div>
        <div className="mx-auto w-full max-w-[1180px] px-5 pb-12 md:px-8">
          <PhotoFrame id="scheduling" priority ratio="aspect-[16/9] lg:aspect-[2/1]" sizes="(min-width: 1180px) 1100px, 100vw" />
        </div>
      </section>

      <Band tone="card" innerClassName="py-12">
        <h2 className="text-3xl">Status, in the order the desk uses.</h2>
        <ol className="mt-6 grid gap-px bg-rule sm:grid-cols-3 lg:grid-cols-6">
          {STATUSES.map((status, index) => (
            <li key={status} className="bg-paper px-4 py-4">
              <span className="text-[10px] tracking-[0.16em] text-copper uppercase">0{index + 1}</span>
              <p className="mt-2 text-sm font-medium">{status}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Band>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SlotImage name="home-workflow-intake" ratio="aspect-[16/9]" sizes="(min-width: 1024px) 520px, 100vw" className="mb-6" />
            <h2 className="text-4xl">Hours are per doctor.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Availability is edited by the people who staff the clinic: an organization admin or the doctor. A slot outside those hours is not a suggestion the board will quietly accept. The day list on the dashboard is the same appointments, filtered to the physician when a physician is signed in.
            </p>
          </div>
          <div className="border border-rule bg-card p-6">
            <p className="text-[0.72rem] tracking-[0.18em] text-copper uppercase">The overlap rule</p>
            <p className="mt-3 font-display text-2xl leading-snug">
              Shah at 09:10 and Blake at 09:10 can both exist. A second patient on Shah at 09:10 cannot.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The check is per doctor, not per building. A shared waiting room is not a shared hour.
            </p>
          </div>
        </div>
      </Band>

      <CtaBand
        title="Bring last week’s board."
        text="The overlap check is worth nothing until it refuses a double-book you already lived through."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/product/staff", label: "The roster is a different page" }}
      />
    </>
  );
}
