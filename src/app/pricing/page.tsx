import { PricingGrid } from "@/components/marketing/pricing-grid";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";

export const metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <div>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-sm font-medium tracking-[0.16em] text-primary uppercase">Pricing</p>
        <h1 className="mt-2 max-w-2xl text-4xl font-semibold tracking-tight">
          Simple tiers for a clinic, a hospital, or a group.
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          These numbers are placeholders for the portfolio pitch. Every plan runs the same MediCore
          codebase, isolated by organization.
        </p>
        <div className="mt-10">
          <PricingGrid />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
