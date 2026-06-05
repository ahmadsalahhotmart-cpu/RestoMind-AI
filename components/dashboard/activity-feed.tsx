import type { ReactNode } from "react";

import { EmptyState } from "@/components/ui/empty-state";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/cn";

export type ActivityFeedItem = {
  id: string;
  title: string;
  description?: string;
  timestamp?: string;
  icon?: ReactNode;
  meta?: ReactNode;
};

type ActivityFeedProps = {
  title?: string;
  items: ActivityFeedItem[];
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIcon?: ReactNode;
  className?: string;
};

export function ActivityFeed({
  title = "Recent Activity",
  items,
  loading = false,
  emptyTitle = "No activity yet",
  emptyDescription,
  emptyIcon,
  className,
}: ActivityFeedProps) {
  const empty = !loading && items.length === 0;

  return (
    <Card
      className={cn(
        "overflow-hidden rounded-2xl border-border-subtle shadow-soft transition-shadow duration-base hover:shadow-card",
        className
      )}
    >
      <CardHeader className="border-b border-border-subtle/70 bg-surface-soft/60">
        <CardTitle className="text-title">{title}</CardTitle>
      </CardHeader>

      <CardContent className="p-5">
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="flex items-start gap-3">
                <Skeleton className="h-10 w-10 rounded-xl" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-2/3 rounded-lg" />
                  <Skeleton className="h-4 w-full rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        ) : empty ? (
          <EmptyState
            icon={emptyIcon}
            title={emptyTitle}
            description={emptyDescription}
            className="border-0 bg-transparent px-0 py-6 shadow-none"
          />
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="group flex items-start gap-3 rounded-2xl border border-border-subtle bg-surface p-4 shadow-soft transition-colors duration-fast hover:bg-surface-soft"
              >
                {item.icon ? (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary shadow-soft transition-transform duration-fast group-hover:scale-105">
                    {item.icon}
                  </div>
                ) : null}

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="text-body font-semibold text-text-primary">
                      {item.title}
                    </p>
                    {item.meta ? <div className="shrink-0">{item.meta}</div> : null}
                  </div>

                  {item.description ? (
                    <p className="text-body-small text-text-secondary">
                      {item.description}
                    </p>
                  ) : null}

                  {item.timestamp ? (
                    <p className="text-caption text-text-muted">{item.timestamp}</p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
