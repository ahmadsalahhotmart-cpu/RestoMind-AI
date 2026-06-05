import { ChartCard } from "@/components/dashboard/chart-card";
import { formatCurrency } from "@/lib/money/format-money";
import type { FinanceSummary } from "@/types/finance";

type ExpenseBreakdownCardProps = {
  summary: FinanceSummary;
};

export function ExpenseBreakdownCard({ summary }: ExpenseBreakdownCardProps) {
  const items = [
    { label: "Food Cost", value: summary.foodCost, tone: "bg-accent-finance", soft: "bg-accent-finance-soft text-accent-finance" },
    { label: "Staff Cost", value: summary.staffCost, tone: "bg-primary", soft: "bg-primary-soft text-primary" },
    { label: "Ad Spend", value: summary.adSpend, tone: "bg-accent-ai", soft: "bg-accent-ai-soft text-accent-ai" },
    { label: "Delivery Fees", value: summary.deliveryAppFees, tone: "bg-accent-warning", soft: "bg-accent-warning-soft text-accent-warning" },
  ];
  const maxValue = Math.max(...items.map((item) => item.value), 1);

  return (
    <ChartCard
      title="Expense Breakdown"
      description="Largest operating cost buckets in the current finance period."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {items.map((item) => (
          <div key={item.label} className="rounded-2xl border border-border-subtle bg-surface p-4 shadow-soft">
            <div className="flex items-center justify-between gap-3 text-body-small">
              <span className={`rounded-pill px-2.5 py-1 text-caption font-semibold ${item.soft}`}>
                {item.label}
              </span>
              <span className="font-semibold text-text-primary">
                {formatCurrency(item.value, { currency: summary.currency })}
              </span>
            </div>

            <div className="mt-4 h-3 overflow-hidden rounded-pill bg-surface-soft">
              <div
                className={`h-3 rounded-pill shadow-soft ${item.tone}`}
                style={{ width: `${(item.value / maxValue) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </ChartCard>
  );
}
