"use client";

import { useState } from "react";
import { Menu, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

import type { NavSection } from "@/config/navigation";
import { ROLE_LABELS, type Role } from "@/config/rbac";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { initials } from "@/lib/text";

export function AppHeader({
  name,
  email,
  role,
  organization,
  sections,
}: {
  name: string;
  email: string;
  role: Role;
  organization: string;
  sections: NavSection[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-rule bg-background/90 px-4 backdrop-blur-sm lg:px-8">
      <div className="flex items-center gap-3">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open navigation">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72 bg-sidebar p-0 text-sidebar-foreground">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <AppSidebar sections={sections} organization={organization} onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
        <div className="hidden sm:block">
          <p className="font-display text-lg leading-none tracking-tight">{organization}</p>
          <p className="mt-1 text-[10px] tracking-[0.16em] text-muted-foreground uppercase">Operations</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-10 gap-2 px-2">
              <Avatar className="size-8 rounded-sm after:rounded-sm">
                <AvatarFallback className="rounded-sm bg-ink text-[11px] text-paper">{initials(name)}</AvatarFallback>
              </Avatar>
              <span className="hidden text-left sm:block">
                <span className="block text-sm leading-none font-medium">{name}</span>
                <span className="text-[11px] tracking-wide text-muted-foreground uppercase">{ROLE_LABELS[role]}</span>
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60">
            <DropdownMenuLabel>
              <span className="block">{name}</span>
              <span className="block text-xs font-normal text-muted-foreground">{email}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="px-2 py-1.5 text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
              {ROLE_LABELS[role]}
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={() => {
                void signOut({ callbackUrl: "/" });
              }}
            >
              <LogOut />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
