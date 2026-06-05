import { ReceiptText } from "lucide-react";

import {
  ActivityFeed,
  type ActivityFeedItem,
} from "@/components/dashboard/activity-feed";
import { Badge } from "@/components/ui/badge";
import { formatTime } from "@/lib/dates/format-date";
import { formatSar } from "@/lib/money/format-money";
import type { Order } from "@/types/order";

type RecentOrdersCardProps = {
  orders: Order[];
  loading?: boolean;
};

function getStatusVariant(status: Order["status"]) {
  switch (status) {
    case "ready":
    case "served":
    case "delivered":
      return "success" as const;
    case "delayed":
    case "cancelled":
    case "refunded":
      return "danger" as const;
    case "accepted":
    case "preparing":
      return "warning" as const;
    default:
      return "secondary" as const;
  }
}

export function RecentOrdersCard({
  orders,
  loading = false,
}: RecentOrdersCardProps) {
  const items: ActivityFeedItem[] = orders.slice(0, 4).map((order) => ({
    id: order.id,
    title: `${order.orderNumber} · ${order.customerName}`,
    description: `${formatSar(order.total)} · ${order.source.replaceAll("_", " ")}`,
    timestamp: formatTime(order.createdAt),
    icon: <ReceiptText className="h-5 w-5" />,
    meta: <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>,
  }));

  return (
    <ActivityFeed
      title="Recent Orders"
      items={items}
      loading={loading}
      emptyTitle="No recent orders"
      emptyDescription="Recent order activity will appear here once ordering starts."
      emptyIcon={<ReceiptText className="h-6 w-6" />}
    />
  );
}
