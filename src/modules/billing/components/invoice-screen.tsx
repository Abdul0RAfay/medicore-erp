import { notFound } from "next/navigation";

import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { can } from "@/config/rbac";
import { requirePermission } from "@/lib/actor";
import { AppError } from "@/lib/errors";
import { ClaimForm, PaymentForm, VoidButton } from "@/modules/billing/components/billing-forms";
import { getInvoice } from "@/modules/billing/services/billing.service";

export async function InvoiceScreen({ params }: { params: Promise<{ id: string }> }) {
  const actor = await requirePermission("billing:read");
  const { id } = await params;
  let invoice: Awaited<ReturnType<typeof getInvoice>>;
  try {
    invoice = await getInvoice(actor, id);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return (
    <div>
      <PageHeader
        eyebrow={invoice.number}
        title={invoice.patient}
        description={`${invoice.mrn} · due ${invoice.dueLabel}`}
        actions={<StatusBadge status={invoice.status} />}
      />
      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader><CardTitle>Lines</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            {invoice.items.map((item) => (
              <div key={item.description + item.amount} className="flex justify-between gap-3">
                <span>{item.description} × {item.quantity}</span>
                <span>{item.amount}</span>
              </div>
            ))}
            <div className="border-t pt-2">
              <p>Subtotal {invoice.subtotal}</p>
              <p>Tax {invoice.tax}</p>
              <p className="font-medium">Total {invoice.total}</p>
              <p>Paid {invoice.paid}</p>
              <p>Balance {invoice.balance}</p>
            </div>
            <div className="pt-2">
              <p className="font-medium">Payments</p>
              {invoice.payments.map((payment) => (
                <p key={payment.id}>{payment.when} · {payment.method} · {payment.amount}</p>
              ))}
            </div>
            {can(actor.role, "billing:write") && invoice.status !== "void" && invoice.balanceCents > 0 ? (
              <VoidButton invoiceId={invoice.id} />
            ) : null}
          </CardContent>
        </Card>
        <div className="space-y-4">
          {can(actor.role, "billing:pay") && invoice.status !== "void" && invoice.balanceCents > 0 ? (
            <Card>
              <CardHeader><CardTitle>Take a payment</CardTitle></CardHeader>
              <CardContent><PaymentForm invoiceId={invoice.id} /></CardContent>
            </Card>
          ) : null}
          {can(actor.role, "billing:write") ? (
            <Card>
              <CardHeader><CardTitle>Insurance claim</CardTitle></CardHeader>
              <CardContent>
                <ClaimForm
                  invoiceId={invoice.id}
                  defaults={{
                    payer: invoice.claim?.payer || invoice.suggestedPayer,
                    policyNumber: invoice.claim?.policyNumber || invoice.suggestedPolicy,
                    amount: Number(invoice.claim?.amount ?? (invoice.balanceCents / 100).toFixed(2)),
                    status: (invoice.claim?.status as "draft") ?? "draft",
                    notes: invoice.claim?.notes ?? "",
                  }}
                />
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  );
}
