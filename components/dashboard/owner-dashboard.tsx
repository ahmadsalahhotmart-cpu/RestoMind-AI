import type { ReactNode } from "react";
import { Flame, Lightbulb, Store, TrendingUp } from "lucide-react";

import { BranchPerformanceCard } from "@/components/dashboard/branch-performance-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import { DashboardKpiGrid } from "@/components/dashboard/dashboard-kpi-grid";
import { PriorityAlertsCard } from "@/components/dashboard/priority-alerts-card";
import { RecentOrdersCard } from "@/components/dashboard/recent-orders-card";
import { AiDailyBriefCard } from "@/components/ai/ai-daily-brief-card";
import { PageHeader } from "@/components/layout/page-header";
import type { DashboardData } from "@/lib/data/dashboard";
import { formatSar } from "@/lib/money/format-money";

type OwnerDashboardProps = {
  initialData: DashboardData;
};

export function OwnerDashboard({ initialData }: OwnerDashboardProps) {
  const {
    summary,
    branchPerformance,
    priorityAlerts,
    salesChart,
    aiBrief,
    recentOrders,
  } = initialData;
  const maxRevenue = Math.max(...salesChart.map((point) => point.revenue), 1);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Executive Intelligence"
        title="Owner Dashboard"
        description="A focused command center for today's performance, branch health, priority risks, and AI-guided next actions."
        meta={
          <div className="flex items-center gap-2 rounded-xl border border-border-subtle bg-surface-soft px-3 py-2 text-body-small text-text-secondary">
            <Lightbulb className="h-4 w-4 text-accent-ai" />
            <span>Operational snapshot · {summary.date}</span>
          </div>
        }
      />

      <section className="space-y-4">
        <SectionHeader
          icon={<TrendingUp className="h-5 w-5" />}
          label="Performance Pulse"
          description="Live operating signals with executive guidance for daily ownership decisions."
        />
        <DashboardKpiGrid summary={summary} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(22rem,0.9fr)]">
        <ChartCard
          title="Sales & Orders Trend"
          description="7-day revenue movement with daily order volume context."
          trend={{
            value: `${summary.revenueChangePercent}%`,
            direction: summary.revenueChangePercent >= 0 ? "up" : "down",
            label: "revenue",
          }}
        >
          <div className="flex h-full flex-col justify-between gap-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-border-subtle bg-surface p-4 shadow-soft">
                <p className="mb-1 text-caption font-medium uppercase tracking-[0.1em] text-text-muted">
                  Revenue
                </p>
                <p className="text-body font-semibold text-text-primary">
                  {formatSar(summary.revenueToday)}
                </p>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-surface p-4 shadow-soft">
                <p className="mb-1 text-caption font-medium uppercase tracking-[0.1em] text-text-muted">
                  Orders
                </p>
                <p className="text-body font-semibold text-text-primary">
                  {summary.ordersToday}
                </p>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-surface p-4 shadow-soft">
                <p className="mb-1 text-caption font-medium uppercase tracking-[0.1em] text-text-muted">
                  Direct
                </p>
                <p className="text-body font-semibold text-text-primary">
                  {formatSar(summary.directOrdersRevenue)}
                </p>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-surface p-4 shadow-soft">
                <p className="mb-1 text-caption font-medium uppercase tracking-[0.1em] text-text-muted">
                  Delayed
                </p>
                <p className="text-body font-semibold text-text-primary">
                  {summary.delayedOrders}
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-surface-soft p-5">
              <div className="pointer-events-none absolute inset-x-5 top-6 bottom-14 grid grid-rows-4">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="border-t border-border-subtle/70" />
                ))}
              </div>

              <div className="relative grid min-h-56 grid-cols-7 items-end gap-3">
              {salesChart.map((point) => (
                <div key={point.date} className="flex min-w-0 flex-col items-center gap-3">
                  <div className="flex h-44 w-full items-end justify-center rounded-2xl bg-surface/70 p-2 shadow-soft">
                    <div
                      className="w-full rounded-xl bg-gradient-to-t from-primary to-emerald shadow-soft transition-[height] duration-dashboard-reveal"
                      style={{
                        height: `${Math.max((point.revenue / maxRevenue) * 100, 12)}%`,
                      }}
                    />
                  </div>
                  <div className="space-y-1 text-center">
                    <p className="text-caption text-text-muted">{point.date.slice(5)}</p>
                    <p className="text-caption font-medium text-text-secondary">
                      {point.orders} orders
                    </p>
                  </div>
                </div>
              ))}
              </div>
            </div>
          </div>
        </ChartCard>

        <AiDailyBriefCard brief={aiBrief} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(22rem,0.85fr)]">
        <RecentOrdersCard orders={recentOrders} />
        <PriorityAlertsCard alerts={priorityAlerts} />
      </section>

      <section className="space-y-4">
        <SectionHeader
          icon={<Store className="h-5 w-5" />}
          label="Branch Performance"
          description="Health, revenue, and queue pressure by branch."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {branchPerformance.map((branch) => (
            <BranchPerformanceCard key={branch.branchId} branch={branch} />
          ))}
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-border-subtle bg-surface p-5 shadow-soft">
          <div className="mb-4 flex items-center gap-3 text-text-secondary">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-success-soft text-accent-success">
              <TrendingUp className="h-4 w-4" />
            </span>
            <span className="text-caption font-semibold uppercase tracking-[0.1em]">
              Growth Signal
            </span>
          </div>
          <p className="text-body text-text-secondary">
            Direct ordering revenue is up <span className="font-semibold text-text-primary">19.5%</span>, giving the owner a clean acquisition signal without advanced reporting.
          </p>
        </div>

        <div className="rounded-2xl border border-border-subtle bg-surface p-5 shadow-soft">
          <div className="mb-4 flex items-center gap-3 text-text-secondary">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-order-soft text-accent-order">
              <Flame className="h-4 w-4" />
            </span>
            <span className="text-caption font-semibold uppercase tracking-[0.1em]">
              Top Product
            </span>
          </div>
          <p className="text-body text-text-secondary">
            Smoke Combo remains the strongest profit driver and a clear candidate for campaign focus.
          </p>
        </div>

        <div className="rounded-2xl border border-border-subtle bg-surface p-5 shadow-soft">
          <div className="mb-4 flex items-center gap-3 text-text-secondary">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-ai-soft text-accent-ai">
              <Lightbulb className="h-4 w-4" />
            </span>
            <span className="text-caption font-semibold uppercase tracking-[0.1em]">
              Executive Note
            </span>
          </div>
          <p className="text-body text-text-secondary">
            Prioritize delayed order recovery first, then shift attention to direct ordering growth signals.
          </p>
        </div>
      </section>
    </div>
  );
}

type SectionHeaderProps = {
  icon: ReactNode;
  label: string;
  description: string;
};

function SectionHeader({ icon, label, description }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
          {icon}
        </span>
        <div>
          <h2 className="text-title font-semibold text-text-primary">{label}</h2>
          <p className="text-body-small text-text-secondary">{description}</p>
        </div>
      </div>
    </div>
  );
}
