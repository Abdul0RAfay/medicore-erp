"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast } from "sonner";

import { safeCallbackUrl } from "@/lib/text";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/shared/field";

const ERRORS: Record<string, string> = {
  inactive: "This account is inactive.",
  suspended: "This organization is suspended.",
};

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);
  const presetError = params.get("error");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setPending(false);
    if (result?.error) {
      toast.error("Those credentials were not accepted.");
      return;
    }
    router.push(safeCallbackUrl(params.get("callbackUrl")));
    router.refresh();
  }

  return (
    <form className="space-y-4" onSubmit={(event) => void submit(event)}>
      {presetError && ERRORS[presetError] ? (
        <p className="border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive" role="alert">
          {ERRORS[presetError]}
        </p>
      ) : null}
      <Field label="Email" htmlFor="email">
        <Input
          id="email"
          type="email"
          autoComplete="username"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          className="h-10"
        />
      </Field>
      <Field label="Password" htmlFor="password">
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          className="h-10"
        />
      </Field>
      <Button type="submit" className="h-11 w-full bg-ink text-paper hover:bg-ink/90" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
