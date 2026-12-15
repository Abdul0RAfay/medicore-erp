import { RosterMock } from "@/components/marketing/mocks";
import { PhotoFrame } from "@/components/marketing/photos";
import { SlotImage } from "@/components/marketing/slot-image";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta({
  title: "Staff and roster",
  description: "Departments, a staff directory, and a weekly roster with start, end, and shift type.",
  path: "/product/staff",
  image: "scheduling",
});

export default function StaffPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <Eyebrow>Staff</Eyebrow>
        <h1 className="mt-3 max-w-3xl text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95] text-balance">
          The night charge opens the roster, not a group text.
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Departments, the people who can sign in, and this week’s shifts. A shift has a start, an end, and a type: day, evening, or night.
        </p>
      </Band>

      <Band tone="card" innerClassName="py-12">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="grid gap-4">
            <PhotoFrame id="scheduling" sizes="(min-width: 1024px) 540px, 100vw" />
            <SlotImage name="staff-roster" ratio="aspect-[16/9]" sizes="(min-width: 1024px) 540px, 100vw" />
          </div>
          <RosterMock />
        </div>
      </Band>

      <Band>
        <h2 className="text-4xl">Three properties, or it will not be opened.</h2>
        <ol className="mt-8 border-t border-rule">
          {[
            ["This week", "A printout from Monday is obsolete by Tuesday. The roster is the current week."],
            ["The same names", "The directory is the user accounts, not a parallel list kept by someone else."],
            ["A time, not a feeling", "Pharmacy covered until 23:00 is a shift. “Someone is down there” is not."],
          ].map(([title, text], index) => (
            <li key={title} className="grid gap-3 border-b border-rule py-5 sm:grid-cols-[4rem_1fr]">
              <span className="font-display text-2xl text-copper">0{index + 1}</span>
              <div>
                <h3 className="text-2xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Band>

      <Band tone="card">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["Floor", "Nursing and the ward, not the bench."],
            ["Pharmacy", "The window, with its own hours."],
            ["Laboratory", "The people who result the order."],
          ].map(([title, text]) => (
            <div key={title}>
              <h2 className="text-2xl">{title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          An organization admin maintains departments and the roster. Scheduling — who is booked to see a patient — is a different page. The roster is who is in the building.
        </p>
      </Band>

      <CtaBand
        title="Put this week’s swaps on the roster."
        text="If the change still happens in a message, the roster is a document. Bring the message."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/careers", label: "Who implements this" }}
      />
    </>
  );
}