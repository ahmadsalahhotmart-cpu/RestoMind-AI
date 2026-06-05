"use client";

import { SlidersHorizontal } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

type ModifierTriggerProps = {
  onClick?: () => void;
  disabled?: boolean;
  count?: number;
  required?: boolean;
  label?: string;
  className?: string;
};

export function ModifierTrigger({
  onClick,
  disabled = false,
  count,
  required = false,
  label = "Modifiers",
  className,
}: ModifierTriggerProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={onClick}
      disabled={disabled}
      className={cn("h-9 justify-start rounded-lg px-2 text-text-secondary", className)}
    >
      <SlidersHorizontal className="h-4 w-4" />
      <span>{label}</span>
      {required ? <Badge variant="warning">Required</Badge> : null}
      {count !== undefined && count > 0 ? (
        <Badge variant="secondary">{count}</Badge>
      ) : null}
    </Button>
  );
}
