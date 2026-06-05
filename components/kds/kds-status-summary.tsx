import { AlertTriangle, CheckCircle2, Flame, LayoutGrid } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils/cn";

type KdsStatusSummaryProps = {
  activeCount: number;
  preparingCount: number;
  delayedCount: number;
  readyCount: number;
  stationCount: number;
  className?: string;
};

type SummaryItem = {
  label: string;
  value: number;
  tone: "default" | "warning" | "danger" | "success";
  icon: typeof LayoutGrid;
};

function getToneClasses(tone: SummaryItem["tone"]) {
  switch (tone) {
    case "danger":
      return {
        card: "border-accent-danger/30 bg-accent-danger-soft/50 before:bg-accent-danger",
        icon: "bg-accent-danger-soft text-accent-danger",
      };
    case "warning":
      return {
        card: "border-accent-warning/30 bg-accent-warning-soft/50 before:bg-accent-warning",
        icon: "bg-accent-warning-soft text-accent-warning",
      };
    case "success":
      return {
        card: "border-accent-success/30 bg-accent-success-soft/50 before:bg-accent-success",
        icon: "bg-accent-success-soft text-accent-success",
      };
    default:
      return {
        card: "border-border-strong bg-surface before:bg-primary",
        icon: "bg-surface-soft text-text-primary",
      };
  }
}

export function KdsStatusSummary({
  activeCount,
  preparingCount,
  delayedCount,
  readyCount,
  stationCount,
  className,
}: KdsStatusSummaryProps) {
  const summaryItems: SummaryItem[] = [
    {
      label: "Active Queue",
      value: activeCount,
      tone: "default",
      icon: LayoutGrid,
    },
    {
      label: "Preparing",
      value: preparingCount,
      tone: "warning",
      icon: Flame,
    },
    {
      label: "Delayed",
      value: delayedCount,
      tone: "danger",
      icon: AlertTriangle,
    },
    {
      label: "Ready",
      value: readyCount,
      tone: "success",
      icon: CheckCircle2,
    },
    {
      label: "Stations",
      value: stationCount,
      tone: "default",
      icon: LayoutGrid,
    },
  ];

  return (
    <div className={cn("grid gap-4 md:grid-cols-2 xl:grid-cols-5", className)}>
      {summaryItems.map((item) => {
        const Icon = item.icon;
        const tone = getToneClasses(item.tone);

        return (
          <Card
            key={item.label}
            className={cn(
              "relative overflow-hidden rounded-2xl shadow-soft before:absolute before:inset-x-5 before:top-0 before:h-1 before:rounded-b-pill",
              tone.card
            )}
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <p className="text-caption font-medium uppercase tracking-[0.08em] text-text-secondary">
                    {item.label}
                  </p>
                  <p className="text-h2 font-semibold text-text-primary">{item.value}</p>
                </div>

                <div
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle shadow-soft",
                    tone.icon
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
