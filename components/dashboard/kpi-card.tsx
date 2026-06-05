import type { ReactNode } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/cn";

import {
  MetricTrendBadge,
  type MetricTrendDirection,
} from "./metric-trend-badge";

type KpiCardProps = {
  title: string;
  value: string | number;
  description?: string;
  icon?: ReactNode;
  accent?: "primary" | "success" | "order" | "finance" | "ai";
  trend?: {
    value: string | number;
    direction?: MetricTrendDirection;
    label?: string;
  };
  footer?: ReactNode;
  loading?: boolean;
  className?: string;
};

export function KpiCard({
  title,
  value,
  description,
  icon,
  accent = "primary",
  trend,
  footer,
  loading = false,
  className,
}: KpiCardProps) {
  const accentClasses = {
    primary: {
      card: "before:bg-primary",
      icon: "bg-primary-soft text-primary",
      glow: "from-primary-soft/70",
    },
    success: {
      card: "before:bg-accent-success",
      icon: "bg-accent-success-soft text-accent-success",
      glow: "from-accent-success-soft/70",
    },
    order: {
      card: "before:bg-accent-order",
      icon: "bg-accent-order-soft text-accent-order",
      glow: "from-accent-order-soft/70",
    },
    finance: {
      card: "before:bg-accent-finance",
      icon: "bg-accent-finance-soft text-accent-finance",
      glow: "from-accent-finance-soft/70",
    },
    ai: {
      card: "before:bg-accent-ai",
      icon: "bg-accent-ai-soft text-accent-ai",
      glow: "from-accent-ai-soft/70",
    },
  }[accent];

  return (
    <Card
      className={cn(
        "relative overflow-hidden rounded-2xl border-border-subtle shadow-soft transition-shadow duration-base before:absolute before:inset-y-5 before:start-0 before:w-1 before:rounded-e-pill hover:shadow-card",
        accentClasses.card,
        className
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b to-transparent opacity-80",
          accentClasses.glow
        )}
      />

      <CardHeader className="relative flex flex-row items-start justify-between gap-4 pb-4">
        <div className="min-w-0 space-y-3">
          <CardTitle className="text-caption font-semibold uppercase tracking-[0.12em] text-text-muted">
            {title}
          </CardTitle>

          {loading ? (
            <Skeleton className="h-10 w-28 rounded-lg" />
          ) : (
            <p className="text-h1 font-semibold tracking-[-0.03em] text-text-primary">
              {value}
            </p>
          )}
        </div>

        {loading ? (
          <Skeleton className="h-11 w-11 rounded-xl" />
        ) : icon ? (
          <div
            className={cn(
              "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-soft",
              accentClasses.icon
            )}
          >
            {icon}
          </div>
        ) : null}
      </CardHeader>

      <CardContent className="relative pt-0">
        {loading ? (
          <div className="space-y-3">
            <Skeleton className="h-4 w-2/3 rounded-lg" />
            <Skeleton className="h-6 w-24 rounded-lg" />
          </div>
        ) : (
          <div className="space-y-3">
            {description ? (
              <p className="min-h-10 text-body-small text-text-secondary">
                {description}
              </p>
            ) : null}

            {trend ? (
              <MetricTrendBadge
                value={trend.value}
                direction={trend.direction}
                label={trend.label}
              />
            ) : null}

            {footer ? <div>{footer}</div> : null}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
