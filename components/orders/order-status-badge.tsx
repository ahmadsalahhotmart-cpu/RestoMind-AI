import { StatusBadge, type StatusBadgeTone } from "@/components/tables/status-badge";
import type { OrderStatus } from "@/types/order";

type OrderStatusBadgeProps = {
  status: OrderStatus;
};

function getTone(status: OrderStatus): StatusBadgeTone {
  switch (status) {
    case "ready":
    case "served":
    case "delivered":
      return "success";
    case "delayed":
    case "cancelled":
    case "refunded":
      return "danger";
    case "accepted":
    case "preparing":
      return "warning";
    default:
      return "default";
  }
}

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return <StatusBadge label={status.replaceAll("_", " ")} tone={getTone(status)} />;
}
