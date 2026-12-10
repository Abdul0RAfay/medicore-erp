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
  addAllergyAction,
  addHistoryAction,
  addNoteAction,
  addPrescriptionAction,
  addVitalAction,
} from "@/modules/patients/actions/patient.actions";
import {
  allergySchema,
  historySchema,
  noteSchema,
  prescriptionSchema,
  vitalSchema,
  type AllergyInput,
  type HistoryInput,
  type NoteInput,
  type PrescriptionInput,
  type VitalInput,
} from "@/modules/patients/schemas/patient.schema";

function saved(router: ReturnType<typeof useRouter>, message: string) {
  toast.success(message);
  router.refresh();
}

export function AllergyForm({ patientId }: { patientId: string }) {
  const router = useRouter();
  const form = useForm<AllergyInput>({
    resolver: formResolver(allergySchema),
    defaultValues: { patientId, substance: "", severity: "mild", reaction: "" },
  });
  return (
    <form
      className="grid gap-3"
      onSubmit={form.handleSubmit(async (values) => {
        const result = await addAllergyAction(values);
        if (!result.ok) return toast.error(result.error);
        form.reset({ patientId, substance: "", severity: "mild", reaction: "" });
        saved(router, "Allergy recorded");
      })}
    >
      <Field label="Substance" error={form.formState.errors.substance?.message}>
        <Input className="h-9" {...form.register("substance")} />
      </Field>
      <Field label="Severity">
        <Select value={form.watch("severity")} onValueChange={(value) => form.setValue("severity", value as AllergyInput["severity"])}>
          <SelectTrigger className="h-9 w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            {["mild", "moderate", "severe"].map((item) => (
              <SelectItem key={item} value={item} className="capitalize">{item}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Reaction">
        <Input className="h-9" {...form.register("reaction")} />
      </Field>
      <Button type="submit" size="sm">Add allergy</Button>
    </form>
  );
}

export function HistoryForm({ patientId }: { patientId: string }) {
  const router = useRouter();
  const form = useForm<HistoryInput>({
    resolver: formResolver(historySchema),
    defaultValues: { patientId, condition: "", status: "active", diagnosedOn: "", notes: "" },
  });
  return (
    <form
      className="grid gap-3"
      onSubmit={form.handleSubmit(async (values) => {
        const result = await addHistoryAction(values);
        if (!result.ok) return toast.error(result.error);
        form.reset({ patientId, condition: "", status: "active", diagnosedOn: "", notes: "" });
        saved(router, "History added");
      })}
    >
      <Field label="Condition" error={form.formState.errors.condition?.message}>
        <Input className="h-9" {...form.register("condition")} />
      </Field>
      <Field label="Status">
        <Select value={form.watch("status")} onValueChange={(value) => form.setValue("status", value as HistoryInput["status"])}>
          <SelectTrigger className="h-9 w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            {["active", "chronic", "resolved"].map((item) => (
              <SelectItem key={item} value={item} className="capitalize">{item}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Diagnosed">
        <Input type="date" className="h-9" {...form.register("diagnosedOn")} />
      </Field>
      <Button type="submit" size="sm">Add history</Button>
    </form>
  );
}

export function VitalForm({ patientId }: { patientId: string }) {
  const router = useRouter();
  const form = useForm<VitalInput>({
    resolver: formResolver(vitalSchema),
    defaultValues: { patientId },
  });
  return (
    <form
      className="grid gap-3 sm:grid-cols-2"
      onSubmit={form.handleSubmit(async (values) => {
        const result = await addVitalAction(values);
        if (!result.ok) return toast.error(result.error);
        saved(router, "Vitals recorded");
      })}
    >
      {[
        ["systolic", "Systolic"],
        ["diastolic", "Diastolic"],
        ["heartRate", "Heart rate"],
        ["temperatureC", "Temp °C"],
        ["respiratoryRate", "Resp. rate"],
        ["spo2", "SpO2"],
        ["weightKg", "Weight kg"],
        ["heightCm", "Height cm"],
      ].map(([name, label]) => (
        <Field key={name} label={label}>
          <Input className="h-9" type="number" step="0.1" {...form.register(name as keyof VitalInput)} />
        </Field>
      ))}
      <div className="sm:col-span-2">
        <Button type="submit" size="sm">Record vitals</Button>
      </div>
    </form>
  );
}

export function NoteForm({ patientId }: { patientId: string }) {
  const router = useRouter();
  const form = useForm<NoteInput>({
    resolver: formResolver(noteSchema),
    defaultValues: { patientId, subjective: "", objective: "", assessment: "", plan: "" },
  });
  return (
    <form
      className="grid gap-3"
      onSubmit={form.handleSubmit(async (values) => {
        const result = await addNoteAction(values);
        if (!result.ok) return toast.error(result.error);
        form.reset({ patientId, subjective: "", objective: "", assessment: "", plan: "" });
        saved(router, "Note saved");
      })}
    >
      <Field label="Subjective"><Textarea {...form.register("subjective")} /></Field>
      <Field label="Objective"><Textarea {...form.register("objective")} /></Field>
      <Field label="Assessment" error={form.formState.errors.assessment?.message}>
        <Textarea {...form.register("assessment")} />
      </Field>
      <Field label="Plan"><Textarea {...form.register("plan")} /></Field>
      <Button type="submit" size="sm">Save note</Button>
    </form>
  );
}

export function PrescriptionForm({
  patientId,
  medicines,
}: {
  patientId: string;
  medicines: { id: string; label: string }[];
}) {
  const router = useRouter();
  const form = useForm<PrescriptionInput>({
    resolver: formResolver(prescriptionSchema),
    defaultValues: {
      patientId,
      notes: "",
      items: [{ medicineId: "", dosage: "", frequency: "", duration: "", quantity: 1, instructions: "" }],
    },
  });
  const items = useFieldArray({ control: form.control, name: "items" });

  return (
    <form
      className="grid gap-3"
      onSubmit={form.handleSubmit(async (values) => {
        const result = await addPrescriptionAction(values);
        if (!result.ok) return toast.error(result.error);
        saved(router, "Prescription sent to pharmacy");
      })}
    >
      {items.fields.map((field, index) => (
        <div key={field.id} className="grid gap-2 rounded-lg border p-3">
          <Field label="Medicine" error={form.formState.errors.items?.[index]?.medicineId?.message}>
            <Select value={form.watch(`items.${index}.medicineId`)} onValueChange={(value) => form.setValue(`items.${index}.medicineId`, value)}>
              <SelectTrigger className="h-9 w-full"><SelectValue placeholder="Select" /></SelectTrigger>
              <SelectContent>
                {medicines.map((medicine) => (
                  <SelectItem key={medicine.id} value={medicine.id}>{medicine.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <div className="grid gap-2 sm:grid-cols-2">
            <Input placeholder="Dosage" className="h-9" {...form.register(`items.${index}.dosage`)} />
            <Input placeholder="Frequency" className="h-9" {...form.register(`items.${index}.frequency`)} />
            <Input placeholder="Duration" className="h-9" {...form.register(`items.${index}.duration`)} />
            <Input placeholder="Qty" type="number" className="h-9" {...form.register(`items.${index}.quantity`)} />
          </div>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={() => items.append({ medicineId: "", dosage: "", frequency: "", duration: "", quantity: 1, instructions: "" })}>
        Add line
      </Button>
      <Button type="submit" size="sm">Prescribe</Button>
    </form>
  );
}
