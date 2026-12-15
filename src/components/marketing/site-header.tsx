"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { Menu } from "lucide-react";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import { moreLinks, productLinks, solutionLinks } from "./content";
import { Wordmark } from "./wordmark";

const SIMPLE = [
  { href: "/customers", label: "Customers" },
  { href: "/pricing", label: "Pricing" },
  { href: "/security", label: "Security" },
];

type OpenMenu = "product" | "solutions" | "more" | null;

function itemCurrent(pathname: string, href: string) {
  const path = href.split("#")[0];
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menu, setMenu] = useState<{ path: string; open: OpenMenu }>({ path: pathname, open: null });
  const [mobileState, setMobileState] = useState({ path: pathname, open: false });
  const open = menu.path === pathname ? menu.open : null;
  const mobile = mobileState.path === pathname ? mobileState.open : false;
  const panelId = useId();

  function setOpen(next: OpenMenu) {
    setMenu({ path: pathname, open: next });
  }

  function setMobile(next: boolean) {
    setMobileState({ path: pathname, open: next });
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMenu((current) => ({ ...current, open: null }));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const menus = {
    product: { label: "Product", href: "/product", links: productLinks, aside: "Six desks, one organization." },
    solutions: { label: "Solutions", href: "/solutions", links: solutionLinks, aside: "Three kinds of building." },
    more: { label: "More", href: "/about", links: moreLinks, aside: "Journal, roles, and the fine print." },
  } as const;

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[4.25rem] w-full max-w-[1180px] items-center justify-between gap-4 px-5 md:px-8">
        <Wordmark />
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary">
          {(Object.keys(menus) as Array<keyof typeof menus>).map((key) => {
            const menu = menus[key];
            const expanded = open === key;
            const active =
              itemCurrent(pathname, menu.href) || menu.links.some((link) => itemCurrent(pathname, link.href));
            return (
              <button
                key={key}
                type="button"
                className={cn(
                  "text-sm text-muted-foreground hover:text-ink",
                  (expanded || active) && "text-ink",
                )}
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : key)}
              >
                {menu.label}
              </button>
            );
          })}
          {SIMPLE.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={itemCurrent(pathname, item.href) ? "page" : undefined}
              className={cn(
                "text-sm text-muted-foreground hover:text-ink",
                itemCurrent(pathname, item.href) && "text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button variant="ghost" asChild className="hidden h-9 px-3 sm:inline-flex">
            <Link href="/login">Sign in</Link>
          </Button>
          <Button asChild className="hidden h-9 bg-ink px-3 text-paper hover:bg-ink/90 sm:inline-flex">
            <Link href="/contact">Book a walkthrough</Link>
          </Button>
          <Sheet open={mobile} onOpenChange={setMobile}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="xl:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(100%,22rem)] overflow-y-auto bg-paper">
              <SheetHeader>
                <SheetTitle className="font-display text-2xl">Index</SheetTitle>
              </SheetHeader>
              <MobileGroup title="Product" href="/product" links={productLinks} onNavigate={() => setMobile(false)} />
              <MobileGroup title="Solutions" href="/solutions" links={solutionLinks} onNavigate={() => setMobile(false)} />
              <MobileGroup title="More" href="/about" links={moreLinks} onNavigate={() => setMobile(false)} />
              <ul className="grid gap-2 px-4 pb-4">
                {SIMPLE.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm" onClick={() => setMobile(false)}>
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/login" className="text-sm" onClick={() => setMobile(false)}>
                    Sign in
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-sm text-copper" onClick={() => setMobile(false)}>
                    Book a walkthrough
                  </Link>
                </li>
              </ul>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      {open ? (
        <div id={panelId} className="absolute inset-x-0 top-full hidden border-b border-rule bg-paper xl:block">
          <div className="mx-auto grid w-full max-w-[1180px] gap-8 px-8 py-8 md:grid-cols-[1fr_16rem]">
            <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {menus[open].links.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="group block" onClick={() => setOpen(null)}>
                    <span className="font-display text-xl tracking-tight group-hover:text-teal">{item.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{item.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="border-l border-rule pl-6">
              <p className="text-[0.72rem] tracking-[0.18em] text-copper uppercase">On this floor</p>
              <p className="mt-3 font-display text-2xl tracking-tight">{menus[open].aside}</p>
              <Link
                href={menus[open].href}
                className="mt-4 inline-block text-sm underline decoration-copper underline-offset-4"
                onClick={() => setOpen(null)}
              >
                {open === "product" ? "Product overview" : open === "solutions" ? "Solutions overview" : "About MediCore"}
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function MobileGroup({
  title,
  href,
  links,
  onNavigate,
}: {
  title: string;
  href: string;
  links: readonly { href: string; title: string; text: string }[];
  onNavigate: () => void;
}) {
  return (
    <div className="px-4 pb-4">
      <Link href={href} className="font-display text-xl" onClick={onNavigate}>
        {title}
      </Link>
      <ul className="mt-2 grid gap-2">
        {links.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-sm text-muted-foreground" onClick={onNavigate}>
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
