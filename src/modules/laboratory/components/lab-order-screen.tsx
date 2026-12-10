import { notFound } from "next/navigation";

import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { can } from "@/config/rbac";
import { requirePermission } from "@/lib/actor";
import { AppError } from "@/lib/errors";
import { LabResultForm } from "@/modules/laboratory/components/lab-board";
import { getLabOrder } from "@/modules/laboratory/services/laboratory.service";

export async function LabOrderScreen({ params }: { params: Promise<{ id: string }> }) {
  const actor = await requirePermission("lab:read");
  const { id } = await params;
  let order: Awaited<ReturnType<typeof getLabOrder>>;
  try {
    order = await getLabOrder(actor, id);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return (
    <div>
      <PageHeader
        eyebrow={order.number}
        title={order.patient}
        description={`${order.mrn} · ordered by ${order.doctor} · ${order.when}`}
        actions={<StatusBadge status={order.status} />}
      />
      {order.clinicalNotes ? <p className="mb-4 text-sm text-muted-foreground">{order.clinicalNotes}</p> : null}
      <Card>
        <CardContent className="pt-4">
          {can(actor.role, "lab:result") ? (
            <LabResultForm orderId={order.id} status={order.status} tests={order.tests} />
          ) : (
            <div className="space-y-2 text-sm">
              {order.tests.map((test) => (
                <p key={test.code}>{test.name}: {test.result || "Pending"} {test.unit}</p>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
