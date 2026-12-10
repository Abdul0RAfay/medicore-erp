"use client";

import { useRouter } from "next/navigation";
import { formResolver } from "@/lib/form";
import { useForm } from "react-hook-form";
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
import { createPatientAction, updatePatientAction } from "@/modules/patients/actions/patient.actions";
import { patientSchema, type PatientInput } from "@/modules/patients/schemas/patient.schema";

const BLOOD = ["unknown", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

export function PatientForm({
  patientId,
  defaults,
}: {
  patientId?: string;
  defaults?: PatientInput;
}) {
  const router = useRouter();
  const form = useForm<PatientInput>({
    resolver: formResolver(patientSchema),
    defaultValues: defaults ?? {
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      gender: "unknown",
      phone: "",
      email: "",
      address: "",
      city: "",
      bloodGroup: "unknown",
      emergencyContactName: "",
      emergencyContactPhone: "",
      insuranceProvider: "",
      insurancePolicyNumber: "",
      notes: "",
    },
  });

  async function onSubmit(values: PatientInput) {
    const result = patientId
      ? await updatePatientAction(patientId, values)
      : await createPatientAction(values);
    if (!result.ok) {
      toast.error(result.error);
      return;
    }
    toast.success(patientId ? "Patient updated" : "Patient registered");
    router.push(`/patients/${result.data.id}`);
    router.refresh();
  }

  return (
    <form className="grid gap-4 md:grid-cols-2" onSubmit={form.handleSubmit(onSubmit)}>
      <Field label="First name" htmlFor="firstName" error={form.formState.errors.firstName?.message}>
        <Input id="firstName" className="h-9" {...form.register("firstName")} />
      </Field>
      <Field label="Last name" htmlFor="lastName" error={form.formState.errors.lastName?.message}>
        <Input id="lastName" className="h-9" {...form.register("lastName")} />
      </Field>
      <Field label="Date of birth" htmlFor="dateOfBirth" error={form.formState.errors.dateOfBirth?.message}>
        <Input id="dateOfBirth" type="date" className="h-9" {...form.register("dateOfBirth")} />
      </Field>
      <Field label="Gender">
        <Select value={form.watch("gender")} onValueChange={(value) => form.setValue("gender", value as PatientInput["gender"])}>
          <SelectTrigger className="h-9 w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            {["female", "male", "other", "unknown"].map((item) => (
              <SelectItem key={item} value={item} className="capitalize">{item}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Phone" htmlFor="phone">
        <Input id="phone" className="h-9" {...form.register("phone")} />
      </Field>
      <Field label="Email" htmlFor="email" error={form.formState.errors.email?.message}>
        <Input id="email" className="h-9" {...form.register("email")} />
      </Field>
      <Field label="City" htmlFor="city">
        <Input id="city" className="h-9" {...form.register("city")} />
      </Field>
      <Field label="Blood group">
        <Select value={form.watch("bloodGroup")} onValueChange={(value) => form.setValue("bloodGroup", value as PatientInput["bloodGroup"])}>
          <SelectTrigger className="h-9 w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            {BLOOD.map((item) => (
              <SelectItem key={item} value={item}>{item}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Address" htmlFor="address">
        <Input id="address" className="h-9 md:col-span-2" {...form.register("address")} />
      </Field>
      <Field label="Emergency contact" htmlFor="emergencyContactName">
        <Input id="emergencyContactName" className="h-9" {...form.register("emergencyContactName")} />
      </Field>
      <Field label="Emergency phone" htmlFor="emergencyContactPhone">
        <Input id="emergencyContactPhone" className="h-9" {...form.register("emergencyContactPhone")} />
      </Field>
      <Field label="Insurer" htmlFor="insuranceProvider">
        <Input id="insuranceProvider" className="h-9" {...form.register("insuranceProvider")} />
      </Field>
      <Field label="Policy number" htmlFor="insurancePolicyNumber">
        <Input id="insurancePolicyNumber" className="h-9" {...form.register("insurancePolicyNumber")} />
      </Field>
      <div className="md:col-span-2">
        <Field label="Notes" htmlFor="notes">
          <Textarea id="notes" {...form.register("notes")} />
        </Field>
      </div>
      <div className="md:col-span-2">
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Saving…" : patientId ? "Save changes" : "Register patient"}
        </Button>
      </div>
    </form>
  );
}
