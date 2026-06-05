import {
  BadgeDollarSign,
  CircleDollarSign,
  ShoppingBag,
  Wallet,
} from "lucide-react";

import { KpiCard } from "@/components/dashboard/kpi-card";
import { formatSar } from "@/lib/money/format-money";
import type { DashboardSummary } from "@/types/dashboard";

type DashboardKpiGridProps = {
  summary: DashboardSummary;
  loading?: boolean;
};

const numberFormatter = new Intl.NumberFormat("en-SA", {
  maximumFractionDigits: 1,
});

export function DashboardKpiGrid({
  summary,
  loading = false,
}: DashboardKpiGridProps) {
  const metrics = [
    {
      title: "Revenue Today",
      value: formatSar(summary.revenueToday),
      description: "Gross sales performance across all branches.",
      icon: <BadgeDollarSign className="h-5 w-5" />,
      accent: "success" as const,
      trend: {
        value: `${summary.revenueChangePercent}%`,
        direction: summary.revenueChangePercent >= 0 ? "up" : "down",
        label: "vs yesterday",
      },
    },
    {
      title: "Orders Today",
      value: numberFormatter.format(summary.ordersToday),
      description: "Combined order volume from all active channels.",
      icon: <ShoppingBag className="h-5 w-5" />,
      accent: "order" as const,
      trend: {
        value: `${summary.ordersChangePercent}%`,
        direction: summary.ordersChangePercent >= 0 ? "up" : "down",
        label: "vs yesterday",
      },
    },
    {
      title: "Average Order Value",
      value: formatSar(summary.averageOrderValue),
      description: "Average basket size from current live ordering activity.",
      icon: <Wallet className="h-5 w-5" />,
      accent: "primary" as const,
      trend: {
        value: `${summary.averageOrderValueChangePercent}%`,
        direction: summary.averageOrderValueChangePercent >= 0 ? "up" : "down",
        label: "trend",
      },
    },
    {
      title: "Net Profit Estimate",
      value: formatSar(summary.netProfitEstimate),
      description: "Projected operating profit using current cost signals.",
      icon: <CircleDollarSign className="h-5 w-5" />,
      accent: "finance" as const,
      trend: {
        value: `${summary.netProfitChangePercent}%`,
        direction: summary.netProfitChangePercent >= 0 ? "up" : "down",
        label: "trend",
      },
    },
  ] as const;

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <KpiCard key={metric.title} loading={loading} {...metric} />
      ))}
    </div>
  );
}
