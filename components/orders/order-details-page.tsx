import Link from "next/link";
import { ArrowLeft, CircleCheckBig, MessageSquareText } from "lucide-react";

import { OrderModeBadge } from "@/components/orders/order-mode-badge";
import { OrderSourceBadge } from "@/components/orders/order-source-badge";
import { OrderStatusBadge } from "@/components/orders/order-status-badge";
import { OrderDetailsPanel } from "@/components/orders/order-details-panel";
import { OrderItemsList } from "@/components/orders/order-items-list";
import { OrderTimeline } from "@/components/orders/order-timeline";
import { PaymentSummaryCard } from "@/components/orders/payment-summary-card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatDateTime } from "@/lib/dates/format-date";
import { cn } from "@/lib/utils/cn";
import type { Branch } from "@/types/branch";
import type { Customer } from "@/types/customer";
import type { Order, OrderItem } from "@/types/order";

type OrderDetailsPageProps = {
  order: Order;
  orderItems: OrderItem[];
  customer: Customer | null;
  branch: Branch | null;
};

export function OrderDetailsPage({
  order,
  orderItems,
  customer,
  branch,
}: OrderDetailsPageProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link
          href="/app/orders"
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "px-0")}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Orders
        </Link>
      </div>

      <section className="space-y-4 rounded-xl border border-border-subtle bg-surface p-6 shadow-card">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <OrderStatusBadge status={order.status} />
              <OrderSourceBadge source={order.source} />
              <OrderModeBadge mode={order.mode} />
            </div>

            <div className="space-y-2">
              <h1 className="text-h1 font-semibold text-text-primary">
                {order.orderNumber}
              </h1>
              <p className="text-body text-text-secondary">
                {order.customerName} · {formatDateTime(order.createdAt)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="secondary">
              <CircleCheckBig className="h-4 w-4" />
              Mark as ready
            </Button>
            <Button variant="secondary">
              <MessageSquareText className="h-4 w-4" />
              Contact customer
            </Button>
          </div>
        </div>

        <Card className="border-border-subtle bg-surface-soft shadow-soft">
          <CardContent className="grid gap-4 p-4 md:grid-cols-3">
            <div>
              <p className="text-caption uppercase tracking-[0.08em] text-text-muted">
                Payment
              </p>
              <p className="mt-1 text-body font-medium text-text-primary">
                {order.paymentStatus}
              </p>
            </div>
            <div>
              <p className="text-caption uppercase tracking-[0.08em] text-text-muted">
                Fulfillment
              </p>
              <p className="mt-1 text-body font-medium text-text-primary">
                {order.fulfillmentStatus.replaceAll("_", " ")}
              </p>
            </div>
            <div>
              <p className="text-caption uppercase tracking-[0.08em] text-text-muted">
                Items
              </p>
              <p className="mt-1 text-body font-medium text-text-primary">
                {order.itemsCount} item{order.itemsCount === 1 ? "" : "s"}
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
        <div className="space-y-6">
          <OrderDetailsPanel order={order} customer={customer} branch={branch} />
          <OrderItemsList items={orderItems} currency={order.currency} />
        </div>

        <div className="space-y-6">
          <PaymentSummaryCard order={order} />
          <OrderTimeline order={order} />
        </div>
      </section>
    </div>
  );
}
