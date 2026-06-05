import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDateTime } from "@/lib/dates/format-date";
import type { Order } from "@/types/order";

type OrderTimelineProps = {
  order: Order;
  loading?: boolean;
};

type TimelineItem = {
  label: string;
  value: string | null;
  active?: boolean;
};

export function OrderTimeline({
  order,
  loading = false,
}: OrderTimelineProps) {
  const timeline: TimelineItem[] = [
    { label: "Created", value: order.createdAt, active: true },
    { label: "Accepted", value: order.acceptedAt },
    { label: "Preparing", value: order.preparingAt },
    { label: "Ready", value: order.readyAt },
    { label: "Completed", value: order.completedAt },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order Timeline</CardTitle>
      </CardHeader>

      <CardContent className="pt-0">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-14 rounded-xl" />
            ))}
          </div>
        ) : timeline.length === 0 ? (
          <EmptyState
            title="No timeline available"
            description="Timeline checkpoints will appear once order progress is recorded."
            className="border-0 bg-transparent px-0 py-8 shadow-none"
          />
        ) : (
          <div className="space-y-3">
            {timeline.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-surface-soft px-4 py-3"
              >
                <div className="space-y-1">
                  <p className="text-body font-medium text-text-primary">{item.label}</p>
                  <p className="text-body-small text-text-secondary">
                    {item.value ? formatDateTime(item.value) : "Not reached yet"}
                  </p>
                </div>

                <Badge variant={item.value ? "success" : "secondary"}>
                  {item.value ? "logged" : "pending"}
                </Badge>
              </div>
            ))}

            {order.isDelayed ? (
              <div className="rounded-xl border border-accent-danger/30 bg-accent-danger-soft/50 px-4 py-3">
                <p className="text-body font-medium text-text-primary">Delay detected</p>
                <p className="mt-1 text-body-small text-text-secondary">
                  This order passed the estimated ready time and should remain visible for operational follow-up.
                </p>
              </div>
            ) : null}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
