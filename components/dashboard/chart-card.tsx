import type { ReactNode } from "react";

import { MetricTrendBadge, type MetricTrendDirection } from "./metric-trend-badge";
import { WidgetCard } from "./widget-card";

type ChartCardProps = {
  title: string;
  description?: string;
  children?: ReactNode;
  trend?: {
    value: string | number;
    direction?: MetricTrendDirection;
    label?: string;
  };
  action?: ReactNode;
  loading?: boolean;
  empty?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIcon?: ReactNode;
  className?: string;
};

export function ChartCard({
  title,
  description,
  children,
  trend,
  action,
  loading = false,
  empty = false,
  emptyTitle,
  emptyDescription,
  emptyIcon,
  className,
}: ChartCardProps) {
  return (
    <WidgetCard
      title={title}
      description={description}
      loading={loading}
      empty={empty}
      emptyTitle={emptyTitle}
      emptyDescription={emptyDescription}
      emptyIcon={emptyIcon}
      className={className}
      contentClassName="pt-0"
      headerAction={
        trend ? (
          <div className="flex items-center gap-2">
            <MetricTrendBadge
              value={trend.value}
              direction={trend.direction}
              label={trend.label}
            />
            {action}
          </div>
        ) : (
          action
        )
      }
    >
      <div className="min-h-72">{children}</div>
    </WidgetCard>
  );
}
