import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/cn";
import type { ProductStockStatus } from "@/types/menu";

type AvailabilityLabels = {
  inStock: string;
  lowStock: string;
  outOfStock: string;
  unavailable: string;
};

const DEFAULT_LABELS: AvailabilityLabels = {
  inStock: "In stock",
  lowStock: "Low stock",
  outOfStock: "Out of stock",
  unavailable: "Unavailable",
};

type AvailabilityLabelProps = {
  stockStatus: ProductStockStatus;
  isAvailable?: boolean;
  labels?: Partial<AvailabilityLabels>;
  className?: string;
};

export function AvailabilityLabel({
  stockStatus,
  isAvailable = true,
  labels,
  className,
}: AvailabilityLabelProps) {
  const resolvedLabels = { ...DEFAULT_LABELS, ...labels };

  if (!isAvailable) {
    return (
      <Badge variant="danger" className={className}>
        {resolvedLabels.unavailable}
      </Badge>
    );
  }

  if (stockStatus === "out_of_stock") {
    return (
      <Badge variant="danger" className={className}>
        {resolvedLabels.outOfStock}
      </Badge>
    );
  }

  if (stockStatus === "low_stock") {
    return (
      <Badge variant="warning" className={className}>
        {resolvedLabels.lowStock}
      </Badge>
    );
  }

  return (
    <Badge variant="success" className={cn("whitespace-nowrap", className)}>
      {resolvedLabels.inStock}
    </Badge>
  );
}
