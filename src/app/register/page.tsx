import Link from "next/link";

import { AuthFrame } from "@/components/auth/auth-frame";
import { RegisterForm } from "@/modules/auth/components/register-form";

export const metadata = { title: "Create an organization" };

export default function RegisterPage() {
  return (
    <AuthFrame
      kicker="New organization"
      title="Open the tenant. You are its admin."
      lede="A clinic or a hospital, with its own patients, stock, and invoices. You invite the desks after the organization exists."
    >
      <h1 className="text-4xl">Create an organization</h1>
      <p className="mt-2 mb-8 text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link className="text-ink underline decoration-copper underline-offset-4" href="/login">
          Sign in
        </Link>
      </p>
      <RegisterForm />
    </AuthFrame>
  );
}
