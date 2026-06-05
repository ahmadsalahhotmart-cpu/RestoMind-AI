"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChefHat,
  LayoutDashboard,
  Sparkles,
  ClipboardList,
  ShoppingCart,
} from "lucide-react";

import { cn } from "@/lib/utils/cn";

const mobileNavigationItems = [
  { href: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/orders", label: "Orders", icon: ClipboardList },
  { href: "/app/smart-order-desk", label: "Order Desk", icon: ShoppingCart },
  { href: "/app/kds", label: "KDS", icon: ChefHat },
  { href: "/app/ai", label: "AI", icon: Sparkles },
] as const;

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-3 bottom-3 z-40 rounded-2xl border border-border-subtle bg-surface/95 p-1.5 shadow-popover backdrop-blur md:hidden">
      <div className="grid grid-cols-5 gap-1">
        {mobileNavigationItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative flex min-w-0 flex-col items-center gap-1 rounded-xl px-1.5 py-2 text-micro font-semibold transition-colors duration-fast",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                active
                  ? "bg-primary-soft text-primary shadow-soft"
                  : "text-text-secondary hover:bg-surface-soft hover:text-text-primary"
              )}
            >
              {active ? (
                <span className="absolute inset-x-4 -top-1 h-1 rounded-pill bg-primary" />
              ) : null}
              <span
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-lg transition-colors duration-fast",
                  active ? "bg-surface text-primary" : "bg-transparent"
                )}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="max-w-full truncate">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
