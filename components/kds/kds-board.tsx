import { ChefHat } from "lucide-react";

import { KitchenStationColumn } from "@/components/kds/kitchen-station-column";
import { KdsOrderCard } from "@/components/kds/kds-order-card";
import { EmptyState } from "@/components/ui/empty-state";
import type { KdsOrder, KitchenStation } from "@/types/kds";

type KdsBoardProps = {
  stations: KitchenStation[];
  orders: KdsOrder[];
  locale?: "en" | "ar";
  onStart?: (order: KdsOrder) => void;
  onMarkReady?: (order: KdsOrder) => void;
  onViewDetails?: (order: KdsOrder) => void;
};

function buildStationOrders(orders: KdsOrder[], stationCode: string) {
  return orders
    .filter((order) => order.status !== "ready")
    .filter((order) => order.items.some((item) => item.station === stationCode))
    .map((order) => ({
      ...order,
      items: order.items.filter((item) => item.station === stationCode),
    }));
}

export function KdsBoard({
  stations,
  orders,
  locale = "en",
  onStart,
  onMarkReady,
  onViewDetails,
}: KdsBoardProps) {
  const activeStations = stations.filter((station) => station.isActive);
  const activeOrders = orders.filter((order) => order.status !== "ready");

  if (activeStations.length === 0) {
    return (
      <EmptyState
        title="No kitchen stations"
        description="Active kitchen stations will appear here once branch station data is available."
      />
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-order-soft text-accent-order shadow-soft">
            <ChefHat className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-title font-semibold text-text-primary">Active Kitchen Board</h2>
            <p className="text-body-small text-text-secondary">
              Station-level queue view for active kitchen production.
            </p>
          </div>
        </div>
        <div className="rounded-pill border border-border-subtle bg-surface px-3 py-1.5 text-caption font-semibold uppercase tracking-[0.1em] text-text-muted shadow-soft">
          {activeOrders.length} active
        </div>
      </div>

      {activeOrders.length === 0 ? (
        <EmptyState
          title="No active kitchen orders"
          description="New or preparing orders will appear in station columns once they enter the KDS queue."
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
          {activeStations.map((station) => {
            const stationOrders = buildStationOrders(activeOrders, station.code);

            return (
              <KitchenStationColumn
                key={station.id}
                title={station.name}
                titleAr={station.nameAr}
                orders={stationOrders}
                locale={locale}
                renderOrder={(order) => (
                  <KdsOrderCard
                    key={order.id}
                    order={order}
                    locale={locale}
                    onStart={onStart}
                    onMarkReady={onMarkReady}
                    onViewDetails={onViewDetails}
                  />
                )}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
