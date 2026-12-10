"use client";

import Link from "next/link";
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
import { Textarea } from "@/components/ui/textarea";
import { createLabOrderAction, createLabTestAction, saveLabResultsAction } from "@/modules/laboratory/actions/laboratory.actions";
import { labOrderSchema, labResultSchema, labTestSchema, type LabOrderInput, type LabResultInput, type LabTestInput } from "@/modules/laboratory/schemas/laboratory.schema";

type OrderRow = {
  id: string;
  number: string;
  patient: string;
  priority: string;
  status: string;
  tests: string;
  when: string;
};

const helper = createColumnHelper<typeof dataTableFeatures, OrderRow>();
const columns = helper.columns([
  helper.accessor("number", {
    header: "Order",
    cell: (info) => <Link className="font-medium text-primary" href={`/laboratory/${info.row.original.id}`}>{info.getValue()}</Link>,
  }),
  helper.accessor("patient", { header: "Patient" }),
  helper.accessor("priority", { header: "Priority" }),
  helper.accessor("status", { header: "Status", cell: (info) => <StatusBadge status={info.getValue()} /> }),
  helper.accessor("tests", { header: "Tests" }),
  helper.accessor("when", { header: "Ordered" }),
]);

export function LabOrderTable({ data }: { data: OrderRow[] }) {
  return <DataTable columns={columns} data={data} empty="No lab orders yet." />;
}

export function LabTestForm() {
  const router = useRouter();
  const form = useForm<LabTestInput>({
    resolver: formResolver(labTestSchema),
    defaultValues: { code: "", name: "", category: "Chemistry", specimen: "Blood", unit: "", referenceRange: "", price: 0, turnaroundHours: 24 },
  });
  return (
    <form className="grid gap-3" onSubmit={form.handleSubmit(async (values) => {
      const result = await createLabTestAction(values);
      if (!result.ok) return toast.error(result.error);
      toast.success("Test added");
      router.refresh();
    })}>
      <Field label="Code"><Input className="h-9" {...form.register("code")} /></Field>
      <Field label="Name"><Input className="h-9" {...form.register("name")} /></Field>
      <Field label="Category"><Input className="h-9" {...form.register("category")} /></Field>
      <Field label="Price"><Input type="number" step="0.01" className="h-9" {...form.register("price")} /></Field>
      <Button type="submit" size="sm">Add test</Button>
    </form>
  );
}

export function LabOrderForm({
  patients,
  tests,
}: {
  patients: { id: string; label: string }[];
  tests: { id: string; code: string; name: string }[];
}) {
  const router = useRouter();
  const form = useForm<LabOrderInput>({
    resolver: formResolver(labOrderSchema),
    defaultValues: { patientId: "", priority: "routine", clinicalNotes: "", testIds: [] },
  });
  const selected = form.watch("testIds");
  return (
    <form className="grid gap-3" onSubmit={form.handleSubmit(async (values) => {
      const result = await createLabOrderAction(values);
      if (!result.ok) return toast.error(result.error);
      toast.success("Order placed");
      router.push(`/laboratory/${result.data.id}`);
      router.refresh();
    })}>
      <Field label="Patient">
        <Select value={form.watch("patientId")} onValueChange={(value) => form.setValue("patientId", value)}>
          <SelectTrigger className="h-9 w-full"><SelectValue placeholder="Select" /></SelectTrigger>
          <SelectContent>
            {patients.map((patient) => <SelectItem key={patient.id} value={patient.id}>{patient.label}</SelectItem>)}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Priority">
        <Select value={form.watch("priority")} onValueChange={(value) => form.setValue("priority", value as LabOrderInput["priority"])}>
          <SelectTrigger className="h-9 w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            {["routine", "urgent", "stat"].map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
          </SelectContent>
        </Select>
      </Field>
      <div className="grid gap-2">
        {tests.map((test) => (
          <label key={test.id} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={selected.includes(test.id)}
              onChange={(event) => {
                const next = event.target.checked
                  ? [...selected, test.id]
                  : selected.filter((id) => id !== test.id);
                form.setValue("testIds", next);
              }}
            />
            {test.code} · {test.name}
          </label>
        ))}
      </div>
      {form.formState.errors.testIds ? <p className="text-xs text-destructive">{form.formState.errors.testIds.message}</p> : null}
      <Field label="Notes"><Textarea {...form.register("clinicalNotes")} /></Field>
      <Button type="submit" size="sm">Place order</Button>
    </form>
  );
}

export function LabResultForm({
  orderId,
  status,
  tests,
}: {
  orderId: string;
  status: string;
  tests: { code: string; name: string; unit: string; referenceRange: string; result: string; notes: string }[];
}) {
  const router = useRouter();
  const form = useForm<LabResultInput>({
    resolver: formResolver(labResultSchema),
    defaultValues: {
      orderId,
      status: status === "resulted" ? "resulted" : "in_progress",
      tests: tests.map((test) => ({ code: test.code, result: test.result, notes: test.notes })),
    },
  });
  return (
    <form className="grid gap-4" onSubmit={form.handleSubmit(async (values) => {
      const result = await saveLabResultsAction(values);
      if (!result.ok) return toast.error(result.error);
      toast.success("Results saved");
      router.refresh();
    })}>
      {tests.map((test, index) => (
        <div key={test.code} className="grid gap-2 rounded-lg border p-3">
          <p className="text-sm font-medium">{test.name} <span className="text-muted-foreground">{test.referenceRange} {test.unit}</span></p>
          <Input placeholder="Result" className="h-9" {...form.register(`tests.${index}.result`)} />
          <Input placeholder="Note" className="h-9" {...form.register(`tests.${index}.notes`)} />
        </div>
      ))}
      <Button type="submit">Save results</Button>
    </form>
  );
}
