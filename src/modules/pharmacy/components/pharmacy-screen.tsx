import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { can } from "@/config/rbac";
import { requirePermission } from "@/lib/actor";
import {
  DispenseQueue,
  MedicineForm,
  MedicineTable,
  StockForm,
  SupplierForm,
} from "@/modules/pharmacy/components/pharmacy-board";
import { listPharmacy } from "@/modules/pharmacy/services/pharmacy.service";

export async function PharmacyScreen() {
  const actor = await requirePermission("pharmacy:read");
  const data = await listPharmacy(actor);
  const canWrite = can(actor.role, "pharmacy:write");

  return (
    <div>
      <PageHeader
        eyebrow="Operations"
        title="Pharmacy"
        description={`${data.medicines.filter((item) => item.low).length} items are at or below reorder.`}
      />
      <Tabs defaultValue="inventory">
        <TabsList>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          {canWrite ? <TabsTrigger value="dispense">Dispense</TabsTrigger> : null}
          {canWrite ? <TabsTrigger value="receive">Receive</TabsTrigger> : null}
        </TabsList>
        <TabsContent value="inventory">
          <MedicineTable data={data.medicines} />
        </TabsContent>
        {canWrite ? (
          <TabsContent value="dispense">
            <Card>
              <CardHeader><CardTitle>Active prescriptions</CardTitle></CardHeader>
              <CardContent><DispenseQueue items={data.queue} /></CardContent>
            </Card>
          </TabsContent>
        ) : null}
        {canWrite ? (
          <TabsContent value="receive" className="grid gap-4 lg:grid-cols-3">
            <Card>
              <CardHeader><CardTitle>Supplier</CardTitle></CardHeader>
              <CardContent><SupplierForm /></CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Medicine</CardTitle></CardHeader>
              <CardContent><MedicineForm suppliers={data.suppliers} /></CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Adjust stock</CardTitle></CardHeader>
              <CardContent>
                <StockForm medicines={data.medicines.map((item) => ({ id: item.id, name: item.name }))} />
              </CardContent>
            </Card>
          </TabsContent>
        ) : null}
      </Tabs>
    </div>
  );
}
