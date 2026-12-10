import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { can } from "@/config/rbac";
import { requirePermission } from "@/lib/actor";
import { LabOrderForm, LabOrderTable, LabTestForm } from "@/modules/laboratory/components/lab-board";
import { listLaboratory } from "@/modules/laboratory/services/laboratory.service";
import { listPatientOptions } from "@/modules/patients/services/patient.service";

export async function LaboratoryScreen() {
  const actor = await requirePermission("lab:read");
  const data = await listLaboratory(actor);
  const patients = can(actor.role, "lab:order") ? await listPatientOptions(actor) : [];

  return (
    <div>
      <PageHeader eyebrow="Clinical" title="Laboratory" description="Catalog, orders, and result entry." />
      <Tabs defaultValue="orders">
        <TabsList>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="catalog">Catalog</TabsTrigger>
          {can(actor.role, "lab:order") ? <TabsTrigger value="new">New order</TabsTrigger> : null}
        </TabsList>
        <TabsContent value="orders">
          <LabOrderTable data={data.orders} />
        </TabsContent>
        <TabsContent value="catalog" className="grid gap-4 lg:grid-cols-[1fr_280px]">
          <Card>
            <CardContent className="space-y-2 pt-4 text-sm">
              {data.tests.map((test) => (
                <p key={test.id}>{test.code} · {test.name} · {test.price} · {test.turnaround}</p>
              ))}
            </CardContent>
          </Card>
          {can(actor.role, "lab:result") ? (
            <Card>
              <CardHeader><CardTitle>Add a test</CardTitle></CardHeader>
              <CardContent><LabTestForm /></CardContent>
            </Card>
          ) : null}
        </TabsContent>
        {can(actor.role, "lab:order") ? (
          <TabsContent value="new">
            <Card>
              <CardContent className="pt-4">
                <LabOrderForm patients={patients} tests={data.tests} />
              </CardContent>
            </Card>
          </TabsContent>
        ) : null}
      </Tabs>
    </div>
  );
}
