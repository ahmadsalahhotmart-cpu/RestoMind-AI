import { StatusBadge } from "@/components/tables/status-badge";

type ProductStatusBadgeProps = {
  isAvailable: boolean;
};

export function ProductStatusBadge({ isAvailable }: ProductStatusBadgeProps) {
  return (
    <StatusBadge
      label={isAvailable ? "Available" : "Unavailable"}
      tone={isAvailable ? "success" : "danger"}
    />
  );
}
