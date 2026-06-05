import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { StatusBadge } from "@/components/tables/status-badge";
import { formatCurrency } from "@/lib/money/format-money";
import type { Order } from "@/types/order";

type PaymentSummaryCardProps = {
  order: Order;
  loading?: boolean;
};

export function PaymentSummaryCard({
  order,
  loading = false,
}: PaymentSummaryCardProps) {
  const rows = [
    { label: "Subtotal", value: order.subtotal },
    { label: "Discount", value: -order.discountTotal },
    { label: "Tax", value: order.taxTotal },
    { label: "Delivery Fee", value: order.deliveryFee },
  ];

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <CardTitle>Payment Summary</CardTitle>
        {loading ? (
          <Skeleton className="h-6 w-20 rounded-lg" />
        ) : (
          <StatusBadge label={order.paymentStatus} tone={order.paymentStatus === "paid" ? "success" : "warning"} />
        )}
      </CardHeader>

      <CardContent className="space-y-4 pt-0">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} className="h-6 rounded-lg" />
            ))}
          </div>
        ) : (
          <>
            <div className="space-y-3">
              {rows.map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-3 text-body text-text-secondary">
                  <span>{row.label}</span>
                  <span className="font-medium text-text-primary">
                    {formatCurrency(row.value, {
                      currency: order.currency,
                      maximumFractionDigits: 1,
                    })}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-border-subtle pt-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-body font-medium text-text-primary">Total</span>
                <span className="text-title font-semibold text-text-primary">
                  {formatCurrency(order.total, {
                    currency: order.currency,
                    maximumFractionDigits: 1,
                  })}
                </span>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
