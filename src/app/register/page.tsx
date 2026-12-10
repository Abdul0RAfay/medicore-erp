import Link from "next/link";

import { RegisterForm } from "@/modules/auth/components/register-form";

export const metadata = { title: "Create organization" };

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        <Link href="/" className="text-sm font-semibold">
          MediCore
        </Link>
        <h1 className="mt-4 text-2xl font-semibold">Open a new organization</h1>
        <p className="mt-1 mb-6 text-sm text-muted-foreground">
          You become the organization admin. Already have an account?{" "}
          <Link className="text-primary underline-offset-4 hover:underline" href="/login">
            Sign in
          </Link>
        </p>
        <div className="rounded-xl bg-card p-6 ring-1 ring-foreground/10">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
