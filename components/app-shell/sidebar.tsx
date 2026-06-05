"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChefHat,
  ClipboardList,
  LayoutDashboard,
  ShoppingCart,
  Sparkles,
  type LucideIcon,
  UtensilsCrossed,
  Wallet,
} from "lucide-react";

import { SidebarItem } from "@/components/app-shell/sidebar-item";

type SidebarNavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

type SidebarNavSection = {
  title: string;
  items: SidebarNavItem[];
};

export const sidebarNavigationSections: SidebarNavSection[] = [
  {
    title: "Operations",
    items: [
      { href: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/app/orders", label: "Orders", icon: ClipboardList },
      {
        href: "/app/smart-order-desk",
        label: "Smart Order Desk",
        icon: ShoppingCart,
      },
      { href: "/app/kds", label: "Kitchen / KDS", icon: ChefHat },
      { href: "/app/menu", label: "Menu", icon: UtensilsCrossed },
    ],
  },
  {
    title: "Growth",
    items: [
      { href: "/app/finance", label: "Finance", icon: Wallet },
      { href: "/app/ai", label: "AI", icon: Sparkles },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/app/dashboard") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <aside className="hidden border-border-subtle bg-surface/95 shadow-card backdrop-blur md:flex md:min-h-screen md:w-[5.5rem] md:flex-col md:border-e xl:w-72">
      <div className="border-border-subtle border-b px-4 py-5 xl:px-5">
        <Link
          href="/app/dashboard"
          className="group flex items-center justify-center gap-3 rounded-2xl border border-border-subtle bg-surface-soft px-3 py-3 text-text-primary shadow-soft transition-colors duration-fast hover:bg-primary-soft xl:justify-start"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-text-inverse shadow-soft transition-transform duration-fast group-hover:scale-105">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="hidden min-w-0 xl:block">
            <p className="truncate text-body font-semibold">RestoMind AI</p>
            <p className="truncate text-caption font-medium uppercase tracking-[0.1em] text-text-muted">
              Operations OS
            </p>
          </div>
        </Link>
      </div>

      <nav className="flex-1 space-y-7 overflow-y-auto px-3 py-5 xl:px-4">
        {sidebarNavigationSections.map((section) => (
          <div key={section.title} className="space-y-3">
            <p className="hidden px-3 text-caption font-medium uppercase tracking-[0.12em] text-text-muted xl:block">
              {section.title}
            </p>

            <div className="space-y-1.5">
              {section.items.map((item) => (
                <SidebarItem
                  key={item.href}
                  href={item.href}
                  icon={item.icon}
                  label={item.label}
                  active={isActive(item.href)}
                  collapsed
                />
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="hidden border-border-subtle border-t px-4 py-4 xl:block">
        <div className="rounded-2xl border border-border-subtle bg-surface-soft p-3">
          <p className="text-caption font-semibold uppercase tracking-[0.1em] text-text-muted">
            Operations Ready
          </p>
          <p className="mt-1 text-body-small text-text-secondary">
            Live workspace for daily restaurant control.
          </p>
        </div>
      </div>
    </aside>
  );
}
