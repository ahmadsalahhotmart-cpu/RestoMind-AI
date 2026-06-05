"use client";

import * as React from "react";
import { CheckCircle2, NotebookText, ReceiptText, ShoppingCart } from "lucide-react";

import { CartItemRow } from "@/components/smart-order-desk/cart-item-row";
import { OrderModeToggle } from "@/components/smart-order-desk/order-mode-toggle";
import { PaymentSummary } from "@/components/smart-order-desk/payment-summary";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { useOrderCartStore } from "@/stores/order-cart-store";

export function CartPanel() {
  const { toast } = useToast();
  const [capturedAt, setCapturedAt] = React.useState<string | null>(null);
  const {
    items,
    mode,
    tableNumber,
    customerNote,
    orderNote,
    discountAmount,
    taxAmount,
    deliveryFee,
    currency,
    subtotal,
    itemsCount,
    total,
    updateQuantity,
    removeItem,
    clearCart,
    setOrderMode,
    setTableNumber,
    setCustomerNote,
    setOrderNote,
    setDiscountAmount,
    setTaxAmount,
    setDeliveryFee,
  } = useOrderCartStore();

  function handleDemoSubmit() {
    const timeLabel = new Intl.DateTimeFormat("en-SA", {
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date());

    setCapturedAt(timeLabel);
    toast({
      title: "Order captured for operational review",
      description: "The order ticket and totals have been confirmed for kitchen handoff.",
      variant: "success",
    });
  }

  return (
    <div className="space-y-6 xl:sticky xl:top-7">
      <Card className="overflow-hidden rounded-2xl border-border-subtle bg-surface shadow-card">
        <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 border-b border-border-subtle bg-surface-soft/70">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-primary">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-soft shadow-soft">
                <ShoppingCart className="h-4 w-4" />
              </span>
              <span className="text-caption font-semibold uppercase tracking-[0.1em]">
                Current Order
              </span>
            </div>
            <CardTitle className="text-h3">Order Ticket</CardTitle>
            <p className="text-body-small text-text-secondary">
              {itemsCount} item{itemsCount === 1 ? "" : "s"} in the current order.
            </p>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={clearCart}
            disabled={items.length === 0}
          >
            Clear cart
          </Button>
        </CardHeader>

        <CardContent className="space-y-6 p-5">
          <section className="space-y-3 rounded-2xl border border-border-subtle bg-surface-soft p-4">
            <div className="space-y-1">
              <p className="text-body-small font-medium text-text-primary">Order Mode</p>
              <p className="text-caption text-text-secondary">
                Choose how this order will be fulfilled.
              </p>
            </div>
            <OrderModeToggle value={mode} onValueChange={setOrderMode} />
          </section>

          {mode === "dine_in" ? (
            <section className="space-y-2 rounded-2xl border border-border-subtle bg-surface-soft p-4">
              <label htmlFor="table-number" className="text-body-small font-medium text-text-primary">
                Table Number
              </label>
              <Input
                id="table-number"
                value={tableNumber}
                placeholder="Enter table number"
                onChange={(event) => setTableNumber(event.target.value)}
              />
            </section>
          ) : null}

          <section className="space-y-3 rounded-2xl border border-border-subtle bg-surface-soft p-4">
            <div className="flex items-center gap-2 text-text-primary">
              <NotebookText className="h-4 w-4 text-primary" />
              <p className="text-body-small font-medium">Notes</p>
            </div>

            <label className="space-y-2">
              <span className="text-caption font-medium text-text-secondary">
                Customer note
              </span>
              <Textarea
                value={customerNote}
                placeholder="Special requests, delivery instructions, or customer preferences..."
                onChange={(event) => setCustomerNote(event.target.value)}
                className="min-h-24"
              />
            </label>

            <label className="space-y-2">
              <span className="text-caption font-medium text-text-secondary">
                Order note
              </span>
              <Textarea
                value={orderNote}
                placeholder="Internal order note for cashier or kitchen handoff..."
                onChange={(event) => setOrderNote(event.target.value)}
                className="min-h-24"
              />
            </label>
          </section>

          <section className="space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="text-body-small font-semibold text-text-primary">Cart Items</p>
                <p className="text-caption text-text-secondary">
                  Update quantities or remove products before placing the order.
                </p>
              </div>
              <span className="rounded-pill bg-primary-soft px-2.5 py-1 text-caption font-semibold text-primary">
                {itemsCount} item{itemsCount === 1 ? "" : "s"}
              </span>
            </div>

            {items.length === 0 ? (
              <EmptyState
                icon={<ReceiptText className="h-6 w-6" />}
                title="Cart is empty"
                description="Select menu items to build an order ticket for dine-in, takeaway, or delivery."
                className="border-border-subtle bg-surface px-4 py-8 shadow-none"
              />
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <CartItemRow
                    key={item.id}
                    item={item}
                    currency={currency}
                    onQuantityChange={(quantity) => updateQuantity(item.id, quantity)}
                    onRemove={() => removeItem(item.id)}
                  />
                ))}
              </div>
            )}
          </section>
        </CardContent>
      </Card>

      <PaymentSummary
        currency={currency}
        subtotal={subtotal}
        discountAmount={discountAmount}
        taxAmount={taxAmount}
        deliveryFee={deliveryFee}
        total={total}
        onDiscountChange={setDiscountAmount}
        onTaxChange={setTaxAmount}
        onDeliveryFeeChange={setDeliveryFee}
      />

      <Card className="rounded-2xl border-border-subtle shadow-soft">
        <CardContent className="space-y-4 p-5">
          {capturedAt ? (
            <div className="flex items-start gap-3 rounded-2xl border border-accent-success/30 bg-accent-success-soft p-4 text-accent-success">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              <div className="space-y-1">
                <p className="text-body-small font-semibold text-text-primary">
                  Order ready for submission
                </p>
                <p className="text-caption text-text-secondary">
                  Captured at {capturedAt} for operational review.
                </p>
              </div>
            </div>
          ) : null}

          <Button
            type="button"
            size="lg"
            className="w-full"
            disabled={items.length === 0}
            onClick={handleDemoSubmit}
          >
            Place Order
          </Button>
          <p className="text-center text-caption text-text-secondary">
            Review totals and order details before submitting.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
