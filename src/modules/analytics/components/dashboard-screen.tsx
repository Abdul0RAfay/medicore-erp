import Link from "next/link";

import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ROLE_LABELS } from "@/config/rbac";
import { can } from "@/config/rbac";
import type { Actor } from "@/lib/actor";
import { RevenueChart, StockChart, VolumeChart } from "@/modules/analytics/components/dashboard-charts";
import { getDashboard } from "@/modules/analytics/services/analytics.service";

export async function DashboardScreen() {
  const { requirePermission } = await import("@/lib/actor");
  const actor = await requirePermission("dashboard:view");
  const data = await getDashboard(actor);

  return <DashboardView actor={actor} data={data} />;
}

function DashboardView({
  actor,
  data,
}: {
  actor: Actor;
  data: Awaited<ReturnType<typeof getDashboard>>;
}) {
  const cards = [
    can(actor.role, "patients:read") ? { label: "Active patients", value: String(data.kpis.patients) } : null,
    can(actor.role, "appointments:read")
      ? { label: "Appointments today", value: String(data.kpis.appointmentsToday) }
      : null,
    can(actor.role, "billing:read") ? { label: "Collected this month", value: data.kpis.collected } : null,
    can(actor.role, "billing:read") ? { label: "Outstanding", value: data.kpis.outstanding } : null,
    can(actor.role, "pharmacy:read") ? { label: "Low-stock items", value: String(data.kpis.lowStock) } : null,
    can(actor.role, "lab:read") ? { label: "Open lab orders", value: String(data.kpis.pendingLabs) } : null,
    can(actor.role, "pharmacy:read") ? { label: "Prescriptions to dispense", value: String(data.kpis.pendingRx) } : null,
  ].filter((item): item is { label: string; value: string } => item !== null);

  return (
    <div>
      <PageHeader
        eyebrow={ROLE_LABELS[actor.role]}
        title={`Good to see you, ${actor.name.replace(/^Dr\.\s*/, "").split(" ")[0]}`}
        description={`${actor.organizationName} · your dashboard shows the work this role is responsible for.`}
      />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.label} size="sm">
            <CardHeader>
              <CardDescription>{card.label}</CardDescription>
              <CardTitle className="text-2xl">{card.value}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-2">
        {can(actor.role, "appointments:read") ? (
          <Card>
            <CardHeader>
              <CardTitle>Today&apos;s schedule</CardTitle>
              <CardDescription>Appointments still on the board.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {data.schedule.length ? (
                data.schedule.map((item) => (
                  <div key={item.id} className="flex items-start justify-between gap-3 border-b pb-3 last:border-0">
                    <div>
                      <p className="text-sm font-medium">
                        {item.time} · {item.patient}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.doctor} · {item.reason}
                      </p>
                    </div>
                    <StatusBadge status={item.status} />
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No appointments on today&apos;s board.</p>
              )}
              <Link href="/appointments" className="text-sm text-primary">
                Open the calendar
              </Link>
            </CardContent>
          </Card>
        ) : null}

        {can(actor.role, "appointments:read") ? (
          <Card>
            <CardHeader>
              <CardTitle>Visit volume</CardTitle>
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
              <CardTitle>Revenue</CardTitle>
              <CardDescription>Billed versus collected, last six months (USD).</CardDescription>
            </CardHeader>
            <CardContent>
              <RevenueChart data={data.revenue} />
            </CardContent>
          </Card>
        ) : null}

        {can(actor.role, "pharmacy:read") ? (
          <Card>
            <CardHeader>
              <CardTitle>Stock pressure</CardTitle>
              <CardDescription>Items at or below their reorder level.</CardDescription>
            </CardHeader>
            <CardContent>
              {data.stock.length ? <StockChart data={data.stock} /> : <p className="text-sm text-muted-foreground">Stock is above reorder levels.</p>}
            </CardContent>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
