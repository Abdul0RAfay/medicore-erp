"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast } from "sonner";

import { DEMO_ACCOUNTS, DEMO_PASSWORD } from "@/config/demo";
import { ROLE_LABELS } from "@/config/rbac";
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
  const [email, setEmail] = useState("admin@northbridge.demo");
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [pending, setPending] = useState(false);
  const presetError = params.get("error");

  async function submit(nextEmail = email, nextPassword = password) {
    setPending(true);
    const result = await signIn("credentials", {
      email: nextEmail,
      password: nextPassword,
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
    <div className="space-y-6">
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          void submit();
        }}
      >
        {presetError && ERRORS[presetError] ? (
          <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{ERRORS[presetError]}</p>
        ) : null}
        <Field label="Email" htmlFor="email">
          <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required className="h-9" />
        </Field>
        <Field label="Password" htmlFor="password">
          <Input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required className="h-9" />
        </Field>
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </Button>
      </form>
      <div>
        <p className="mb-2 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">Demo logins</p>
        <div className="grid gap-2">
          {DEMO_ACCOUNTS.map((account) => (
            <button
              key={account.email}
              type="button"
              className="flex items-center justify-between rounded-lg border px-3 py-2 text-left text-sm hover:bg-muted"
              onClick={() => {
                setEmail(account.email);
                setPassword(DEMO_PASSWORD);
                void submit(account.email, DEMO_PASSWORD);
              }}
            >
              <span>
                <span className="block font-medium">{account.name}</span>
                <span className="text-xs text-muted-foreground">{account.organization}</span>
              </span>
              <span className="text-xs text-primary">{ROLE_LABELS[account.role]}</span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Shared demo password: {DEMO_PASSWORD}</p>
      </div>
    </div>
  );
}
