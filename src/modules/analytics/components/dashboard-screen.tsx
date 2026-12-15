import Link from "next/link";

import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ROLE_LABELS, can } from "@/config/rbac";
import type { Actor } from "@/lib/actor";
import { RevenueChart, StockChart, VolumeChart } from "@/modules/analytics/components/dashboard-charts";
import { getDashboard } from "@/modules/analytics/services/analytics.service";

export async function DashboardScreen() {
  const { requirePermission } = await import("@/lib/actor");
  const actor = await requirePermission("dashboard:view");
  const data = await getDashboard(actor);

  return <DashboardView actor={actor} data={data} />;
}

function changeLabel(current: number, previous: number, against: string) {
  if (previous <= 0 && current <= 0) return `Flat ${against}`;
  if (previous <= 0) return `Up from zero ${against}`;
  const delta = Math.round(((current - previous) / previous) * 100);
  if (delta === 0) return `Flat ${against}`;
  const direction = delta > 0 ? "Up" : "Down";
  return `${direction} ${Math.abs(delta)}% ${against}`;
}

function DashboardView({
  actor,
  data,
}: {
  actor: Actor;
  data: Awaited<ReturnType<typeof getDashboard>>;
}) {
  const latest = data.revenue.at(-1);
  const prior = data.revenue.at(-2);
  const todayVisits = data.volume[0]?.appointments ?? 0;
  const otherDays = data.volume.slice(1);
  const otherAverage = otherDays.length
    ? otherDays.reduce((sum, day) => sum + day.appointments, 0) / otherDays.length
    : 0;

  const cards = [
    can(actor.role, "patients:read")
      ? { label: "Active patients", value: String(data.kpis.patients), note: "On the chart now" }
      : null,
    can(actor.role, "appointments:read")
      ? {
          label: "Appointments today",
          value: String(data.kpis.appointmentsToday),
          note: changeLabel(todayVisits, otherAverage, "vs the rest of the week"),
        }
      : null,
    can(actor.role, "billing:read")
      ? {
          label: "Collected this month",
          value: data.kpis.collected,
          note: latest && prior ? changeLabel(latest.collected, prior.collected, "vs last month") : "This month",
        }
      : null,
    can(actor.role, "billing:read")
      ? { label: "Outstanding", value: data.kpis.outstanding, note: "Issued and partial invoices" }
      : null,
    can(actor.role, "pharmacy:read")
      ? { label: "Low-stock items", value: String(data.kpis.lowStock), note: "At or under reorder" }
      : null,
    can(actor.role, "lab:read")
      ? { label: "Open lab orders", value: String(data.kpis.pendingLabs), note: "Ordered, collected, or in progress" }
      : null,
    can(actor.role, "pharmacy:read")
      ? { label: "Prescriptions to dispense", value: String(data.kpis.pendingRx), note: "Still active" }
      : null,
  ].filter((item): item is { label: string; value: string; note: string } => item !== null);

  const alerts = [
    can(actor.role, "pharmacy:read") && data.kpis.lowStock > 0
      ? { href: "/pharmacy", title: `${data.kpis.lowStock} medicines at reorder`, detail: "The shelf count is at or under the level someone already set." }
      : null,
    can(actor.role, "lab:read") && data.kpis.pendingLabs > 0
      ? { href: "/laboratory", title: `${data.kpis.pendingLabs} lab orders still open`, detail: "Ordered, collected, or in progress — not yet resulted." }
      : null,
    can(actor.role, "pharmacy:read") && data.kpis.pendingRx > 0
      ? { href: "/pharmacy", title: `${data.kpis.pendingRx} prescriptions waiting`, detail: "Active prescriptions that have not been dispensed." }
      : null,
    can(actor.role, "billing:read") && data.kpis.outstanding !== "$0.00"
      ? { href: "/billing", title: `${data.kpis.outstanding} still outstanding`, detail: "Issued and partial invoices, after payments." }
      : null,
  ].filter((item): item is { href: string; title: string; detail: string } => item !== null);

  const first = actor.name.replace(/^Dr\.\s*/, "").split(" ")[0];

  return (
    <div>
      <PageHeader
        eyebrow={ROLE_LABELS[actor.role]}
        title={`Good morning, ${first}`}
        description={`${actor.organizationName}. These figures are the work this role is responsible for.`}
      />

      <div className="grid border border-rule bg-card sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="border-b border-rule px-4 py-4 sm:border-r">
            <p className="text-[10px] tracking-[0.16em] text-muted-foreground uppercase">{card.label}</p>
            <p className="mt-2 font-display text-3xl tracking-tight tabular-nums">{card.value}</p>
            <p className="mt-2 text-xs text-copper">{card.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        {can(actor.role, "appointments:read") ? (
          <section className="border border-rule bg-card">
            <div className="flex items-end justify-between gap-3 border-b border-rule px-4 py-4">
              <div>
                <h2 className="text-2xl">Today’s schedule</h2>
                <p className="mt-1 text-xs text-muted-foreground">Appointments still on the board.</p>
              </div>
              <Link href="/appointments" className="text-sm underline decoration-copper underline-offset-4">
                Open the calendar
              </Link>
            </div>
            {data.schedule.length ? (
              <ul>
                {data.schedule.map((item) => (
                  <li key={item.id} className="grid gap-2 border-b border-rule px-4 py-3 last:border-0 sm:grid-cols-[5rem_1fr_auto] sm:items-center">
                    <p className="font-display text-lg tabular-nums">{item.time}</p>
                    <div>
                      <p className="text-sm font-medium">{item.patient}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.doctor} · {item.reason}
                      </p>
                    </div>
                    <StatusBadge status={item.status} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-4 py-8 text-sm text-muted-foreground">No appointments on today’s board.</p>
            )}
          </section>
        ) : null}

        <section className="border border-rule bg-card">
          <div className="border-b border-rule px-4 py-4">
            <h2 className="text-2xl">Needs a person</h2>
            <p className="mt-1 text-xs text-muted-foreground">Queues that are not empty.</p>
          </div>
          {alerts.length ? (
            <ul>
              {alerts.map((alert) => (
                <li key={alert.title} className="border-b border-rule last:border-0">
                  <Link href={alert.href} className="block px-4 py-3 hover:bg-muted/60">
                    <p className="text-sm font-medium">{alert.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{alert.detail}</p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-8 text-sm text-muted-foreground">Nothing in the queues this role can see.</p>
          )}
        </section>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        {can(actor.role, "appointments:read") ? (
          <Card>
            <CardHeader>
              <CardTitle className="font-display text-2xl">Visit volume</CardTitle>
              <CardDescription>Appointments across the next seven days.</CardDescription>
            </CardHeader>
            <CardContent>
              <VolumeChart data={data.volume} />
            </CardContent>
          </Card>
        ) : null}

        {can(actor.role, "billing:read") ? (
          <Card>
            <CardHeader>
              <CardTitle className="font-display text-2xl">Revenue</CardTitle>
              <CardDescription>Billed versus collected, last six months (USD).</CardDescription>
            </CardHeader>
            <CardContent>
              <RevenueChart data={data.revenue} />
            </CardContent>
          </Card>
        ) : null}

        {can(actor.role, "pharmacy:read") ? (
          <Card className="xl:col-span-2">
            <CardHeader>
              <CardTitle className="font-display text-2xl">Stock pressure</CardTitle>
              <CardDescription>Items at or below their reorder level. On hand against the level.</CardDescription>
            </CardHeader>
            <CardContent>
              {data.stock.length ? (
                <StockChart data={data.stock} />
              ) : (
                <p className="text-sm text-muted-foreground">Stock is above reorder levels.</p>
              )}
            </CardContent>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
