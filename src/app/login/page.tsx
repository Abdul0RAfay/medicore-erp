import Link from "next/link";
import { Suspense } from "react";

import { AuthFrame } from "@/components/auth/auth-frame";
import { LoginForm } from "@/modules/auth/components/login-form";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <AuthFrame
      kicker="Sign in"
      title="The morning screen for your desk."
      lede="The board, the chart, the shelf, and the bill — limited to your organization and to the work your role is allowed to do."
    >
      <h1 className="text-4xl">Sign in</h1>
      <p className="mt-2 mb-8 text-sm text-muted-foreground">
        New organization?{" "}
        <Link className="text-ink underline decoration-copper underline-offset-4" href="/register">
          Create one
        </Link>
      </p>
      <Suspense>
        <LoginForm />
      </Suspense>
    </AuthFrame>
  );
}
