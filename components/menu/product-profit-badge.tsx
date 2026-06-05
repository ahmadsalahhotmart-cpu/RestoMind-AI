import { StatusBadge } from "@/components/tables/status-badge";

type ProductProfitBadgeProps = {
  marginPercentage: number;
};

function getProfitTone(marginPercentage: number) {
  if (marginPercentage >= 60) {
    return "success" as const;
  }

  if (marginPercentage >= 45) {
    return "warning" as const;
  }

  return "danger" as const;
}

export function ProductProfitBadge({ marginPercentage }: ProductProfitBadgeProps) {
  return (
    <StatusBadge
      label={`${marginPercentage.toFixed(1)}% margin`}
      tone={getProfitTone(marginPercentage)}
    />
  );
}
