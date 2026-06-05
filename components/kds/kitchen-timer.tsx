import { AlertTriangle, Clock3 } from "lucide-react";

import { cn } from "@/lib/utils/cn";

type KitchenTimerProps = {
  elapsedMinutes: number;
  estimatedReadyMinutes?: number;
  isDelayed?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeClasses = {
  sm: {
    container: "gap-2 rounded-xl px-3 py-2",
    iconWrap: "h-8 w-8",
    value: "text-body font-semibold tracking-[-0.02em]",
    meta: "text-micro",
  },
  md: {
    container: "gap-3 rounded-xl px-4 py-3",
    iconWrap: "h-10 w-10",
    value: "text-title font-semibold",
    meta: "text-caption",
  },
  lg: {
    container: "gap-3 rounded-xl px-4 py-4",
    iconWrap: "h-11 w-11",
    value: "text-h3 font-semibold",
    meta: "text-caption",
  },
} as const;

function normalizeMinutes(value: number) {
  if (!Number.isFinite(value)) {
    return 0;
  }

  return Math.max(0, Math.floor(value));
}

function formatMinutes(value: number) {
  return `${normalizeMinutes(value)} min`;
}

export function KitchenTimer({
  elapsedMinutes,
  estimatedReadyMinutes,
  isDelayed = false,
  size = "md",
  className,
}: KitchenTimerProps) {
  const safeElapsedMinutes = normalizeMinutes(elapsedMinutes);
  const safeEstimatedReadyMinutes =
    estimatedReadyMinutes === undefined ? undefined : normalizeMinutes(estimatedReadyMinutes);
  const isOverTarget =
    safeEstimatedReadyMinutes !== undefined && safeElapsedMinutes > safeEstimatedReadyMinutes;
  const delayed = isDelayed || isOverTarget;
  const remainingMinutes =
    safeEstimatedReadyMinutes === undefined
      ? null
      : Math.max(safeEstimatedReadyMinutes - safeElapsedMinutes, 0);
  const classes = sizeClasses[size];
  const Icon = delayed ? AlertTriangle : Clock3;

  return (
    <div
      className={cn(
        "inline-flex items-center border shadow-soft",
        delayed
          ? "border-accent-danger/40 bg-accent-danger-soft text-accent-danger ring-1 ring-accent-danger/20"
          : "border-border-subtle bg-surface-soft text-text-primary",
        classes.container,
        className
      )}
    >
      <div
        className={cn(
          "flex shrink-0 items-center justify-center rounded-lg",
          delayed ? "bg-accent-danger/10" : "bg-surface",
          classes.iconWrap
        )}
      >
        <Icon className="h-5 w-5" />
      </div>

      <div className="min-w-0 space-y-1">
        <p className={classes.value}>{formatMinutes(safeElapsedMinutes)}</p>
        <div className={cn("flex flex-wrap items-center gap-2", classes.meta)}>
          {safeEstimatedReadyMinutes !== undefined ? (
            <span className={delayed ? "text-accent-danger" : "text-text-secondary"}>
              Target {formatMinutes(safeEstimatedReadyMinutes)}
            </span>
          ) : (
            <span className="text-text-secondary">Elapsed</span>
          )}

          {remainingMinutes !== null ? (
            <span className={delayed ? "text-accent-danger" : "text-text-muted"}>
              {delayed ? "Needs attention" : `${formatMinutes(remainingMinutes)} left`}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}
