import { CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/cn";
import type { KdsOrder } from "@/types/kds";

type ReadyOrderListProps = {
  orders: KdsOrder[];
  loading?: boolean;
  title?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  onComplete?: (order: KdsOrder) => void;
  className?: string;
};

export function ReadyOrderList({
  orders,
  loading = false,
  title = "Ready Orders",
  emptyTitle = "No ready orders",
  emptyDescription = "Completed kitchen orders will appear here when ready for handoff.",
  onComplete,
  className,
}: ReadyOrderListProps) {
  const readyOrders = orders.filter((order) => order.status === "ready");

  return (
    <Card className={cn("overflow-hidden rounded-2xl shadow-soft", className)}>
      <CardHeader className="space-y-3 border-b border-accent-success/20 bg-accent-success-soft p-5">
        <div className="flex items-center gap-3 text-accent-success">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface shadow-soft">
            <CheckCircle2 className="h-5 w-5" />
          </span>
          <CardTitle>{title}</CardTitle>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 p-5 pt-0">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={`ready-order-${index}`} className="h-24 rounded-xl" />
            ))}
          </div>
        ) : readyOrders.length === 0 ? (
          <EmptyState
            title={emptyTitle}
            description={emptyDescription}
            className="border-0 bg-transparent px-0 py-6 shadow-none"
          />
        ) : (
          <div className="space-y-3">
            {readyOrders.map((order) => (
              <div
                key={order.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-accent-success/30 bg-accent-success-soft p-4 shadow-soft"
              >
                <div className="space-y-1">
                  <p className="text-title font-semibold text-text-primary">{order.orderNumber}</p>
                  <p className="text-body-small text-text-secondary">
                    {order.mode === "dine_in" && order.tableNumber
                      ? `Table ${order.tableNumber}`
                      : order.mode === "takeaway"
                        ? "Takeaway"
                        : "Delivery"}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-body-small font-medium text-text-secondary">
                    {order.items.length} item{order.items.length === 1 ? "" : "s"}
                  </span>
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    onClick={() => onComplete?.(order)}
                  >
                    Handoff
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
