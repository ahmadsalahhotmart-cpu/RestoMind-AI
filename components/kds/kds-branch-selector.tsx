"use client";

import { MapPin } from "lucide-react";

import { Select } from "@/components/ui/select";

type BranchOption = {
  value: string;
  label: string;
  labelAr?: string;
};

type KdsBranchSelectorProps = {
  options: BranchOption[];
  value: string;
  onValueChange: (value: string) => void;
  locale?: "en" | "ar";
  className?: string;
};

export function KdsBranchSelector({
  options,
  value,
  onValueChange,
  locale = "en",
  className,
}: KdsBranchSelectorProps) {
  return (
    <div className={className}>
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-order-soft text-accent-order shadow-soft">
          <MapPin className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <label
            htmlFor="kds-branch-selector"
            className="text-body-small font-semibold text-text-primary"
          >
            Branch Control
          </label>
          <p className="mt-1 max-w-md text-caption text-text-secondary">
            Switch kitchen context for station queues and alert widgets.
          </p>
        </div>
      </div>

      <div className="mt-4 max-w-sm">
        <Select
          id="kds-branch-selector"
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          className="h-12 rounded-2xl border-border-strong bg-surface text-body font-semibold shadow-soft"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {locale === "ar" && option.labelAr ? option.labelAr : option.label}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
}
