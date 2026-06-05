import Link from "next/link";

import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/cn";
import type { AlertSeverity } from "@/types/dashboard";

type AlertCardProps = {
  title: string;
  description: string;
  severity?: AlertSeverity;
  actionLabel?: string;
  href?: string;
  onAction?: () => void;
  loading?: boolean;
  className?: string;
};

function getSeverityClasses(severity: AlertSeverity) {
  switch (severity) {
    case "high":
      return "border-accent-danger/30 bg-accent-danger-soft/50 before:bg-accent-danger";
    case "medium":
      return "border-accent-warning/30 bg-accent-warning-soft/50 before:bg-accent-warning";
    default:
      return "border-border-subtle bg-surface before:bg-primary";
  }
}

export function AlertCard({
  title,
  description,
  severity = "low",
  actionLabel,
  href,
  onAction,
  loading = false,
  className,
}: AlertCardProps) {
  return (
    <Card
      className={cn(
        "relative overflow-hidden rounded-2xl shadow-soft transition-shadow duration-base before:absolute before:inset-y-4 before:start-0 before:w-1 before:rounded-e-pill hover:shadow-card",
        getSeverityClasses(severity),
        className
      )}
    >
      <CardHeader className="pb-3">
        {loading ? (
          <Skeleton className="h-5 w-2/3 rounded-lg" />
        ) : (
          <CardTitle className="text-body font-semibold">{title}</CardTitle>
        )}
      </CardHeader>

      <CardContent className="space-y-4 pt-0">
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-3/4 rounded-lg" />
            <Skeleton className="h-10 w-28 rounded-xl" />
          </div>
        ) : (
          <>
            <p className="text-body-small text-text-secondary">{description}</p>

            {actionLabel && href ? (
              <Link
                href={href}
                className={buttonVariants({ variant: "secondary", size: "sm" })}
              >
                {actionLabel}
              </Link>
            ) : actionLabel ? (
              <Button variant="secondary" size="sm" onClick={onAction}>
                {actionLabel}
              </Button>
            ) : null}
          </>
        )}
      </CardContent>
    </Card>
  );
}
