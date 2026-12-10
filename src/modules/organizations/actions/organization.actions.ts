"use server";

import { revalidatePath } from "next/cache";

import { getActor } from "@/lib/actor";
import { signIn } from "@/lib/auth";
import { runAction } from "@/lib/errors";
import { parseInput } from "@/lib/parse";
import {
  createUserSchema,
  organizationUpdateSchema,
  registerSchema,
} from "@/modules/organizations/schemas/organization.schema";
import {
  createUser,
  registerOrganization,
  setUserStatus,
  updateOrganization,
} from "@/modules/organizations/services/organization.service";

export async function registerAction(input: unknown) {
  return runAction(async () => {
    const data = parseInput(registerSchema, input);
    await registerOrganization(data);
    await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirectTo: "/dashboard",
    });
    return null;
  });
}

export async function updateOrganizationAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(organizationUpdateSchema, input);
    const organization = await updateOrganization(actor, data);
    revalidatePath("/settings");
    return organization;
  });
}

export async function createUserAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(createUserSchema, input);
    const user = await createUser(actor, data);
    revalidatePath("/settings/users");
    revalidatePath("/staff");
    return user;
  });
}

export async function setUserStatusAction(userId: string, status: "active" | "inactive") {
  return runAction(async () => {
    const actor = await getActor();
    await setUserStatus(actor, userId, status);
    revalidatePath("/settings/users");
    revalidatePath("/staff");
    return null;
  });
}
