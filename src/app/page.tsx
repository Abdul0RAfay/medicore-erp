import Link from "next/link";
import {
  CalendarDays,
  FlaskConical,
  IdCard,
  Pill,
  Receipt,
  ScrollText,
  Shield,
  Users,
} from "lucide-react";

import { PricingGrid } from "@/components/marketing/pricing-grid";
import { SiteFooter, SiteHeader } from "@/components/marketing/site-header";
import { Button } from "@/components/ui/button";

const MODULES = [
  { icon: Users, title: "Patients & EMR", copy: "Demographics, allergies, history, vitals, notes, and prescriptions on one chart." },
  { icon: CalendarDays, title: "Scheduling", copy: "Doctor availability, a week calendar, and appointment statuses from check-in to complete." },
  { icon: Receipt, title: "Billing & claims", copy: "Invoices, payments, and insurance claim status without leaving the patient story." },
  { icon: Pill, title: "Pharmacy", copy: "Catalog, suppliers, low-stock alerts, and dispensing tied to live prescriptions." },
  { icon: FlaskConical, title: "Laboratory", copy: "Test catalog, orders, and structured result entry for the care team." },
  { icon: IdCard, title: "Staff & roster", copy: "Departments, a staff directory, and a weekly shift roster." },
  { icon: Shield, title: "Roles that match the floor", copy: "Eight clinical and operational roles, with navigation and actions filtered to each." },
  { icon: ScrollText, title: "Audit trail", copy: "Key clinical and financial actions recorded against the signed-in user." },
];

export default function HomePage() {
  return (
    <div>
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden border-b">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,var(--color-primary)_0,transparent_36%)] opacity-15" />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
            <div>
              <p className="text-sm font-medium tracking-[0.16em] text-primary uppercase">Healthcare ERP</p>
              <h1 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                The operating system for clinics and hospitals.
              </h1>
              <p className="mt-4 max-w-xl text-lg text-muted-foreground">
                MediCore keeps every tenant&apos;s patients, schedule, revenue, pharmacy, and lab on one
                multi-tenant platform. Built to demo, deploy on Vercel, and extend for the next client.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link href="/login">Open the live demo</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/register">Create an organization</Link>
                </Button>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                One login per role. Every query is scoped to the signed-in organization.
              </p>
            </div>
            <div className="rounded-2xl bg-card p-4 shadow-xl ring-1 ring-foreground/10">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-medium">Northbridge General · Today</p>
                <span className="rounded-full bg-primary/10 px-2 py-1 text-xs text-primary">Org Admin</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ["Active patients", "1,284"],
                  ["Appointments", "46"],
                  ["Collected", "$86.4k"],
                  ["Low stock", "4"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-xl bg-muted/70 p-4">
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="mt-1 text-2xl font-semibold">{value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 h-28 rounded-xl bg-linear-to-r from-primary/80 via-teal-400 to-emerald-300" />
            </div>
          </div>
        </section>

        <section id="product" className="mx-auto max-w-6xl px-4 py-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">Designed for the people who run the floor</h2>
            <p className="mt-3 text-muted-foreground">
              Doctors see their day. Pharmacists see what can actually be dispensed. Accountants see what is
              still outstanding. Admins see the whole organization, and a super admin can see every tenant.
            </p>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {["Reception", "Nursing", "Pharmacy", "Laboratory", "Finance", "Administration"].map((item) => (
              <div key={item} className="rounded-xl border bg-card px-4 py-3 text-sm font-medium">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section id="modules" className="border-y bg-muted/40">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <h2 className="text-3xl font-semibold tracking-tight">Eight modules, one chart of accounts for care</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {MODULES.map((module) => (
                <article key={module.title} className="rounded-xl bg-card p-5 ring-1 ring-foreground/10">
                  <module.icon className="size-5 text-primary" />
                  <h3 className="mt-3 font-medium">{module.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{module.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16" id="pricing">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight">Pricing placeholders</h2>
            <p className="mt-3 text-muted-foreground">
              Tiers are illustrative for the pitch. The product itself is multi-tenant from the first organization.
            </p>
          </div>
          <PricingGrid />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
