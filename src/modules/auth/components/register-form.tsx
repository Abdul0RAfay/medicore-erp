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
import { registerAction } from "@/modules/organizations/actions/organization.actions";
import { registerSchema, type RegisterInput } from "@/modules/organizations/schemas/organization.schema";

export function RegisterForm() {
  const router = useRouter();
  const form = useForm<RegisterInput>({
    resolver: formResolver(registerSchema),
    defaultValues: {
      organizationName: "",
      organizationType: "clinic",
      name: "",
      email: "",
      password: "",
      confirm: "",
    },
  });

  async function onSubmit(values: RegisterInput) {
    const result = await registerAction(values);
    if (!result.ok) {
      toast.error(result.error);
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
      <Field label="Organization" htmlFor="organizationName" error={form.formState.errors.organizationName?.message}>
        <Input id="organizationName" className="h-9" {...form.register("organizationName")} />
      </Field>
      <Field label="Type" error={form.formState.errors.organizationType?.message}>
        <Select
          value={form.watch("organizationType")}
          onValueChange={(value) => form.setValue("organizationType", value as RegisterInput["organizationType"])}
        >
          <SelectTrigger className="h-9 w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="clinic">Clinic</SelectItem>
            <SelectItem value="hospital">Hospital</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field label="Your name" htmlFor="name" error={form.formState.errors.name?.message}>
        <Input id="name" className="h-9" {...form.register("name")} />
      </Field>
      <Field label="Email" htmlFor="email" error={form.formState.errors.email?.message}>
        <Input id="email" type="email" className="h-9" {...form.register("email")} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Password" htmlFor="password" error={form.formState.errors.password?.message}>
          <Input id="password" type="password" className="h-9" {...form.register("password")} />
        </Field>
        <Field label="Confirm" htmlFor="confirm" error={form.formState.errors.confirm?.message}>
          <Input id="confirm" type="password" className="h-9" {...form.register("confirm")} />
        </Field>
      </div>
      <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
        {form.formState.isSubmitting ? "Creating…" : "Create organization"}
      </Button>
    </form>
  );
}
