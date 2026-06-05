import { Eye, Flame, UtensilsCrossed } from "lucide-react";

import { KitchenTimer } from "@/components/kds/kitchen-timer";
import { OrderUrgencyBadge } from "@/components/kds/order-urgency-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";
import type { KdsOrder } from "@/types/kds";

type KdsOrderCardProps = {
  order: KdsOrder;
  locale?: "en" | "ar";
  showItems?: boolean;
  showStationSummary?: boolean;
  onStart?: (order: KdsOrder) => void;
  onMarkReady?: (order: KdsOrder) => void;
  onViewDetails?: (order: KdsOrder) => void;
  className?: string;
};

function getModeLabel(mode: KdsOrder["mode"], locale: "en" | "ar") {
  if (locale === "ar") {
    switch (mode) {
      case "dine_in":
        return "داخل الفرع";
      case "takeaway":
        return "استلام";
      default:
        return "توصيل";
    }
  }

  switch (mode) {
    case "dine_in":
      return "Dine-in";
    case "takeaway":
      return "Takeaway";
    default:
      return "Delivery";
  }
}

function getStatusClasses(order: KdsOrder) {
  if (order.isDelayed || order.status === "delayed") {
    return "border-accent-danger/50 bg-accent-danger-soft/40 before:bg-accent-danger ring-1 ring-accent-danger/20";
  }

  if (order.status === "preparing") {
    return "border-accent-warning/40 bg-accent-warning-soft/30 before:bg-accent-warning";
  }

  if (order.status === "ready") {
    return "border-accent-success/40 bg-accent-success-soft/30 before:bg-accent-success";
  }

  return "border-border-strong bg-surface-elevated before:bg-primary";
}

export function KdsOrderCard({
  order,
  locale = "en",
  showItems = true,
  showStationSummary = true,
  onStart,
  onMarkReady,
  onViewDetails,
  className,
}: KdsOrderCardProps) {
  const uniqueStations = [...new Set(order.items.map((item) => item.station))];

  return (
    <Card
      className={cn(
        "relative overflow-hidden rounded-2xl shadow-card before:absolute before:inset-y-5 before:start-0 before:w-1 before:rounded-e-pill",
        getStatusClasses(order),
        className
      )}
    >
      <CardHeader className="space-y-4 p-5 pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="text-h2 font-semibold tracking-[-0.03em]">
                {order.orderNumber}
              </CardTitle>
              <OrderUrgencyBadge
                priority={order.priority}
                status={order.status}
                isDelayed={order.isDelayed}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 text-body-small font-medium text-text-secondary">
              <span className="rounded-pill bg-surface px-2.5 py-1 shadow-soft">
                {getModeLabel(order.mode, locale)}
              </span>
              {order.tableNumber ? <span>Table {order.tableNumber}</span> : null}
              <span>{order.items.length} item{order.items.length === 1 ? "" : "s"}</span>
            </div>
          </div>

          <KitchenTimer
            elapsedMinutes={order.elapsedMinutes}
            estimatedReadyMinutes={order.estimatedReadyMinutes}
            isDelayed={order.isDelayed}
            size="sm"
          />
        </div>

        {showStationSummary ? (
          <div className="flex flex-wrap gap-2 text-caption font-medium text-text-secondary">
            {uniqueStations.map((station) => (
              <span
                key={`${order.id}-${station}`}
                className="rounded-pill border border-border-subtle bg-surface px-2.5 py-1 shadow-soft"
              >
                {station}
              </span>
            ))}
          </div>
        ) : null}
      </CardHeader>

      <CardContent className="space-y-4 p-5 pt-0">
        {showItems ? (
          <div className="space-y-3">
            {order.items.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-border-subtle bg-surface px-4 py-3 shadow-soft"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-title font-semibold text-text-primary">
                      {item.quantity}x {locale === "ar" ? item.nameAr : item.name}
                    </p>
                    <p className="text-body-small text-text-secondary">
                      {locale === "ar" ? item.name : item.nameAr}
                    </p>
                  </div>

                  <span className="rounded-pill bg-surface-soft px-2.5 py-1 text-caption font-medium text-text-secondary">
                    {item.station}
                  </span>
                </div>

                {item.notes ? (
                  <p className="mt-3 text-body-small font-medium text-accent-warning">
                    Note: {item.notes}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}

        <div className="grid gap-2 sm:grid-cols-3">
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => onViewDetails?.(order)}
            className="justify-center"
          >
            <Eye className="h-4 w-4" />
            View
          </Button>
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => onStart?.(order)}
            className="justify-center"
          >
            <Flame className="h-4 w-4" />
            Start Prep
          </Button>
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={() => onMarkReady?.(order)}
            className="justify-center"
          >
            <UtensilsCrossed className="h-4 w-4" />
            Mark Ready
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
