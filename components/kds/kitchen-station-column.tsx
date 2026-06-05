import type { ReactNode } from "react";
import { ChefHat } from "lucide-react";

import { KdsOrderCard } from "@/components/kds/kds-order-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/cn";
import type { KdsOrder } from "@/types/kds";

type KitchenStationColumnProps = {
  title: string;
  titleAr?: string;
  description?: string;
  orders: KdsOrder[];
  locale?: "en" | "ar";
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  renderOrder?: (order: KdsOrder) => ReactNode;
  className?: string;
};

export function KitchenStationColumn({
  title,
  titleAr,
  description,
  orders,
  locale = "en",
  loading = false,
  emptyTitle = "No active orders",
  emptyDescription = "New kitchen orders will appear here as they enter this station.",
  renderOrder,
  className,
}: KitchenStationColumnProps) {
  const displayTitle = locale === "ar" && titleAr ? titleAr : title;
  const delayedCount = orders.filter((order) => order.isDelayed || order.status === "delayed").length;

  return (
    <Card
      className={cn(
        "overflow-hidden rounded-2xl border-border-strong bg-surface-elevated shadow-card",
        delayedCount > 0 && "border-accent-danger/50 ring-1 ring-accent-danger/20",
        className
      )}
    >
      <CardHeader className="space-y-4 border-b border-border-strong bg-surface-soft/70 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-text-secondary">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-order-soft text-accent-order">
                <ChefHat className="h-4 w-4" />
              </span>
              <span className="text-caption font-semibold uppercase tracking-[0.1em]">
                Kitchen Station
              </span>
            </div>
            <CardTitle>{displayTitle}</CardTitle>
          </div>

          <div className="flex flex-col items-end gap-1">
            <span className="rounded-pill bg-surface px-3 py-1 text-caption font-semibold text-text-primary shadow-soft">
              {orders.length} queued
            </span>
            {delayedCount > 0 ? (
              <span className="rounded-pill bg-accent-danger-soft px-2.5 py-1 text-micro font-semibold text-accent-danger">
                {delayedCount} delayed
              </span>
            ) : null}
          </div>
        </div>

        {description ? <p className="text-body-small text-text-secondary">{description}</p> : null}
      </CardHeader>

      <CardContent className="space-y-4 p-5">
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={`kds-station-loading-${index}`} className="h-72 rounded-xl" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <EmptyState
            title={emptyTitle}
            description={emptyDescription}
            className="border-border-subtle bg-surface px-4 py-8"
          />
        ) : (
          <div className="space-y-4">
            {orders.map((order) =>
              renderOrder ? renderOrder(order) : <KdsOrderCard key={order.id} order={order} locale={locale} />
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
