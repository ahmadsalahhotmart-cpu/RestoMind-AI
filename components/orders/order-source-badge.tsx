import { StatusBadge, type StatusBadgeTone } from "@/components/tables/status-badge";
import type { OrderSource } from "@/types/order";

type OrderSourceBadgeProps = {
  source: OrderSource;
};

function getTone(source: OrderSource): StatusBadgeTone {
  switch (source) {
    case "direct_ordering":
      return "success";
    case "whatsapp":
      return "ai";
    case "delivery_apps":
      return "warning";
    case "smart_order_desk":
      return "info";
    default:
      return "default";
  }
}

function getLabel(source: OrderSource) {
  switch (source) {
    case "smart_order_desk":
      return "Smart Order Desk";
    case "direct_ordering":
      return "Direct Ordering";
    case "delivery_apps":
      return "Delivery Apps";
    default:
      return source.replaceAll("_", " ");
  }
}

export function OrderSourceBadge({ source }: OrderSourceBadgeProps) {
  return <StatusBadge label={getLabel(source)} tone={getTone(source)} />;
}
