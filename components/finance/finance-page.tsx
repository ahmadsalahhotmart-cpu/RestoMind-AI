"use client";

import { ReceiptText, WalletCards } from "lucide-react";

import { InvoicesTable } from "@/components/finance/invoices-table";
import { CashflowSummaryCard } from "@/components/finance/cashflow-summary-card";
import { ExpenseBreakdownCard } from "@/components/finance/expense-breakdown-card";
import { FinanceKpiGrid } from "@/components/finance/finance-kpi-grid";
import { RevenueOverviewCard } from "@/components/finance/revenue-overview-card";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { useDirection } from "@/hooks/use-direction";
import type { FinanceOverviewData } from "@/lib/data/finance";

type FinancePageProps = {
  initialData: FinanceOverviewData;
};

export function FinancePage({ initialData }: FinancePageProps) {
  const { summary, invoices, transactions } = initialData;
  const { locale } = useDirection();

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Finance Overview"
        title="Finance Overview"
        description="Review revenue, expenses, payout readiness, and invoice health from one ownership workspace."
        meta={
          <div className="flex items-center gap-2 rounded-2xl border border-border-subtle bg-surface-soft px-3 py-2 text-body-small font-medium text-text-secondary">
            <WalletCards className="h-4 w-4 text-accent-finance" />
            <span>{summary.currency} finance snapshot</span>
          </div>
        }
      />

      <FinanceKpiGrid summary={summary} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <RevenueOverviewCard summary={summary} />
        <CashflowSummaryCard summary={summary} />
      </div>

      <ExpenseBreakdownCard summary={summary} />

      <Card className="overflow-hidden rounded-2xl border-border-subtle shadow-card">
        <CardContent className="space-y-5 p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-finance-soft text-accent-finance shadow-soft">
                <ReceiptText className="h-5 w-5" />
              </span>
              <div className="space-y-1">
                <h2 className="text-title font-semibold text-text-primary">
                  Invoices & Transactions
                </h2>
                <p className="text-body-small text-text-secondary">
                  Supplier invoices and recent finance movements with status visibility.
                </p>
              </div>
            </div>
            <div className="rounded-pill border border-border-subtle bg-surface-soft px-3 py-1.5 text-caption font-semibold uppercase tracking-[0.1em] text-text-muted">
              {invoices.length + transactions.length} records
            </div>
          </div>

          <InvoicesTable
            invoices={invoices}
            transactions={transactions}
            locale={locale}
          />
        </CardContent>
      </Card>
    </div>
  );
}
