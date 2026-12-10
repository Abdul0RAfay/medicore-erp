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
    <div className="flex h-full flex-col bg-[#10242a] text-slate-100">
      <div className="flex items-center gap-3 px-5 py-5">
        <div className="flex size-9 items-center justify-center rounded-xl bg-teal-400 font-semibold text-slate-950">
          M
        </div>
        <div>
          <p className="text-sm font-semibold tracking-tight">MediCore</p>
          <p className="max-w-[160px] truncate text-xs text-slate-400">{organization}</p>
        </div>
      </div>
      <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-6">
        {sections.map((section) => (
          <div key={section.title}>
            <p className="px-3 pb-2 text-[11px] font-medium tracking-[0.16em] text-slate-500 uppercase">
              {section.title}
            </p>
            <ul className="space-y-1">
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
                      className={cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white",
                        active && "bg-teal-400/15 text-teal-200",
                      )}
                    >
                      <Icon className="size-4" />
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
