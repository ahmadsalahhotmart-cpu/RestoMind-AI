import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/cn";
import type { AiPriority } from "@/types/ai";

type InsightCardProps = {
  title: string;
  description: string;
  priority?: AiPriority;
  icon?: ReactNode;
  footer?: ReactNode;
  loading?: boolean;
  className?: string;
};

function getPriorityVariant(priority: AiPriority) {
  switch (priority) {
    case "high":
      return "danger" as const;
    case "medium":
      return "warning" as const;
    default:
      return "ai" as const;
  }
}

export function InsightCard({
  title,
  description,
  priority = "low",
  icon,
  footer,
  loading = false,
  className,
}: InsightCardProps) {
  return (
    <Card className={cn("rounded-xl border-border-subtle shadow-card", className)}>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="space-y-2">
          {loading ? (
            <Skeleton className="h-5 w-40 rounded-lg" />
          ) : (
            <>
              <Badge variant={getPriorityVariant(priority)}>{priority}</Badge>
              <CardTitle>{title}</CardTitle>
            </>
          )}
        </div>

        {loading ? (
          <Skeleton className="h-10 w-10 rounded-xl" />
        ) : icon ? (
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-soft text-text-secondary">
            {icon}
          </div>
        ) : null}
      </CardHeader>

      <CardContent className="space-y-4 pt-0">
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full rounded-lg" />
            <Skeleton className="h-4 w-5/6 rounded-lg" />
            <Skeleton className="h-4 w-2/3 rounded-lg" />
          </div>
        ) : (
          <>
            <p className="text-body text-text-secondary">{description}</p>
            {footer ? <div>{footer}</div> : null}
          </>
        )}
      </CardContent>
    </Card>
  );
}
