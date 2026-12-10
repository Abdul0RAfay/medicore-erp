import Link from "next/link";
import { Suspense } from "react";

import { LoginForm } from "@/modules/auth/components/login-form";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-[#10242a] p-10 text-slate-100 lg:flex">
        <Link href="/" className="text-lg font-semibold">
          MediCore
        </Link>
        <div>
          <p className="text-3xl font-semibold tracking-tight">Care operations, scoped to one organization at a time.</p>
          <p className="mt-3 max-w-md text-sm text-slate-400">
            Sign in as any role to see the product the way that role actually works. Harborview is a second
            tenant so you can prove the data never crosses over.
          </p>
        </div>
        <p className="text-xs text-slate-500">Northbridge General Hospital · demo dataset</p>
      </div>
      <div className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <h1 className="text-2xl font-semibold">Sign in</h1>
          <p className="mt-1 mb-6 text-sm text-muted-foreground">
            New organization? <Link className="text-primary underline-offset-4 hover:underline" href="/register">Create one</Link>
          </p>
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
