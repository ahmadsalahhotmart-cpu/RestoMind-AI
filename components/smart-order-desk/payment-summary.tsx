"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatCurrency } from "@/lib/money/format-money";

type PaymentSummaryProps = {
  currency: string;
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  deliveryFee: number;
  total: number;
  onDiscountChange: (value: number) => void;
  onTaxChange: (value: number) => void;
  onDeliveryFeeChange: (value: number) => void;
};

function parseAmount(value: string) {
  const parsedValue = Number(value);

  return Number.isFinite(parsedValue) ? parsedValue : 0;
}

export function PaymentSummary({
  currency,
  subtotal,
  discountAmount,
  taxAmount,
  deliveryFee,
  total,
  onDiscountChange,
  onTaxChange,
  onDeliveryFeeChange,
}: PaymentSummaryProps) {
  return (
    <Card className="overflow-hidden rounded-2xl border-border-subtle shadow-soft">
      <CardHeader className="border-b border-border-subtle bg-surface-soft/70">
        <CardTitle>Payment Summary</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 p-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3 text-body-small">
            <span className="text-text-secondary">Subtotal</span>
            <span className="font-semibold text-text-primary">
              {formatCurrency(subtotal, { currency })}
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <label className="space-y-1.5">
              <span className="text-caption font-medium text-text-secondary">Discount</span>
              <Input
                type="number"
                min="0"
                value={discountAmount}
                onChange={(event) => onDiscountChange(parseAmount(event.target.value))}
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-caption font-medium text-text-secondary">Tax</span>
              <Input
                type="number"
                min="0"
                value={taxAmount}
                onChange={(event) => onTaxChange(parseAmount(event.target.value))}
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-caption font-medium text-text-secondary">Delivery Fee</span>
              <Input
                type="number"
                min="0"
                value={deliveryFee}
                onChange={(event) => onDeliveryFeeChange(parseAmount(event.target.value))}
              />
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-primary/20 bg-primary-soft p-4">
          <div className="flex items-center justify-between gap-3 text-title font-semibold">
            <span className="text-primary">Total</span>
            <span className="text-text-primary">{formatCurrency(total, { currency })}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
