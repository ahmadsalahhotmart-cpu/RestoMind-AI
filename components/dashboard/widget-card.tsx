import type { ReactNode } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/cn";

type WidgetCardProps = {
  title?: string;
  description?: string;
  children?: ReactNode;
  headerAction?: ReactNode;
  footer?: ReactNode;
  loading?: boolean;
  empty?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIcon?: ReactNode;
  className?: string;
  contentClassName?: string;
};

export function WidgetCard({
  title,
  description,
  children,
  headerAction,
  footer,
  loading = false,
  empty = false,
  emptyTitle = "No data available",
  emptyDescription,
  emptyIcon,
  className,
  contentClassName,
}: WidgetCardProps) {
  const hasHeader = title || description || headerAction;

  return (
    <Card
      className={cn(
        "overflow-hidden rounded-2xl border-border-subtle shadow-soft transition-shadow duration-base hover:shadow-card",
        className
      )}
    >
      {hasHeader ? (
        <CardHeader className="flex flex-row items-start justify-between gap-4 border-b border-border-subtle/70 bg-surface-soft/60">
          <div className="space-y-1">
            {title ? <CardTitle className="text-title">{title}</CardTitle> : null}
            {description ? <CardDescription>{description}</CardDescription> : null}
          </div>
          {headerAction ? <div className="shrink-0">{headerAction}</div> : null}
        </CardHeader>
      ) : null}

      <CardContent className={cn(hasHeader ? "pt-6" : "pt-6", contentClassName)}>
        {loading ? (
          <div className="space-y-3">
            <Skeleton className="h-5 w-1/3 rounded-lg" />
            <Skeleton className="h-28 w-full rounded-xl" />
            <Skeleton className="h-4 w-2/3 rounded-lg" />
          </div>
        ) : empty ? (
          <EmptyState
            icon={emptyIcon}
            title={emptyTitle}
            description={emptyDescription}
            className="border-0 bg-transparent px-0 py-6 shadow-none"
          />
        ) : (
          children
        )}
      </CardContent>

      {footer && !loading && !empty ? <CardFooter>{footer}</CardFooter> : null}
    </Card>
  );
}
