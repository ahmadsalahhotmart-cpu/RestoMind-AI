import { CircleDollarSign, HandCoins, PiggyBank, Wallet } from "lucide-react";

import { KpiCard } from "@/components/dashboard/kpi-card";
import { formatCurrency } from "@/lib/money/format-money";
import type { FinanceSummary } from "@/types/finance";

type FinanceKpiGridProps = {
  summary: FinanceSummary;
};

export function FinanceKpiGrid({ summary }: FinanceKpiGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <KpiCard
        title="Gross Revenue"
        value={formatCurrency(summary.grossRevenue, { currency: summary.currency })}
        description="Top-line sales before refunds and settlement adjustments."
        icon={<CircleDollarSign className="h-5 w-5" />}
        accent="finance"
      />

      <KpiCard
        title="Net Revenue"
        value={formatCurrency(summary.netRevenue, { currency: summary.currency })}
        description="Net revenue after refunds and settlement adjustments."
        icon={<Wallet className="h-5 w-5" />}
        accent="primary"
        trend={{ value: `${summary.profitMarginPercent}%`, label: "margin" }}
      />

      <KpiCard
        title="Estimated Profit"
        value={formatCurrency(summary.estimatedProfit, { currency: summary.currency })}
        description="Operational estimate after current cost assumptions."
        icon={<PiggyBank className="h-5 w-5" />}
        accent="success"
      />

      <KpiCard
        title="Available Payout"
        value={formatCurrency(summary.availablePayout, { currency: summary.currency })}
        description="Settlement balance currently available for payout."
        icon={<HandCoins className="h-5 w-5" />}
        accent="finance"
      />
    </div>
  );
}
