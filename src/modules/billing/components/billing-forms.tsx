"use client";

import { useRouter } from "next/navigation";
import { formResolver } from "@/lib/form";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Field } from "@/components/shared/field";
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
import {
  createInvoiceAction,
  recordPaymentAction,
  saveClaimAction,
  voidInvoiceAction,
} from "@/modules/billing/actions/billing.actions";
import { claimSchema, invoiceSchema, paymentSchema, type ClaimInput, type InvoiceInput, type PaymentInput } from "@/modules/billing/schemas/billing.schema";

export function InvoiceForm({ patients }: { patients: { id: string; label: string }[] }) {
  const router = useRouter();
  const form = useForm<InvoiceInput>({
    resolver: formResolver(invoiceSchema),
    defaultValues: {
      patientId: "",
      dueDate: "",
      notes: "",
      items: [{ description: "Consultation", quantity: 1, unitPrice: 150 }],
    },
  });
  const items = useFieldArray({ control: form.control, name: "items" });

  return (
    <form
      className="grid gap-3"
      onSubmit={form.handleSubmit(async (values) => {
        const result = await createInvoiceAction(values);
        if (!result.ok) return toast.error(result.error);
        toast.success("Invoice issued");
        router.push(`/billing/${result.data.id}`);
        router.refresh();
      })}
    >
      <Field label="Patient" error={form.formState.errors.patientId?.message}>
        <Select value={form.watch("patientId")} onValueChange={(value) => form.setValue("patientId", value)}>
          <SelectTrigger className="h-9 w-full"><SelectValue placeholder="Select patient" /></SelectTrigger>
          <SelectContent>
            {patients.map((patient) => (
              <SelectItem key={patient.id} value={patient.id}>{patient.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Due date" error={form.formState.errors.dueDate?.message}>
        <Input type="date" className="h-9" {...form.register("dueDate")} />
      </Field>
      {items.fields.map((field, index) => (
        <div key={field.id} className="grid gap-2 sm:grid-cols-[1fr_80px_120px]">
          <Input placeholder="Description" className="h-9" {...form.register(`items.${index}.description`)} />
          <Input type="number" className="h-9" {...form.register(`items.${index}.quantity`)} />
          <Input type="number" step="0.01" className="h-9" {...form.register(`items.${index}.unitPrice`)} />
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={() => items.append({ description: "", quantity: 1, unitPrice: 0 })}>
        Add line
      </Button>
      <Field label="Notes">
        <Textarea {...form.register("notes")} />
      </Field>
      <Button type="submit">Issue invoice</Button>
    </form>
  );
}

export function PaymentForm({ invoiceId }: { invoiceId: string }) {
  const router = useRouter();
  const form = useForm<PaymentInput>({
    resolver: formResolver(paymentSchema),
    defaultValues: { invoiceId, amount: 0, method: "card", reference: "" },
  });
  return (
    <form
      className="grid gap-3"
      onSubmit={form.handleSubmit(async (values) => {
        const result = await recordPaymentAction(values);
        if (!result.ok) return toast.error(result.error);
        toast.success("Payment recorded");
        router.refresh();
      })}
    >
      <Field label="Amount (USD)" error={form.formState.errors.amount?.message}>
        <Input type="number" step="0.01" className="h-9" {...form.register("amount")} />
      </Field>
      <Field label="Method">
        <Select value={form.watch("method")} onValueChange={(value) => form.setValue("method", value as PaymentInput["method"])}>
          <SelectTrigger className="h-9 w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            {["cash", "card", "transfer", "insurance"].map((item) => (
              <SelectItem key={item} value={item} className="capitalize">{item}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Reference">
        <Input className="h-9" {...form.register("reference")} />
      </Field>
      <Button type="submit" size="sm">Record payment</Button>
    </form>
  );
}

export function ClaimForm({
  invoiceId,
  defaults,
}: {
  invoiceId: string;
  defaults?: Partial<ClaimInput>;
}) {
  const router = useRouter();
  const form = useForm<ClaimInput>({
    resolver: formResolver(claimSchema),
    defaultValues: {
      invoiceId,
      payer: defaults?.payer ?? "",
      policyNumber: defaults?.policyNumber ?? "",
      amount: defaults?.amount ?? 0,
      status: defaults?.status ?? "draft",
      notes: defaults?.notes ?? "",
    },
  });
  return (
    <form
      className="grid gap-3"
      onSubmit={form.handleSubmit(async (values) => {
        const result = await saveClaimAction(values);
        if (!result.ok) return toast.error(result.error);
        toast.success("Claim saved");
        router.refresh();
      })}
    >
      <Field label="Payer"><Input className="h-9" {...form.register("payer")} /></Field>
      <Field label="Policy"><Input className="h-9" {...form.register("policyNumber")} /></Field>
      <Field label="Claim amount"><Input type="number" step="0.01" className="h-9" {...form.register("amount")} /></Field>
      <Field label="Status">
        <Select value={form.watch("status")} onValueChange={(value) => form.setValue("status", value as ClaimInput["status"])}>
          <SelectTrigger className="h-9 w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            {["draft", "submitted", "approved", "denied", "paid"].map((item) => (
              <SelectItem key={item} value={item} className="capitalize">{item}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Button type="submit" size="sm">Save claim</Button>
    </form>
  );
}

export function VoidButton({ invoiceId }: { invoiceId: string }) {
  const router = useRouter();
  return (
    <Button
      type="button"
      variant="destructive"
      size="sm"
      onClick={() => {
        void voidInvoiceAction(invoiceId).then((result) => {
          if (!result.ok) toast.error(result.error);
          else {
            toast.success("Invoice voided");
            router.refresh();
          }
        });
      }}
    >
      Void invoice
    </Button>
  );
}
