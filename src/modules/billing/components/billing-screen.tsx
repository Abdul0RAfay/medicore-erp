import Link from "next/link";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { can } from "@/config/rbac";
import { requirePermission } from "@/lib/actor";
import { InvoiceForm } from "@/modules/billing/components/billing-forms";
import { BillingTable } from "@/modules/billing/components/billing-table";
import { listInvoices } from "@/modules/billing/services/billing.service";
import { listPatientOptions } from "@/modules/patients/services/patient.service";

export async function BillingScreen() {
  const actor = await requirePermission("billing:read");
  const invoices = await listInvoices(actor);
  const patients = can(actor.role, "billing:write") ? await listPatientOptions(actor) : [];

  return (
    <div>
      <PageHeader eyebrow="Finance" title="Billing" description="Invoices, balances, and the path into each claim." />
      <Tabs defaultValue="invoices">
        <TabsList>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
          {can(actor.role, "billing:write") ? <TabsTrigger value="new">New invoice</TabsTrigger> : null}
        </TabsList>
        <TabsContent value="invoices">
          <BillingTable data={invoices} />
        </TabsContent>
        {can(actor.role, "billing:write") ? (
          <TabsContent value="new">
            <Card>
              <CardContent className="pt-4">
                <InvoiceForm patients={patients} />
              </CardContent>
            </Card>
          </TabsContent>
        ) : null}
      </Tabs>
      <Button asChild variant="link" className="mt-2 px-0">
        <Link href="/dashboard">Back to dashboard</Link>
      </Button>
    </div>
  );
}
