import { Activity, Building2, Clock3, Wallet } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatSar } from "@/lib/money/format-money";
import { cn } from "@/lib/utils/cn";
import type { BranchPerformance } from "@/types/dashboard";

type BranchPerformanceCardProps = {
  branch: BranchPerformance;
  loading?: boolean;
};

function getStatusVariant(status: BranchPerformance["status"]) {
  switch (status) {
    case "healthy":
      return "success" as const;
    case "needs_attention":
      return "warning" as const;
    default:
      return "secondary" as const;
  }
}

function getHealthClasses(status: BranchPerformance["status"]) {
  switch (status) {
    case "healthy":
      return {
        ring: "bg-accent-success-soft text-accent-success",
        icon: "text-accent-success",
        bar: "bg-accent-success",
        border: "before:bg-accent-success",
      };
    case "needs_attention":
      return {
        ring: "bg-accent-warning-soft text-accent-warning",
        icon: "text-accent-warning",
        bar: "bg-accent-warning",
        border: "before:bg-accent-warning",
      };
    default:
      return {
        ring: "bg-primary-soft text-primary",
        icon: "text-primary",
        bar: "bg-primary",
        border: "before:bg-primary",
      };
  }
}

export function BranchPerformanceCard({
  branch,
  loading = false,
}: BranchPerformanceCardProps) {
  const healthClasses = getHealthClasses(branch.status);
  const healthScore = Math.max(0, Math.min(branch.healthScore, 100));

  return (
    <Card
      className={cn(
        "relative overflow-hidden rounded-2xl border-border-subtle shadow-soft transition-shadow duration-base before:absolute before:inset-y-5 before:start-0 before:w-1 before:rounded-e-pill hover:shadow-card",
        healthClasses.border
      )}
    >
      <CardHeader className="flex flex-row items-start justify-between gap-3 pb-4">
        <div className="space-y-2">
          {loading ? (
            <Skeleton className="h-5 w-28 rounded-lg" />
          ) : (
            <>
              <Badge variant={getStatusVariant(branch.status)}>{branch.status}</Badge>
              <CardTitle className="text-title">{branch.branchName}</CardTitle>
              {branch.branchNameAr ? (
                <p className="text-body-small text-text-secondary">{branch.branchNameAr}</p>
              ) : null}
            </>
          )}
        </div>

        <div
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-2xl shadow-soft",
            healthClasses.ring
          )}
        >
          <Building2 className="h-5 w-5" />
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-0">
        {loading ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-16 rounded-xl" />
            ))}
          </div>
        ) : (
          <>
            <div className="rounded-2xl border border-border-subtle bg-surface-soft p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-caption font-medium uppercase tracking-[0.1em] text-text-muted">
                    Health Score
                  </p>
                  <p className="mt-1 text-h3 font-semibold text-text-primary">
                    {healthScore}%
                  </p>
                </div>
                <Activity className={cn("h-5 w-5", healthClasses.icon)} />
              </div>
              <div className="h-2 overflow-hidden rounded-pill bg-surface-muted">
                <div
                  className={cn("h-full rounded-pill", healthClasses.bar)}
                  style={{ width: `${healthScore}%` }}
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-border-subtle bg-surface-soft p-3">
                <div className="mb-2 flex items-center gap-2 text-text-secondary">
                  <Wallet className="h-4 w-4" />
                  <span className="text-caption">Revenue</span>
                </div>
                <p className="text-body font-semibold text-text-primary">
                  {formatSar(branch.revenue)}
                </p>
              </div>
              <div className="rounded-xl border border-border-subtle bg-surface-soft p-3">
                <div className="mb-2 flex items-center gap-2 text-text-secondary">
                  <Activity className="h-4 w-4" />
                  <span className="text-caption">Orders</span>
                </div>
                <p className="text-body font-semibold text-text-primary">{branch.orders}</p>
              </div>
              <div className="rounded-xl border border-border-subtle bg-surface-soft p-3">
                <div className="mb-2 flex items-center gap-2 text-text-secondary">
                  <Clock3 className="h-4 w-4" />
                  <span className="text-caption">Delayed</span>
                </div>
                <p className="text-body font-semibold text-text-primary">
                  {branch.delayedOrders}
                </p>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
