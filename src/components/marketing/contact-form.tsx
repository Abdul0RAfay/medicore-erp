"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Field } from "@/components/shared/field";

const ROLES = ["Organization admin", "Physician", "Nursing lead", "Pharmacy", "Laboratory", "Revenue cycle", "Other"];
const BUILDINGS = ["Hospital", "Multi-specialty clinic", "Diagnostic lab", "Pharmacy"];

type Values = {
  name: string;
  email: string;
  organization: string;
  role: string;
  building: string;
  message: string;
};

const EMPTY: Values = {
  name: "",
  email: "",
  organization: "",
  role: "",
  building: "",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  function set<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!values.name.trim() || !values.organization.trim() || !values.role || !values.building) {
      setError("Name, organization, role, and the kind of building are required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      setError("Enter a work email we can reply to.");
      return;
    }
    if (values.message.trim().length < 12) {
      setError("Say which desk you want the walkthrough to start from.");
      return;
    }
    setError(null);
    const stamp = Date.now().toString().slice(-4);
    setReference(`MC-${stamp}`);
  }

  if (reference) {
    return (
      <div className="border border-rule bg-card px-5 py-8" role="status">
        <p className="text-[0.72rem] tracking-[0.18em] text-copper uppercase">Request {reference}</p>
        <h2 className="mt-3 font-display text-3xl tracking-tight">We have it, {values.name.split(" ")[0]}.</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          A reply goes to {values.email} within one business day. The walkthrough starts from the {values.building.toLowerCase()} desk you named
          {values.role ? ` — ${values.role.toLowerCase()}` : ""}. If the note needs a correction, send it again and keep the reference.
        </p>
        <button
          type="button"
          className="mt-6 text-sm underline decoration-copper underline-offset-4"
          onClick={() => {
            setReference(null);
            setValues(EMPTY);
          }}
        >
          Write another request
        </button>
      </div>
    );
  }

  return (
    <form className="grid gap-4" onSubmit={submit} noValidate>
      {error ? (
        <p className="border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" htmlFor="name">
          <Input id="name" className="h-10" autoComplete="name" value={values.name} onChange={(event) => set("name", event.target.value)} required />
        </Field>
        <Field label="Work email" htmlFor="email">
          <Input id="email" type="email" className="h-10" autoComplete="email" value={values.email} onChange={(event) => set("email", event.target.value)} required />
        </Field>
      </div>
      <Field label="Organization" htmlFor="organization">
        <Input id="organization" className="h-10" autoComplete="organization" value={values.organization} onChange={(event) => set("organization", event.target.value)} required />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your role">
          <Select value={values.role || undefined} onValueChange={(value) => set("role", value)}>
            <SelectTrigger className="h-10 w-full">
              <SelectValue placeholder="Select a role" />
            </SelectTrigger>
            <SelectContent>
              {ROLES.map((role) => (
                <SelectItem key={role} value={role}>
                  {role}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="Building">
          <Select value={values.building || undefined} onValueChange={(value) => set("building", value)}>
            <SelectTrigger className="h-10 w-full">
              <SelectValue placeholder="Hospital, clinic, lab, pharmacy" />
            </SelectTrigger>
            <SelectContent>
              {BUILDINGS.map((building) => (
                <SelectItem key={building} value={building}>
                  {building}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>
      <Field label="Where should the walkthrough start?" htmlFor="message">
        <Textarea
          id="message"
          className="min-h-32"
          value={values.message}
          onChange={(event) => set("message", event.target.value)}
          placeholder="The night roster, the discharge bill, the bench queue, the shelf…"
          required
        />
      </Field>
      <Button type="submit" className="h-11 bg-ink text-paper hover:bg-ink/90">
        Request the walkthrough
      </Button>
    </form>
  );
}
