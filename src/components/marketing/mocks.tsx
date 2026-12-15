import { cn } from "@/lib/utils";

export function ProductFrame({
  kicker,
  children,
  caption,
  className,
}: {
  kicker: string;
  children: React.ReactNode;
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={cn("border border-rule bg-card", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-rule px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="size-1.5 shrink-0 bg-copper" aria-hidden />
          <span className="truncate text-[11px] tracking-[0.14em] text-muted-foreground uppercase">{kicker}</span>
        </div>
        <span className="font-display text-sm text-ink">MediCore</span>
      </div>
      <div className="p-3 sm:p-4">{children}</div>
      {caption ? (
        <figcaption className="border-t border-rule px-3 py-2 text-xs leading-relaxed text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

function Row({ cells, head = false }: { cells: string[]; head?: boolean }) {
  return (
    <div
      className={cn(
        "grid grid-cols-[0.7fr_1.2fr_0.8fr] gap-2 border-b border-rule px-1 py-2 text-xs last:border-0",
        head ? "text-[10px] tracking-[0.14em] text-muted-foreground uppercase" : "text-ink",
      )}
    >
      {cells.map((cell) => (
        <span key={cell} className={cn(head && "font-medium", !head && "truncate")}>
          {cell}
        </span>
      ))}
    </div>
  );
}

export function ChartMock() {
  return (
    <ProductFrame kicker="St. Brigid · Chart" caption="MRN SB-10482. Allergy is on the chart before the prescription is written.">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-2xl tracking-tight">Adewale Okonkwo</p>
          <p className="mt-1 text-xs text-muted-foreground">Male · 54 · Columbus · O+</p>
        </div>
        <span className="border border-teal/30 bg-teal/10 px-1.5 py-0.5 text-[10px] tracking-wide text-teal uppercase">
          Active
        </span>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-px border border-rule bg-rule text-xs">
        {[
          ["MRN", "SB-10482"],
          ["Phone", "(614) 555-0148"],
          ["Insurer", "Lakeshore PPO"],
          ["Policy", "LK-449120"],
        ].map(([label, value]) => (
          <div key={label} className="bg-card px-2 py-2">
            <dt className="text-[10px] tracking-[0.14em] text-muted-foreground uppercase">{label}</dt>
            <dd className="mt-0.5 font-medium tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 border border-copper/40 bg-copper/5 px-2 py-2 text-xs">
        <p className="text-[10px] tracking-[0.14em] text-copper uppercase">Allergy</p>
        <p className="mt-1">Penicillin · severe · rash, wheeze</p>
      </div>
    </ProductFrame>
  );
}

export function ScheduleMock() {
  const days = ["Mon", "Tue", "Wed", "Thu"];
  const rows = [
    ["09:10", "Okonkwo", "Shah", "In progress"],
    ["09:40", "Patel", "Shah", "Checked in"],
    ["10:20", "Nguyen", "Blake", "Scheduled"],
    ["11:00", "Ibarra", "Blake", "Scheduled"],
  ];
  return (
    <ProductFrame kicker="Tuesday board" caption="Shah and Blake can share 09:10. A second patient cannot share Shah.">
      <div className="grid grid-cols-4 gap-1 text-center text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
        {days.map((day) => (
          <div key={day} className={cn("py-1", day === "Tue" && "bg-ink text-paper")}>
            {day}
          </div>
        ))}
      </div>
      <div className="mt-3">
        <Row head cells={["Time", "Patient", "Status"]} />
        {rows.map((row) => (
          <Row key={row[0] + row[1]} cells={[row[0], row[1], row[3]]} />
        ))}
      </div>
    </ProductFrame>
  );
}

export function InvoiceMock() {
  return (
    <ProductFrame kicker="Invoice SB-2281" caption="Lines, a payment, the balance, and the claim status on one bill.">
      <div className="flex items-baseline justify-between">
        <p className="font-display text-xl">Adewale Okonkwo</p>
        <p className="text-xs text-muted-foreground">Issued today</p>
      </div>
      <div className="mt-3 space-y-2 text-xs">
        {[
          ["Follow-up visit, internal medicine", "$186.00"],
          ["CBC with differential", "$42.00"],
          ["Albuterol inhaler", "$38.00"],
        ].map(([label, amount]) => (
          <div key={label} className="flex justify-between gap-4 border-b border-rule pb-2">
            <span>{label}</span>
            <span className="tabular-nums">{amount}</span>
          </div>
        ))}
        <div className="flex justify-between pt-1 font-medium">
          <span>Balance after $150.00</span>
          <span className="tabular-nums">$116.00</span>
        </div>
      </div>
      <p className="mt-3 text-[10px] tracking-[0.16em] text-copper uppercase">Claim · submitted</p>
    </ProductFrame>
  );
}

export function PharmacyMock() {
  return (
    <ProductFrame kicker="Shelf · reorder" caption="Low stock names the item and the count. A badge that only says 2 is not a list.">
      <div className="space-y-2">
        {[
          ["Albuterol inhaler", "6", "12", true],
          ["Lisinopril 10 mg", "40", "80", true],
          ["Amoxicillin 500 mg", "240", "60", false],
        ].map(([name, onHand, reorder, low]) => (
          <div key={String(name)} className="grid grid-cols-[1fr_auto] items-baseline gap-3 border-b border-rule pb-2 text-xs last:border-0">
            <div>
              <p className="font-medium">{name}</p>
              <p className="text-muted-foreground">Reorder at {reorder}</p>
            </div>
            <p className={cn("tabular-nums", low ? "text-copper" : "text-ink")}>{onHand} on hand</p>
          </div>
        ))}
      </div>
    </ProductFrame>
  );
}

export function LabMock() {
  return (
    <ProductFrame kicker="Bench queue" caption="The evening tech hands the morning tech a status, not a verbal report.">
      <Row head cells={["Order", "Test", "Status"]} />
      <Row cells={["LC-188", "CBC", "Resulted"]} />
      <Row cells={["LC-191", "BMP", "In progress"]} />
      <Row cells={["LC-194", "HbA1c", "Collected"]} />
      <div className="mt-3 bg-muted/70 px-2 py-2 text-xs">
        <p className="text-[10px] tracking-[0.14em] text-muted-foreground uppercase">LC-188 · CBC</p>
        <p className="mt-1">WBC 7.4 · within the lab’s printed range · no note</p>
      </div>
    </ProductFrame>
  );
}

export function RosterMock() {
  return (
    <ProductFrame kicker="This week · night" caption="Pharmacy is covered until 23:00. The house supervisor does not have to text.">
      <Row head cells={["Desk", "Person", "Hours"]} />
      <Row cells={["Pharmacy", "H. Cho", "08–16"]} />
      <Row cells={["Laboratory", "S. Okonkwo", "15–23"]} />
      <Row cells={["Ward 4", "P. Nair", "19–07"]} />
    </ProductFrame>
  );
}

export function DashboardMock() {
  return (
    <ProductFrame
      kicker="Tuesday · organization admin"
      caption="Figures for the role that signed in. Collections, the board, and the shelf that is about to run out."
    >
      <div className="grid grid-cols-2 gap-px bg-rule sm:grid-cols-4">
        {[
          ["Patients", "1,284"],
          ["On the board", "46"],
          ["Collected", "$86.4k"],
          ["At reorder", "2"],
        ].map(([label, value]) => (
          <div key={label} className="bg-card px-2 py-2">
            <p className="text-[10px] tracking-[0.12em] text-muted-foreground uppercase">{label}</p>
            <p className="mt-1 font-display text-xl tabular-nums">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_0.7fr]">
        <div>
          <p className="text-[10px] tracking-[0.14em] text-muted-foreground uppercase">Still on today’s board</p>
          <div className="mt-2 space-y-2 text-xs">
            <p>09:10 · Okonkwo · Dr. Shah · follow-up</p>
            <p>09:40 · Patel · Dr. Shah · new cough</p>
            <p>10:20 · Nguyen · Dr. Blake · annual</p>
          </div>
        </div>
        <div className="border border-rule px-2 py-2">
          <p className="text-[10px] tracking-[0.14em] text-copper uppercase">Needs a person</p>
          <p className="mt-2 text-xs">Albuterol at 6, reorder 12.</p>
          <p className="mt-1 text-xs">3 lab orders still open.</p>
        </div>
      </div>
    </ProductFrame>
  );
}

const MOCKS = {
  records: ChartMock,
  scheduling: ScheduleMock,
  billing: InvoiceMock,
  pharmacy: PharmacyMock,
  laboratory: LabMock,
  staff: RosterMock,
  analytics: DashboardMock,
} as const;

export function ModuleMock({ id }: { id: keyof typeof MOCKS }) {
  const Mock = MOCKS[id];
  return <Mock />;
}

export function FloorPlate({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 300" className={cn("h-auto w-full text-ink", className)} role="img" aria-label="A simple plan of a hospital floor: ward, pharmacy, laboratory, and cashier.">
      <rect x="12" y="12" width="396" height="276" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M12 78 H408 M210 78 V288 M210 180 H408" fill="none" stroke="currentColor" strokeWidth="1" />
      <rect x="348" y="12" width="60" height="18" fill="var(--copper)" />
      <text x="28" y="48" fill="currentColor" fontSize="18" fontFamily="Georgia, serif">
        Ward 4
      </text>
      <text x="226" y="128" fill="currentColor" fontSize="16" fontFamily="Georgia, serif">
        Pharmacy
      </text>
      <text x="226" y="230" fill="currentColor" fontSize="16" fontFamily="Georgia, serif">
        Laboratory
      </text>
      <text x="28" y="250" fill="currentColor" fontSize="14" fontFamily="Georgia, serif">
        Cashier window
      </text>
    </svg>
  );
}
