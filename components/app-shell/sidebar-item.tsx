"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils/cn";

type SidebarItemProps = {
  href: string;
  icon: LucideIcon;
  label: string;
  active?: boolean;
  collapsed?: boolean;
};

export function SidebarItem({
  href,
  icon: Icon,
  label,
  active = false,
  collapsed = false,
}: SidebarItemProps) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative flex items-center gap-3 overflow-hidden rounded-2xl border px-3 py-3 text-body-small font-medium transition-all duration-fast",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
        active
          ? "border-primary/10 bg-primary-soft text-primary shadow-soft before:absolute before:inset-y-3 before:start-0 before:w-1 before:rounded-e-pill before:bg-primary"
          : "border-transparent bg-transparent text-text-secondary hover:border-border-subtle hover:bg-surface-soft hover:text-text-primary",
        collapsed ? "justify-center xl:justify-start" : "justify-start"
      )}
    >
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-fast",
          active
            ? "bg-surface text-primary shadow-soft"
            : "bg-transparent text-inherit group-hover:bg-surface"
        )}
      >
        <Icon className="h-5 w-5" />
      </span>
      <span className={cn("truncate", collapsed ? "hidden xl:inline" : "inline")}>
        {label}
      </span>
    </Link>
  );
}
