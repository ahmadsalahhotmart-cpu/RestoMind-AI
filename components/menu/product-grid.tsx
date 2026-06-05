import type { ReactNode } from "react";

import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/cn";

type ProductGridProps = {
  children: ReactNode;
  itemCount: number;
  loading?: boolean;
  loadingCount?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
};

export function ProductGrid({
  children,
  itemCount,
  loading = false,
  loadingCount = 8,
  emptyTitle = "No products found",
  emptyDescription = "Try changing category or search filters.",
  className,
}: ProductGridProps) {
  if (loading) {
    return (
      <div className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3", className)}>
        {Array.from({ length: loadingCount }).map((_, index) => (
          <Skeleton key={`product-grid-loading-${index}`} className="h-72 rounded-xl" />
        ))}
      </div>
    );
  }

  if (itemCount === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3", className)}>
      {children}
    </div>
  );
}
