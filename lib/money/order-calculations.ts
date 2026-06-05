import type { CartLineItem } from "@/lib/utils/order-line-items";

export type CartSummary = {
  subtotal: number;
  itemsCount: number;
  discountAmount: number;
  taxAmount: number;
  deliveryFee: number;
  total: number;
};

export type CalculateCartSummaryInput = {
  items: CartLineItem[];
  discountAmount?: number;
  taxAmount?: number;
  deliveryFee?: number;
};

type CalculateCartTotalInput = {
  subtotal: number;
  discountAmount?: number;
  taxAmount?: number;
  deliveryFee?: number;
};

function normalizeAmount(value: number) {
  if (!Number.isFinite(value)) {
    return 0;
  }

  return Math.max(0, value);
}

export function calculateCartSubtotal(items: CartLineItem[]) {
  return items.reduce((total, item) => total + normalizeAmount(item.lineSubtotal), 0);
}

export function calculateCartItemsCount(items: CartLineItem[]) {
  return items.reduce((total, item) => {
    const quantity = Number.isFinite(item.quantity) ? Math.max(0, Math.floor(item.quantity)) : 0;

    return total + quantity;
  }, 0);
}

export function calculateCartTotal({
  subtotal,
  discountAmount = 0,
  taxAmount = 0,
  deliveryFee = 0,
}: CalculateCartTotalInput) {
  const safeSubtotal = normalizeAmount(subtotal);
  const safeDiscountAmount = normalizeAmount(discountAmount);
  const safeTaxAmount = normalizeAmount(taxAmount);
  const safeDeliveryFee = normalizeAmount(deliveryFee);

  return Math.max(0, safeSubtotal - safeDiscountAmount + safeTaxAmount + safeDeliveryFee);
}

export function calculateCartSummary({
  items,
  discountAmount = 0,
  taxAmount = 0,
  deliveryFee = 0,
}: CalculateCartSummaryInput): CartSummary {
  const subtotal = calculateCartSubtotal(items);
  const itemsCount = calculateCartItemsCount(items);
  const safeDiscountAmount = normalizeAmount(discountAmount);
  const safeTaxAmount = normalizeAmount(taxAmount);
  const safeDeliveryFee = normalizeAmount(deliveryFee);

  return {
    subtotal,
    itemsCount,
    discountAmount: safeDiscountAmount,
    taxAmount: safeTaxAmount,
    deliveryFee: safeDeliveryFee,
    total: calculateCartTotal({
      subtotal,
      discountAmount: safeDiscountAmount,
      taxAmount: safeTaxAmount,
      deliveryFee: safeDeliveryFee,
    }),
  };
}
