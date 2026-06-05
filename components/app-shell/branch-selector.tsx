"use client";

import { ChevronDown, Store } from "lucide-react";

export function BranchSelector() {
  return (
    <button
      type="button"
      className="flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-3 py-2.5 text-body-small text-text-secondary shadow-soft duration-fast hover:bg-surface-soft hover:text-text-primary"
    >
      <Store className="h-4 w-4" />
      <span>Select Branch</span>
      <ChevronDown className="h-4 w-4" />
    </button>
  );
}
