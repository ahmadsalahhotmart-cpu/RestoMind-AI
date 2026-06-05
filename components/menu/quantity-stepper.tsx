"use client";

import { Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";

type QuantityStepperProps = {
  value: number;
  onChange: (nextValue: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  className?: string;
  decrementLabel?: string;
  incrementLabel?: string;
};

function clamp(value: number, min: number, max?: number) {
  if (max === undefined) {
    return Math.max(value, min);
  }

  return Math.min(Math.max(value, min), max);
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max,
  step = 1,
  disabled = false,
  className,
  decrementLabel = "Decrease quantity",
  incrementLabel = "Increase quantity",
}: QuantityStepperProps) {
  const safeValue = Number.isFinite(value) ? value : min;
  const canDecrement = !disabled && safeValue > min;
  const canIncrement = !disabled && (max === undefined || safeValue < max);

  const handleDecrement = () => {
    if (!canDecrement) {
      return;
    }

    onChange(clamp(safeValue - step, min, max));
  };

  const handleIncrement = () => {
    if (!canIncrement) {
      return;
    }

    onChange(clamp(safeValue + step, min, max));
  };

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface-soft p-1",
        className
      )}
    >
      <Button
        type="button"
        size="icon"
        variant="outline"
        aria-label={decrementLabel}
        onClick={handleDecrement}
        disabled={!canDecrement}
        className="h-8 w-8 rounded-lg"
      >
        <Minus className="h-4 w-4" />
      </Button>

      <output
        aria-live="polite"
        className="min-w-7 text-center text-body-small font-semibold text-text-primary"
      >
        {safeValue}
      </output>

      <Button
        type="button"
        size="icon"
        variant="outline"
        aria-label={incrementLabel}
        onClick={handleIncrement}
        disabled={!canIncrement}
        className="h-8 w-8 rounded-lg"
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}
