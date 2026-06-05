"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { OrderMode } from "@/types/order";

type OrderModeToggleProps = {
  value: OrderMode;
  onValueChange: (value: OrderMode) => void;
};

const modeOptions: readonly { value: OrderMode; label: string }[] = [
  { value: "dine_in", label: "Dine-in" },
  { value: "takeaway", label: "Takeaway" },
  { value: "delivery", label: "Delivery" },
];

export function OrderModeToggle({ value, onValueChange }: OrderModeToggleProps) {
  return (
    <Tabs
      value={value}
      defaultValue={value}
      onValueChange={(nextValue) => onValueChange(nextValue as OrderMode)}
    >
      <TabsList className="grid w-full grid-cols-3 rounded-2xl bg-surface p-1 shadow-soft">
        {modeOptions.map((option) => (
          <TabsTrigger key={option.value} value={option.value}>
            {option.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
