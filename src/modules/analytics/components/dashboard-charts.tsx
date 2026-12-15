"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const axis = { fontSize: 12, fill: "var(--muted-foreground)" };
const grid = { stroke: "var(--border)", strokeDasharray: "2 4" };

function Legend({ items }: { items: { label: string; swatch: string }[] }) {
  return (
    <ul className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-2">
          <span className="inline-block size-2" style={{ background: item.swatch }} aria-hidden />
          {item.label}
        </li>
      ))}
    </ul>
  );
}

function Tip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { name?: string; value?: number; color?: string }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="border border-rule bg-card px-3 py-2 text-xs shadow-none">
      <p className="font-medium">{label}</p>
      {payload.map((item) => (
        <p key={item.name} className="mt-1 text-muted-foreground tabular-nums">
          {item.name} · {item.value}
        </p>
      ))}
    </div>
  );
}

export function RevenueChart({ data }: { data: { month: string; billed: number; collected: number }[] }) {
  return (
    <div className="w-full min-w-0">
      <Legend
        items={[
          { label: "Billed", swatch: "var(--chart-1)" },
          { label: "Collected", swatch: "var(--chart-2)" },
        ]}
      />
      <div className="h-56">
      <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 640, height: 220 }}>
        <LineChart data={data}>
          <CartesianGrid {...grid} />
          <XAxis dataKey="month" tick={axis} axisLine={false} tickLine={false} />
          <YAxis tick={axis} axisLine={false} tickLine={false} width={40} />
          <Tooltip content={<Tip />} />
          <Line type="monotone" dataKey="billed" name="Billed" stroke="var(--chart-1)" strokeWidth={1.75} dot={false} isAnimationActive={false} />
          <Line type="monotone" dataKey="collected" name="Collected" stroke="var(--chart-2)" strokeWidth={1.75} dot={false} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
      </div>
    </div>
  );
}

export function VolumeChart({ data }: { data: { day: string; appointments: number }[] }) {
  return (
    <div className="w-full min-w-0">
      <Legend items={[{ label: "Visits", swatch: "var(--chart-1)" }]} />
      <div className="h-56">
      <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 640, height: 220 }}>
        <BarChart data={data}>
          <CartesianGrid {...grid} vertical={false} />
          <XAxis dataKey="day" tick={axis} axisLine={false} tickLine={false} />
          <YAxis allowDecimals={false} tick={axis} axisLine={false} tickLine={false} width={28} />
          <Tooltip content={<Tip />} />
          <Bar dataKey="appointments" name="Visits" fill="var(--chart-1)" radius={0} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
      </div>
    </div>
  );
}

export function StockChart({ data }: { data: { name: string; onHand: number; reorder: number }[] }) {
  return (
    <div className="w-full min-w-0">
      <Legend
        items={[
          { label: "On hand", swatch: "var(--chart-1)" },
          { label: "Reorder level", swatch: "var(--chart-2)" },
        ]}
      />
      <div className="h-56">
      <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 720, height: 220 }}>
        <BarChart data={data} layout="vertical" margin={{ left: 8 }}>
          <CartesianGrid {...grid} horizontal={false} />
          <XAxis type="number" tick={axis} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="name" width={120} tick={axis} axisLine={false} tickLine={false} />
          <Tooltip content={<Tip />} />
          <Bar dataKey="onHand" name="On hand" fill="var(--chart-1)" radius={0} isAnimationActive={false} />
          <Bar dataKey="reorder" name="Reorder" fill="var(--chart-2)" radius={0} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
      </div>
    </div>
  );
}
