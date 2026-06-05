import { Badge } from "@/components/ui/badge";
import type { KdsItemStatus, KdsPriority } from "@/types/kds";

type OrderUrgencyBadgeProps = {
  priority: KdsPriority;
  isDelayed?: boolean;
  status?: KdsItemStatus;
  className?: string;
};

function getBadgeConfig(priority: KdsPriority, isDelayed: boolean, status?: KdsItemStatus) {
  if (isDelayed || status === "delayed") {
    return {
      label: "Delayed",
      variant: "danger" as const,
    };
  }

  if (priority === "high") {
    return {
      label: "High Priority",
      variant: "warning" as const,
    };
  }

  if (status === "ready") {
    return {
      label: "Ready",
      variant: "success" as const,
    };
  }

  if (status === "new") {
    return {
      label: "New",
      variant: "primary" as const,
    };
  }

  if (status === "preparing") {
    return {
      label: "Preparing",
      variant: "outline" as const,
    };
  }

  if (priority === "low") {
    return {
      label: "Low Priority",
      variant: "secondary" as const,
    };
  }

  return {
    label: "Normal Priority",
    variant: "secondary" as const,
  };
}

export function OrderUrgencyBadge({
  priority,
  isDelayed = false,
  status,
  className,
}: OrderUrgencyBadgeProps) {
  const badgeConfig = getBadgeConfig(priority, isDelayed, status);

  return (
    <Badge
      variant={badgeConfig.variant}
      className={className}
    >
      {badgeConfig.label}
    </Badge>
  );
}
