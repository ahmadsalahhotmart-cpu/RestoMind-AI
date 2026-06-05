import { Landmark, ReceiptText, RotateCcw, WalletCards } from "lucide-react";

import { WidgetCard } from "@/components/dashboard/widget-card";
import { formatCurrency } from "@/lib/money/format-money";
import type { FinanceSummary } from "@/types/finance";

type CashflowSummaryCardProps = {
  summary: FinanceSummary;
};

export function CashflowSummaryCard({ summary }: CashflowSummaryCardProps) {
  const items = [
    {
      label: "Available Payout",
      value: summary.availablePayout,
      icon: WalletCards,
      tone: "bg-accent-finance-soft text-accent-finance",
    },
    {
      label: "Supplier Due",
      value: summary.supplierPaymentsDue,
      icon: Landmark,
      tone: "bg-accent-warning-soft text-accent-warning",
    },
    {
      label: "Refunds",
      value: summary.refunds,
      icon: RotateCcw,
      tone: "bg-accent-danger-soft text-accent-danger",
    },
    {
      label: "Delivery Fees",
      value: summary.deliveryAppFees,
      icon: ReceiptText,
      tone: "bg-surface-soft text-text-primary",
    },
  ];

  return (
    <WidgetCard
      title="Cashflow Summary"
      description="Readable inflow and outflow checkpoints for quick finance review."
      contentClassName="space-y-4"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.label} className="rounded-2xl border border-border-subtle bg-surface p-4 shadow-soft">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <p className="text-caption font-medium uppercase tracking-[0.08em] text-text-muted">
                    {item.label}
                  </p>
                  <p className="text-title font-semibold tracking-[-0.02em] text-text-primary">
                    {formatCurrency(item.value, { currency: summary.currency })}
                  </p>
                </div>

                <div className={`flex h-11 w-11 items-center justify-center rounded-2xl shadow-soft ${item.tone}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </WidgetCard>
  );
}
