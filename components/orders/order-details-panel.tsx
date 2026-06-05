import { Building2, Clock3, MapPin, UserRound } from "lucide-react";

import { OrderModeBadge } from "@/components/orders/order-mode-badge";
import { OrderSourceBadge } from "@/components/orders/order-source-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDateTime } from "@/lib/dates/format-date";
import type { Branch } from "@/types/branch";
import type { Customer } from "@/types/customer";
import type { Order } from "@/types/order";

type OrderDetailsPanelProps = {
  order: Order;
  customer: Customer | null;
  branch: Branch | null;
  loading?: boolean;
};

export function OrderDetailsPanel({
  order,
  customer,
  branch,
  loading = false,
}: OrderDetailsPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Operational Details</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4 pt-0">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-20 rounded-xl" />
            ))}
          </div>
        ) : (
          <>
            <div className="grid gap-3 lg:grid-cols-2">
              <div className="rounded-xl border border-border-subtle bg-surface-soft p-4">
                <div className="mb-3 flex items-center gap-2 text-text-secondary">
                  <UserRound className="h-4 w-4" />
                  <span className="text-caption uppercase tracking-[0.08em]">Customer</span>
                </div>
                <p className="text-body font-medium text-text-primary">{order.customerName}</p>
                <p className="text-body-small text-text-secondary">{order.customerNameAr}</p>
                {customer ? (
                  <div className="mt-3 space-y-1 text-body-small text-text-secondary">
                    <p>{customer.phone}</p>
                    <p>{customer.email}</p>
                    <p>
                      {customer.city} · {customer.area}
                    </p>
                  </div>
                ) : (
                  <p className="mt-3 text-body-small text-text-secondary">
                    Walk-in order with no saved customer profile.
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-border-subtle bg-surface-soft p-4">
                <div className="mb-3 flex items-center gap-2 text-text-secondary">
                  <Building2 className="h-4 w-4" />
                  <span className="text-caption uppercase tracking-[0.08em]">Branch</span>
                </div>
                <p className="text-body font-medium text-text-primary">
                  {branch?.name ?? order.branchId}
                </p>
                <p className="text-body-small text-text-secondary">
                  {branch?.nameAr ?? ""}
                </p>
                {branch ? (
                  <div className="mt-3 flex items-start gap-2 text-body-small text-text-secondary">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      {branch.address} · {branch.city}
                    </span>
                  </div>
                ) : null}
              </div>
            </div>

            <div className="grid gap-3 lg:grid-cols-3">
              <div className="rounded-xl border border-border-subtle bg-surface-soft p-4">
                <p className="mb-3 text-caption uppercase tracking-[0.08em] text-text-muted">
                  Fulfillment
                </p>
                <div className="flex flex-wrap gap-2">
                  <OrderSourceBadge source={order.source} />
                  <OrderModeBadge mode={order.mode} />
                </div>
              </div>

              <div className="rounded-xl border border-border-subtle bg-surface-soft p-4">
                <p className="mb-3 text-caption uppercase tracking-[0.08em] text-text-muted">
                  Table / Pickup
                </p>
                <p className="text-body font-medium text-text-primary">
                  {order.tableNumber ?? "No table assigned"}
                </p>
                <p className="text-body-small text-text-secondary">
                  {order.mode === "dine_in"
                    ? "Dine-in service flow"
                    : order.mode === "takeaway"
                      ? "Pickup handoff flow"
                      : "Delivery fulfillment flow"}
                </p>
              </div>

              <div className="rounded-xl border border-border-subtle bg-surface-soft p-4">
                <div className="mb-3 flex items-center gap-2 text-text-secondary">
                  <Clock3 className="h-4 w-4" />
                  <span className="text-caption uppercase tracking-[0.08em]">Timing</span>
                </div>
                <p className="text-body font-medium text-text-primary">
                  {order.estimatedReadyAt
                    ? formatDateTime(order.estimatedReadyAt)
                    : "No ETA"}
                </p>
                <p className="text-body-small text-text-secondary">
                  {order.isDelayed ? "Currently delayed" : "Within expected prep time"}
                </p>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
