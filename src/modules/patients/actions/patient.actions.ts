"use server";

import { revalidatePath } from "next/cache";

import { getActor } from "@/lib/actor";
import { runAction } from "@/lib/errors";
import { parseInput } from "@/lib/parse";
import {
  allergySchema,
  historySchema,
  noteSchema,
  patientSchema,
  prescriptionSchema,
  vitalSchema,
} from "@/modules/patients/schemas/patient.schema";
import {
  addAllergy,
  addHistory,
  addNote,
  addPrescription,
  addVital,
  createPatient,
  updatePatient,
} from "@/modules/patients/services/patient.service";

export async function createPatientAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(patientSchema, input);
    const patient = await createPatient(actor, data);
    revalidatePath("/patients");
    return patient;
  });
}

export async function updatePatientAction(patientId: string, input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(patientSchema, input);
    const patient = await updatePatient(actor, patientId, data);
    revalidatePath(`/patients/${patientId}`);
    revalidatePath("/patients");
    return patient;
  });
}

export async function addAllergyAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(allergySchema, input);
    await addAllergy(actor, data);
    revalidatePath(`/patients/${data.patientId}`);
    return null;
  });
}

export async function addHistoryAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(historySchema, input);
    await addHistory(actor, data);
    revalidatePath(`/patients/${data.patientId}`);
    return null;
  });
}

export async function addVitalAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(vitalSchema, input);
    await addVital(actor, data);
    revalidatePath(`/patients/${data.patientId}`);
    return null;
  });
}

export async function addNoteAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(noteSchema, input);
    await addNote(actor, data);
    revalidatePath(`/patients/${data.patientId}`);
    return null;
  });
}

export async function addPrescriptionAction(input: unknown) {
  return runAction(async () => {
    const actor = await getActor();
    const data = parseInput(prescriptionSchema, input);
    await addPrescription(actor, data);
    revalidatePath(`/patients/${data.patientId}`);
    revalidatePath("/pharmacy");
    return null;
  });
}
