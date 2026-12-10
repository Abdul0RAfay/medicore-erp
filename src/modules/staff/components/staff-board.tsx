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
import { createDepartmentAction, createShiftAction } from "@/modules/staff/actions/staff.actions";
import { departmentSchema, shiftSchema, type DepartmentInput, type ShiftInput } from "@/modules/staff/schemas/staff.schema";

type StaffRow = {
  id: string;
  name: string;
  email: string;
  role: string;
  title: string;
  department: string;
  status: string;
};

const helper = createColumnHelper<typeof dataTableFeatures, StaffRow>();
const columns = helper.columns([
  helper.accessor("name", { header: "Name" }),
  helper.accessor("role", { header: "Role" }),
  helper.accessor("title", { header: "Title" }),
  helper.accessor("department", { header: "Department" }),
  helper.accessor("email", { header: "Email" }),
  helper.accessor("status", { header: "Status", cell: (info) => <StatusBadge status={info.getValue()} /> }),
]);

export function StaffTable({ data }: { data: StaffRow[] }) {
  return <DataTable columns={columns} data={data} empty="No staff yet." />;
}

export function DepartmentForm() {
  const router = useRouter();
  const form = useForm<DepartmentInput>({
    resolver: formResolver(departmentSchema),
    defaultValues: { name: "", code: "", description: "" },
  });
  return (
    <form className="grid gap-3" onSubmit={form.handleSubmit(async (values) => {
      const result = await createDepartmentAction(values);
      if (!result.ok) return toast.error(result.error);
      toast.success("Department added");
      router.refresh();
    })}>
      <Field label="Name"><Input className="h-9" {...form.register("name")} /></Field>
      <Field label="Code"><Input className="h-9" {...form.register("code")} /></Field>
      <Button type="submit" size="sm">Add department</Button>
    </form>
  );
}

export function ShiftForm({
  staff,
  departments,
}: {
  staff: { id: string; name: string }[];
  departments: { id: string; name: string }[];
}) {
  const router = useRouter();
  const form = useForm<ShiftInput>({
    resolver: formResolver(shiftSchema),
    defaultValues: {
      userId: staff[0]?.id ?? "",
      departmentId: departments[0]?.id ?? "",
      date: "",
      startTime: "07:00",
      endTime: "15:00",
      shiftType: "day",
      notes: "",
    },
  });
  return (
    <form className="grid gap-3" onSubmit={form.handleSubmit(async (values) => {
      const result = await createShiftAction(values);
      if (!result.ok) return toast.error(result.error);
      toast.success("Shift added");
      router.refresh();
    })}>
      <Field label="Staff">
        <Select value={form.watch("userId")} onValueChange={(value) => form.setValue("userId", value)}>
          <SelectTrigger className="h-9 w-full"><SelectValue /></SelectTrigger>
          <SelectContent>{staff.map((person) => <SelectItem key={person.id} value={person.id}>{person.name}</SelectItem>)}</SelectContent>
        </Select>
      </Field>
      <Field label="Department">
        <Select value={form.watch("departmentId")} onValueChange={(value) => form.setValue("departmentId", value)}>
          <SelectTrigger className="h-9 w-full"><SelectValue /></SelectTrigger>
          <SelectContent>{departments.map((item) => <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>)}</SelectContent>
        </Select>
      </Field>
      <Field label="Date"><Input type="date" className="h-9" {...form.register("date")} /></Field>
      <div className="grid grid-cols-2 gap-2">
        <Input type="time" {...form.register("startTime")} />
        <Input type="time" {...form.register("endTime")} />
      </div>
      <Field label="Type">
        <Select value={form.watch("shiftType")} onValueChange={(value) => form.setValue("shiftType", value as ShiftInput["shiftType"])}>
          <SelectTrigger className="h-9 w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            {["day", "evening", "night"].map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
          </SelectContent>
        </Select>
      </Field>
      <Button type="submit" size="sm">Add shift</Button>
    </form>
  );
}
