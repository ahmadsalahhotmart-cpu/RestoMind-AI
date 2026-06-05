"use client";

import { ChevronDown, CircleUserRound } from "lucide-react";

export function UserMenu() {
  return (
    <button
      type="button"
      className="flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-3 py-2.5 text-body-small text-text-secondary shadow-soft duration-fast hover:bg-surface-soft hover:text-text-primary"
    >
      <CircleUserRound className="h-5 w-5" />
      <span className="hidden sm:inline">Workspace User</span>
      <ChevronDown className="h-4 w-4" />
    </button>
  );
}
