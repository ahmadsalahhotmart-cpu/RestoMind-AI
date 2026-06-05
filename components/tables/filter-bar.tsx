import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type FilterBarProps = {
  children: ReactNode;
  className?: string;
};

export function FilterBar({ children, className }: FilterBarProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 rounded-2xl border border-border-subtle bg-surface-soft p-2 shadow-soft",
        className
      )}
    >
      {children}
    </div>
  );
}
