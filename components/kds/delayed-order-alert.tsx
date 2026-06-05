import { AlertTriangle } from "lucide-react";

import { KitchenTimer } from "@/components/kds/kitchen-timer";
import { OrderUrgencyBadge } from "@/components/kds/order-urgency-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/cn";
import type { KdsOrder } from "@/types/kds";

type DelayedOrderAlertProps = {
  orders: KdsOrder[];
  loading?: boolean;
  title?: string;
  description?: string;
  onReviewOrder?: (order: KdsOrder) => void;
  className?: string;
};

export function DelayedOrderAlert({
  orders,
  loading = false,
  title = "Delayed Orders",
  description = "Prioritize these orders to reduce kitchen bottlenecks and service delays.",
  onReviewOrder,
  className,
}: DelayedOrderAlertProps) {
  const delayedOrders = orders.filter((order) => order.isDelayed || order.status === "delayed");

  return (
    <Card className={cn("overflow-hidden rounded-2xl shadow-card", className)}>
      <CardHeader className="space-y-3 border-b border-accent-danger/20 bg-accent-danger-soft p-5">
        <div className="flex items-center gap-3 text-accent-danger">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface shadow-soft">
            <AlertTriangle className="h-5 w-5" />
          </span>
          <CardTitle>{title}</CardTitle>
        </div>
        <p className="text-body-small text-accent-danger">{description}</p>
      </CardHeader>

      <CardContent className="space-y-4 p-5">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 2 }).map((_, index) => (
              <Skeleton key={`delayed-order-${index}`} className="h-28 rounded-xl" />
            ))}
          </div>
        ) : delayedOrders.length === 0 ? (
          <EmptyState
            title="No delayed orders"
            description="Kitchen delay alerts will surface here when an order exceeds its target time." 
            className="border-0 bg-transparent px-0 py-6 shadow-none"
          />
        ) : (
          <div className="space-y-3">
            {delayedOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-accent-danger/30 bg-accent-danger-soft p-4 shadow-soft"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-title font-semibold text-text-primary">
                        {order.orderNumber}
                      </p>
                      <OrderUrgencyBadge
                        priority={order.priority}
                        status={order.status}
                        isDelayed={order.isDelayed}
                      />
                    </div>
                    <p className="text-body-small font-medium text-text-secondary">
                      {order.items.length} item{order.items.length === 1 ? "" : "s"}
                    </p>
                  </div>

                  <KitchenTimer
                    elapsedMinutes={order.elapsedMinutes}
                    estimatedReadyMinutes={order.estimatedReadyMinutes}
                    isDelayed
                    size="sm"
                  />
                </div>

                <div className="mt-4">
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={() => onReviewOrder?.(order)}
                  >
                    Review Order
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
