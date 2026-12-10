"use client";

import { useRouter } from "next/navigation";
import { formResolver } from "@/lib/form";
import { useState } from "react";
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
import {
  createAppointmentAction,
  saveAvailabilityAction,
  updateAppointmentStatusAction,
} from "@/modules/appointments/actions/appointment.actions";
import { APPOINTMENT_STATUSES, appointmentSchema, type AppointmentInput } from "@/modules/appointments/schemas/appointment.schema";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function AppointmentForm({
  patients,
  doctors,
}: {
  patients: { id: string; label: string }[];
  doctors: { id: string; name: string }[];
}) {
  const router = useRouter();
  const form = useForm<AppointmentInput>({
    resolver: formResolver(appointmentSchema),
    defaultValues: {
      patientId: "",
      doctorId: doctors[0]?.id ?? "",
      start: "",
      end: "",
      type: "consultation",
      reason: "",
      notes: "",
    },
  });

  return (
    <form
      className="grid gap-3"
      onSubmit={form.handleSubmit(async (values) => {
        const result = await createAppointmentAction(values);
        if (!result.ok) return toast.error(result.error);
        toast.success("Appointment booked");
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
      <Field label="Doctor">
        <Select value={form.watch("doctorId")} onValueChange={(value) => form.setValue("doctorId", value)}>
          <SelectTrigger className="h-9 w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            {doctors.map((doctor) => (
              <SelectItem key={doctor.id} value={doctor.id}>{doctor.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Type">
        <Select value={form.watch("type")} onValueChange={(value) => form.setValue("type", value as AppointmentInput["type"])}>
          <SelectTrigger className="h-9 w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            {["consultation", "follow_up", "procedure", "telehealth"].map((item) => (
              <SelectItem key={item} value={item}>{item.replace("_", " ")}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Start" error={form.formState.errors.start?.message}>
          <Input type="datetime-local" className="h-9" {...form.register("start")} />
        </Field>
        <Field label="End" error={form.formState.errors.end?.message}>
          <Input type="datetime-local" className="h-9" {...form.register("end")} />
        </Field>
      </div>
      <Field label="Reason" error={form.formState.errors.reason?.message}>
        <Textarea {...form.register("reason")} />
      </Field>
      <Button type="submit">Book appointment</Button>
    </form>
  );
}

export function StatusSelect({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  return (
    <Select
      value={status}
      onValueChange={(value) => {
        void updateAppointmentStatusAction({ id, status: value }).then((result) => {
          if (!result.ok) toast.error(result.error);
          else router.refresh();
        });
      }}
    >
      <SelectTrigger className="h-8 w-[140px]"><SelectValue /></SelectTrigger>
      <SelectContent>
        {APPOINTMENT_STATUSES.map((item) => (
          <SelectItem key={item} value={item}>{item.replaceAll("_", " ")}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function AvailabilityEditor({
  doctors,
  defaultDoctorId,
}: {
  doctors: { id: string; name: string }[];
  defaultDoctorId: string;
}) {
  const router = useRouter();
  const [doctorId, setDoctorId] = useState(defaultDoctorId);
  const [enabled, setEnabled] = useState<number[]>([1, 2, 3, 4, 5]);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:00");

  return (
    <form
      className="grid gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        void saveAvailabilityAction({
          doctorId,
          slots: enabled.map((dayOfWeek) => ({ dayOfWeek, startTime, endTime })),
        }).then((result) => {
          if (!result.ok) toast.error(result.error);
          else {
            toast.success("Availability saved");
            router.refresh();
          }
        });
      }}
    >
      <Field label="Doctor">
        <Select value={doctorId} onValueChange={setDoctorId}>
          <SelectTrigger className="h-9 w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            {doctors.map((doctor) => (
              <SelectItem key={doctor.id} value={doctor.id}>{doctor.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <div className="flex flex-wrap gap-2">
        {DAYS.map((label, index) => (
          <button
            key={label}
            type="button"
            className={`rounded-full border px-3 py-1 text-xs ${enabled.includes(index) ? "bg-primary text-primary-foreground" : ""}`}
            onClick={() =>
              setEnabled((current) =>
                current.includes(index) ? current.filter((day) => day !== index) : [...current, index],
              )
            }
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Input type="time" value={startTime} onChange={(event) => setStartTime(event.target.value)} />
        <Input type="time" value={endTime} onChange={(event) => setEndTime(event.target.value)} />
      </div>
      <Button type="submit" variant="outline">Save weekly hours</Button>
    </form>
  );
}
