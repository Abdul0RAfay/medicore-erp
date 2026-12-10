"use server";

import { revalidatePath } from "next/cache";

import { getActor } from "@/lib/actor";
import { runAction } from "@/lib/errors";
import { parseInput } from "@/lib/parse";
import {
  appointmentSchema,
  availabilitySchema,
  statusSchema,
} from "@/modules/appointments/schemas/appointment.schema";
import {
  createAppointment,
  saveAvailability,
  updateAppointmentStatus,
} from "@/modules/appointments/services/appointment.service";

export async function createAppointmentAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(appointmentSchema, input);
    const appointment = await createAppointment(actor, data);
    revalidatePath("/appointments");
    revalidatePath("/dashboard");
    return appointment;
  });
}

export async function updateAppointmentStatusAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(statusSchema, input);
    await updateAppointmentStatus(actor, data.id, data.status);
    revalidatePath("/appointments");
    revalidatePath("/dashboard");
    return null;
  });
}

export async function saveAvailabilityAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(availabilitySchema, input);
    await saveAvailability(actor, data);
    revalidatePath("/appointments");
    return null;
  });
}
