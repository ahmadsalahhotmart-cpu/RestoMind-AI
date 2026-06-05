"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { MoreHorizontal } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown";
import { IconButton } from "@/components/ui/icon-button";
import { cn } from "@/lib/utils/cn";

export type RowActionItem = {
  label: string;
  onSelect?: () => void;
  href?: string;
  icon?: ReactNode;
  disabled?: boolean;
  destructive?: boolean;
};

type RowActionsMenuProps = {
  items: RowActionItem[];
  label?: string;
  align?: "start" | "end";
};

export function RowActionsMenu({
  items,
  label = "Row actions",
  align = "end",
}: RowActionsMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <span>
          <IconButton
            icon={MoreHorizontal}
            label={label}
            variant="ghost"
            size="icon"
          />
        </span>
      </DropdownMenuTrigger>

      <DropdownMenuContent align={align} className="min-w-44">
        <DropdownMenuLabel>{label}</DropdownMenuLabel>
        <DropdownMenuSeparator />

        {items.map((item) =>
          item.href ? (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-body-small text-text-primary transition-colors duration-fast hover:bg-surface-soft",
                item.disabled && "pointer-events-none opacity-50",
                item.destructive && "text-accent-danger"
              )}
            >
              {item.icon ? <span className="shrink-0">{item.icon}</span> : null}
              <span>{item.label}</span>
            </Link>
          ) : (
            <DropdownMenuItem
              key={item.label}
              disabled={item.disabled}
              className={cn(item.destructive && "text-accent-danger")}
              onClick={item.onSelect}
            >
              {item.icon ? <span className="shrink-0">{item.icon}</span> : null}
              <span>{item.label}</span>
            </DropdownMenuItem>
          )
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
