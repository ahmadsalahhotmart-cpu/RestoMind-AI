import { Minus, TrendingDown, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";
import type { ProductPerformanceTrend } from "@/types/report";

export type MetricTrendDirection = ProductPerformanceTrend | "neutral";

type MetricTrendBadgeProps = {
  value: string | number;
  direction?: MetricTrendDirection;
  label?: string;
  className?: string;
};

function getTrendPresentation(direction: MetricTrendDirection) {
  switch (direction) {
    case "up":
      return {
        icon: TrendingUp,
        variant: "success" as const,
      };
    case "down":
      return {
        icon: TrendingDown,
        variant: "danger" as const,
      };
    default:
      return {
        icon: Minus,
        variant: "secondary" as const,
      };
  }
}

export function MetricTrendBadge({
  value,
  direction = "neutral",
  label,
  className,
}: MetricTrendBadgeProps) {
  const { icon: Icon, variant } = getTrendPresentation(direction);

  return (
    <Badge
      variant={variant}
      className={cn("gap-1.5 px-2.5 py-1", className)}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span>{value}</span>
      {label ? <span className="text-inherit/80">{label}</span> : null}
    </Badge>
  );
}
