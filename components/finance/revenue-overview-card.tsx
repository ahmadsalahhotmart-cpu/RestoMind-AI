import { TrendingUp } from "lucide-react";

import { ChartCard } from "@/components/dashboard/chart-card";
import { formatCurrency } from "@/lib/money/format-money";
import type { FinanceSummary } from "@/types/finance";

type RevenueOverviewCardProps = {
  summary: FinanceSummary;
};

export function RevenueOverviewCard({ summary }: RevenueOverviewCardProps) {
  const bars = [
    { label: "Gross", value: summary.grossRevenue, tone: "bg-accent-finance", soft: "bg-accent-finance-soft text-accent-finance" },
    { label: "Net", value: summary.netRevenue, tone: "bg-primary", soft: "bg-primary-soft text-primary" },
    { label: "Profit", value: summary.estimatedProfit, tone: "bg-accent-success", soft: "bg-accent-success-soft text-accent-success" },
  ];
  const maxValue = Math.max(...bars.map((bar) => bar.value), 1);

  return (
    <ChartCard
      title="Revenue Overview"
      description="Revenue, net settlement, and operational profit estimate for the current finance window."
      trend={{
        value: `${summary.profitMarginPercent}%`,
        direction: summary.profitMarginPercent >= 0 ? "up" : "down",
        label: "profit margin",
      }}
      action={
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-finance-soft text-accent-finance">
          <TrendingUp className="h-4 w-4" />
        </div>
      }
    >
      <div className="space-y-6">
        <div className="grid gap-3 sm:grid-cols-3">
          {bars.map((bar) => (
            <div key={bar.label} className="rounded-2xl border border-border-subtle bg-surface p-4 shadow-soft">
              <p className="text-caption font-medium uppercase tracking-[0.08em] text-text-muted">
                {bar.label}
              </p>
              <p className="mt-2 text-h3 font-semibold tracking-[-0.02em] text-text-primary">
                {formatCurrency(bar.value, { currency: summary.currency })}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          {bars.map((bar) => (
            <div key={`${bar.label}-bar`} className="space-y-2">
              <div className="flex items-center justify-between gap-3 text-body-small text-text-secondary">
                <span className={`rounded-pill px-2.5 py-1 text-caption font-semibold ${bar.soft}`}>
                  {bar.label}
                </span>
                <span className="font-semibold text-text-primary">
                  {formatCurrency(bar.value, { currency: summary.currency })}
                </span>
              </div>
              <div className="h-3 overflow-hidden rounded-pill bg-surface-soft shadow-inner">
                <div
                  className={`h-3 rounded-pill shadow-soft ${bar.tone}`}
                  style={{ width: `${Math.max((bar.value / maxValue) * 100, 0)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </ChartCard>
  );
}
