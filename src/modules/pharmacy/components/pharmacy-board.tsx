"use client";

import { useRouter } from "next/navigation";
import { formResolver } from "@/lib/form";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { createColumnHelper } from "@tanstack/react-table";

import { DataTable, dataTableFeatures } from "@/components/shared/data-table";
import { Field } from "@/components/shared/field";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { dispenseAction, createMedicineAction, createSupplierAction, adjustStockAction } from "@/modules/pharmacy/actions/pharmacy.actions";
import { medicineSchema, supplierSchema, stockSchema, type MedicineInput, type SupplierInput, type StockInput } from "@/modules/pharmacy/schemas/pharmacy.schema";

type MedicineRow = {
  id: string;
  name: string;
  sku: string;
  category: string;
  onHand: number;
  reorderLevel: number;
  low: boolean;
  price: string;
  supplier: string;
};

const helper = createColumnHelper<typeof dataTableFeatures, MedicineRow>();
const columns = helper.columns([
  helper.accessor("name", { header: "Medicine" }),
  helper.accessor("sku", { header: "SKU" }),
  helper.accessor("category", { header: "Category" }),
  helper.accessor("onHand", { header: "On hand" }),
  helper.accessor("reorderLevel", { header: "Reorder" }),
  helper.accessor("price", { header: "Price" }),
  helper.accessor("supplier", { header: "Supplier" }),
  helper.display({
    id: "alert",
    header: "",
    cell: (info) => (info.row.original.low ? <StatusBadge status="low" /> : null),
  }),
]);

export function MedicineTable({ data }: { data: MedicineRow[] }) {
  return <DataTable columns={columns} data={data} empty="No medicines in the catalog." />;
}

export function DispenseQueue({ items }: { items: { id: string; patient: string; items: string }[] }) {
  const router = useRouter();
  if (!items.length) return <p className="text-sm text-muted-foreground">No prescriptions are waiting.</p>;
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3">
          <div>
            <p className="text-sm font-medium">{item.patient}</p>
            <p className="text-xs text-muted-foreground">{item.items}</p>
          </div>
          <Button
            size="sm"
            onClick={() => {
              void dispenseAction(item.id).then((result) => {
                if (!result.ok) toast.error(result.error);
                else {
                  toast.success("Dispensed");
                  router.refresh();
                }
              });
            }}
          >
            Dispense
          </Button>
        </div>
      ))}
    </div>
  );
}

export function SupplierForm() {
  const router = useRouter();
  const form = useForm<SupplierInput>({
    resolver: formResolver(supplierSchema),
    defaultValues: { name: "", contactName: "", phone: "", email: "", address: "" },
  });
  return (
    <form
      className="grid gap-3"
      onSubmit={form.handleSubmit(async (values) => {
        const result = await createSupplierAction(values);
        if (!result.ok) return toast.error(result.error);
        toast.success("Supplier added");
        router.refresh();
      })}
    >
      <Field label="Name"><Input className="h-9" {...form.register("name")} /></Field>
      <Field label="Contact"><Input className="h-9" {...form.register("contactName")} /></Field>
      <Field label="Phone"><Input className="h-9" {...form.register("phone")} /></Field>
      <Button type="submit" size="sm">Add supplier</Button>
    </form>
  );
}

export function MedicineForm({ suppliers }: { suppliers: { id: string; name: string }[] }) {
  const router = useRouter();
  const form = useForm<MedicineInput>({
    resolver: formResolver(medicineSchema),
    defaultValues: {
      name: "",
      genericName: "",
      sku: "",
      category: "general",
      unit: "tablet",
      reorderLevel: 20,
      quantityOnHand: 0,
      unitPrice: 0,
      supplierId: "",
    },
  });
  return (
    <form
      className="grid gap-3 sm:grid-cols-2"
      onSubmit={form.handleSubmit(async (values) => {
        const result = await createMedicineAction(values);
        if (!result.ok) return toast.error(result.error);
        toast.success("Medicine added");
        router.refresh();
      })}
    >
      <Field label="Name"><Input className="h-9" {...form.register("name")} /></Field>
      <Field label="Generic"><Input className="h-9" {...form.register("genericName")} /></Field>
      <Field label="SKU"><Input className="h-9" {...form.register("sku")} /></Field>
      <Field label="Category"><Input className="h-9" {...form.register("category")} /></Field>
      <Field label="Unit"><Input className="h-9" {...form.register("unit")} /></Field>
      <Field label="Reorder"><Input type="number" className="h-9" {...form.register("reorderLevel")} /></Field>
      <Field label="Opening qty"><Input type="number" className="h-9" {...form.register("quantityOnHand")} /></Field>
      <Field label="Price"><Input type="number" step="0.01" className="h-9" {...form.register("unitPrice")} /></Field>
      <Field label="Supplier">
        <Select value={form.watch("supplierId")} onValueChange={(value) => form.setValue("supplierId", value)}>
          <SelectTrigger className="h-9 w-full"><SelectValue placeholder="Optional" /></SelectTrigger>
          <SelectContent>
            {suppliers.map((supplier) => (
              <SelectItem key={supplier.id} value={supplier.id}>{supplier.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <div className="sm:col-span-2"><Button type="submit" size="sm">Add medicine</Button></div>
    </form>
  );
}

export function StockForm({ medicines }: { medicines: { id: string; name: string }[] }) {
  const router = useRouter();
  const form = useForm<StockInput>({
    resolver: formResolver(stockSchema),
    defaultValues: { medicineId: medicines[0]?.id ?? "", delta: 0, reason: "" },
  });
  return (
    <form
      className="grid gap-3"
      onSubmit={form.handleSubmit(async (values) => {
        const result = await adjustStockAction(values);
        if (!result.ok) return toast.error(result.error);
        toast.success("Stock updated");
        router.refresh();
      })}
    >
      <Field label="Medicine">
        <Select value={form.watch("medicineId")} onValueChange={(value) => form.setValue("medicineId", value)}>
          <SelectTrigger className="h-9 w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            {medicines.map((medicine) => (
              <SelectItem key={medicine.id} value={medicine.id}>{medicine.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Change (use a negative number to remove)">
        <Input type="number" className="h-9" {...form.register("delta")} />
      </Field>
      <Field label="Reason"><Input className="h-9" {...form.register("reason")} /></Field>
      <Button type="submit" size="sm">Adjust stock</Button>
    </form>
  );
}
