"use client";

import { Trash2 } from "lucide-react";

import { AvailabilityLabel } from "@/components/menu/availability-label";
import { QuantityStepper } from "@/components/menu/quantity-stepper";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/money/format-money";
import type { CartLineItem } from "@/lib/utils/order-line-items";

type CartItemRowProps = {
  item: CartLineItem;
  currency: string;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
};

export function CartItemRow({
  item,
  currency,
  onQuantityChange,
  onRemove,
}: CartItemRowProps) {
  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-4 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="space-y-1">
            <p className="text-body font-semibold text-text-primary">{item.name}</p>
            <p className="text-body-small text-text-secondary">{item.nameAr}</p>
          </div>

          <AvailabilityLabel
            stockStatus={item.stockStatus}
            isAvailable={item.isAvailable}
          />

          {item.modifiers.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {item.modifiers.map((modifier) => (
                <span
                  key={`${item.id}-${modifier.id}`}
                  className="rounded-pill bg-surface px-2.5 py-1 text-caption text-text-secondary"
                >
                  {modifier.name}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onRemove}
          className="px-2 text-text-secondary"
        >
          <Trash2 className="h-4 w-4" />
          <span className="sr-only">Remove item</span>
        </Button>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <QuantityStepper value={item.quantity} onChange={onQuantityChange} />

        <div className="rounded-xl bg-surface-soft px-3 py-2 text-end">
          <p className="text-caption text-text-secondary">Line total</p>
          <p className="text-body font-semibold text-text-primary">
            {formatCurrency(item.lineSubtotal, { currency })}
          </p>
        </div>
      </div>
    </div>
  );
}
