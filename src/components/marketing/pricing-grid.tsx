import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const TIERS = [
  {
    name: "Starter clinic",
    price: "$149",
    detail: "per site / month",
    points: ["1 location", "Up to 15 staff", "Patients, schedule, billing", "Email support"],
  },
  {
    name: "Hospital",
    price: "$490",
    detail: "per site / month",
    points: ["Departments and roster", "Pharmacy and laboratory", "Insurance claims", "Role-based audit log"],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    detail: "multi-site groups",
    points: ["Multiple organizations", "Dedicated onboarding", "Custom workflows", "Security review"],
  },
];

export function PricingGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {TIERS.map((tier) => (
        <Card key={tier.name} className={tier.featured ? "ring-2 ring-primary" : undefined}>
          <CardHeader>
            <CardDescription>{tier.featured ? "Most clinics start here" : "Placeholder tier"}</CardDescription>
            <CardTitle className="text-xl">{tier.name}</CardTitle>
            <p className="text-3xl font-semibold tracking-tight">{tier.price}</p>
            <p className="text-sm text-muted-foreground">{tier.detail}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2 text-sm">
              {tier.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Button asChild className="w-full" variant={tier.featured ? "default" : "outline"}>
              <Link href="/register">Create organization</Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
