import { PhotoFrame } from "@/components/marketing/photos";
import { SlotImage } from "@/components/marketing/slot-image";
import { Band, CtaBand, Eyebrow } from "@/components/marketing/sections";

const weeks = [
  {
    title: "Name the desks",
    text: "Who registers, who writes the note, who results the CBC, who hands over the inhaler, who issues the bill. Those become roles, not a shared password.",
  },
  {
    title: "Bring last week’s board",
    text: "Doctor hours and the patients who were actually seen. The overlap check is worth nothing until it refuses a real double-book.",
  },
  {
    title: "Count the shelf and the catalog",
    text: "If the building has a pharmacy or a lab, the reorder levels and the test menu go in before anyone is asked to trust a queue.",
  },
  {
    title: "Close one day on the invoice",
    text: "Lines, a payment, a balance, a claim status. The workbook does not get retired by a kickoff meeting. It gets retired when Tuesday’s discharges are on the bill Tuesday.",
  },
];

const rooms = [
  ["Front desk", "Search, register, book. Not the ledger."],
  ["Nursing station", "Vitals and allergies on the chart that is about to be opened."],
  ["Physician’s list", "Today, this doctor, the note, the prescription."],
  ["Bench", "Orders in a status a colleague can inherit."],
  ["Pharmacy window", "The prescription and the count, in that order."],
  ["Cashier", "The invoice for the patient the ward already knows."],
];

export const metadata = {
  title: "About",
  description: "What MediCore builds, and how an implementation actually runs — desks first, then one closed day.",
};

export default function AboutPage() {
  return (
    <>
      <Band innerClassName="pt-14 md:pt-20">
        <Eyebrow>About</Eyebrow>
        <div className="mt-4 grid gap-8 lg:grid-cols-12">
          <h1 className="text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.92] text-balance lg:col-span-8">
            Built for the hour the building is trying to close.
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground lg:col-span-4 lg:pt-3">
            MediCore is healthcare operations software. Hospitals, multi-specialty clinics, diagnostic labs, and pharmacies use it to keep the chart, the roster, and the bill in one organization.
          </p>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <PhotoFrame id="about" priority ratio="aspect-[16/9]" sizes="(min-width: 1024px) 760px, 100vw" className="lg:col-span-8" />
          <SlotImage name="careers-team" ratio="aspect-[4/3]" sizes="(min-width: 1024px) 320px, 100vw" className="lg:col-span-4" />
        </div>
      </Band>

      <Band tone="card">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-4xl text-balance">The clinical record and the bill were never introduced.</h2>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7">
            <p>
              A hospital usually owns a record system and a billing system and a whiteboard. They are each fine at the thing they were bought for. They do not know about each other at 5 p.m., which is when someone copies a discharge list into a workbook so the invoice can exist.
            </p>
            <p>
              MediCore is that missing layer for organizations that want one tenant, explicit roles, and a chart the pharmacy and the cashier can both see. It is not an attempt to replace an analyzer, a clearinghouse, or a national record exchange. Those boundaries are written down on the security page, on purpose.
            </p>
            <p>
              Implementation is remote, with people on site when the roster and the first close of day need a witness. There is no separate “success team” vocabulary. The person who configured the roles comes back for the Tuesday invoices.
            </p>
          </div>
        </div>
      </Band>

      <Band id="implementation">
        <Eyebrow>Implementation</Eyebrow>
        <h2 className="mt-3 max-w-xl text-4xl text-balance">Four weeks, and then a real Tuesday.</h2>
        <ol className="mt-10 grid gap-px border border-rule bg-rule md:grid-cols-2">
          {weeks.map((week, index) => (
            <li key={week.title} className="bg-paper p-6">
              <p className="font-display text-3xl text-copper tabular-nums">0{index + 1}</p>
              <h3 className="mt-3 text-2xl">{week.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{week.text}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Band tone="card" id="rooms">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Rooms</Eyebrow>
            <h2 className="mt-3 text-4xl text-balance">Designed for six places in the building.</h2>
          </div>
          <dl className="divide-y divide-rule border-y border-rule lg:col-span-7 lg:col-start-6">
            {rooms.map(([room, text]) => (
              <div key={room} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                <dt className="font-display text-xl">{room}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Band>

      <CtaBand
        title="Start with the desk that is currently improvising."
        text="Tell us which room is copying into a spreadsheet. That is the first screen in the walkthrough."
        primary={{ href: "/contact", label: "Book a walkthrough" }}
        secondary={{ href: "/security", label: "Read the controls" }}
      />
    </>
  );
}
