import { StatusBadge, type StatusBadgeTone } from "@/components/tables/status-badge";
import type { OrderMode } from "@/types/order";

type OrderModeBadgeProps = {
  mode: OrderMode;
};

function getTone(mode: OrderMode): StatusBadgeTone {
  switch (mode) {
    case "delivery":
      return "warning";
    case "dine_in":
      return "success";
    default:
      return "default";
  }
}

export function OrderModeBadge({ mode }: OrderModeBadgeProps) {
  return <StatusBadge label={mode.replaceAll("_", " ")} tone={getTone(mode)} />;
}
