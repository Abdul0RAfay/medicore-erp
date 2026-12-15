"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  CalendarDays,
  FlaskConical,
  IdCard,
  Landmark,
  LayoutDashboard,
  Pill,
  Receipt,
  ScrollText,
  Shield,
  Users,
} from "lucide-react";

import type { NavIcon, NavSection } from "@/config/navigation";
import { cn } from "@/lib/utils";

const ICONS: Record<NavIcon, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Users,
  CalendarDays,
  FlaskConical,
  Pill,
  Receipt,
  IdCard,
  ScrollText,
  Building2,
  Shield,
  Landmark,
};

export function AppSidebar({
  sections,
  organization,
  onNavigate,
}: {
  sections: NavSection[];
  organization: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <Link href="/dashboard" onClick={onNavigate} className="block border-b border-sidebar-border px-5 py-5">
        <span className="font-display text-[1.7rem] leading-none tracking-tight">MediCore</span>
        <span className="mt-3 block h-px w-8 bg-copper" aria-hidden />
        <span className="mt-3 block truncate text-xs text-sidebar-foreground/65">{organization}</span>
      </Link>
      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5" aria-label="Application">
        {sections.map((section) => (
          <div key={section.title}>
            <p className="px-3 pb-2 text-[10px] font-medium tracking-[0.18em] text-sidebar-foreground/45 uppercase">
              {section.title}
            </p>
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = ICONS[item.icon];
                const active = item.exact
                  ? pathname === item.href
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative flex items-center gap-2.5 px-3 py-2 text-sm text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                        active && "bg-sidebar-accent text-sidebar-foreground",
                      )}
                    >
                      {active ? <span className="absolute top-1 bottom-1 left-0 w-0.5 bg-copper" aria-hidden /> : null}
                      <Icon className="size-4 opacity-80" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );
}
