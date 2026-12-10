"use client";

import { useRouter } from "next/navigation";
import { formResolver } from "@/lib/form";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { ROLE_LABELS, type Role } from "@/config/rbac";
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
import { createUserAction, setUserStatusAction, updateOrganizationAction } from "@/modules/organizations/actions/organization.actions";
import {
  createUserSchema,
  organizationUpdateSchema,
  type CreateUserInput,
  type OrganizationUpdateInput,
} from "@/modules/organizations/schemas/organization.schema";

export function OrganizationForm({ defaults }: { defaults: OrganizationUpdateInput }) {
  const router = useRouter();
  const form = useForm<OrganizationUpdateInput>({
    resolver: formResolver(organizationUpdateSchema),
    defaultValues: defaults,
  });
  return (
    <form className="grid gap-3 sm:grid-cols-2" onSubmit={form.handleSubmit(async (values) => {
      const result = await updateOrganizationAction(values);
      if (!result.ok) return toast.error(result.error);
      toast.success("Organization updated");
      router.refresh();
    })}>
      <Field label="Name"><Input className="h-9" {...form.register("name")} /></Field>
      <Field label="Type">
        <Select value={form.watch("type")} onValueChange={(value) => form.setValue("type", value as OrganizationUpdateInput["type"])}>
          <SelectTrigger className="h-9 w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="clinic">Clinic</SelectItem>
            <SelectItem value="hospital">Hospital</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label="Email"><Input className="h-9" {...form.register("email")} /></Field>
      <Field label="Phone"><Input className="h-9" {...form.register("phone")} /></Field>
      <Field label="Address"><Input className="h-9" {...form.register("address")} /></Field>
      <Field label="City"><Input className="h-9" {...form.register("city")} /></Field>
      <div className="sm:col-span-2"><Button type="submit">Save organization</Button></div>
    </form>
  );
}

export function UserForm({
  roles,
  departments,
}: {
  roles: Role[];
  departments: { id: string; name: string }[];
}) {
  const router = useRouter();
  const form = useForm<CreateUserInput>({
    resolver: formResolver(createUserSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: roles[0] ?? "RECEPTIONIST",
      title: "",
      phone: "",
      departmentId: "",
    },
  });
  return (
    <form className="grid gap-3" onSubmit={form.handleSubmit(async (values) => {
      const result = await createUserAction(values);
      if (!result.ok) return toast.error(result.error);
      toast.success("User created");
      form.reset();
      router.refresh();
    })}>
      <Field label="Name"><Input className="h-9" {...form.register("name")} /></Field>
      <Field label="Email"><Input className="h-9" type="email" {...form.register("email")} /></Field>
      <Field label="Temporary password"><Input className="h-9" type="password" {...form.register("password")} /></Field>
      <Field label="Role">
        <Select value={form.watch("role")} onValueChange={(value) => form.setValue("role", value as Role)}>
          <SelectTrigger className="h-9 w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            {roles.map((role) => <SelectItem key={role} value={role}>{ROLE_LABELS[role]}</SelectItem>)}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Title"><Input className="h-9" {...form.register("title")} /></Field>
      <Field label="Department">
        <Select value={form.watch("departmentId") || "none"} onValueChange={(value) => form.setValue("departmentId", value === "none" ? "" : value)}>
          <SelectTrigger className="h-9 w-full"><SelectValue placeholder="None" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="none">None</SelectItem>
            {departments.map((item) => <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>)}
          </SelectContent>
        </Select>
      </Field>
      <Button type="submit">Create user</Button>
    </form>
  );
}

export function UserStatusButton({ userId, status }: { userId: string; status: string }) {
  const router = useRouter();
  const next = status === "active" ? "inactive" : "active";
  return (
    <Button
      size="sm"
      variant="outline"
      onClick={() => {
        void setUserStatusAction(userId, next).then((result) => {
          if (!result.ok) toast.error(result.error);
          else router.refresh();
        });
      }}
    >
      {next === "active" ? "Reactivate" : "Deactivate"}
    </Button>
  );
}
