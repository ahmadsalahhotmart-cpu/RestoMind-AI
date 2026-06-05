import { StatusBadge } from "@/components/tables/status-badge";
import type { InvoiceStatus, TransactionStatus } from "@/types/finance";

type FinanceStatus = InvoiceStatus | TransactionStatus;

type FinanceStatusBadgeProps = {
  status: FinanceStatus;
};

function getStatusTone(status: FinanceStatus) {
  switch (status) {
    case "completed":
    case "paid":
      return "success" as const;
    case "due_soon":
    case "pending":
      return "warning" as const;
    case "overdue":
    case "failed":
      return "danger" as const;
    default:
      return "default" as const;
  }
}

function getStatusLabel(status: FinanceStatus) {
  switch (status) {
    case "due_soon":
      return "Due soon";
    default:
      return status.replaceAll("_", " ");
  }
}

export function FinanceStatusBadge({ status }: FinanceStatusBadgeProps) {
  return <StatusBadge label={getStatusLabel(status)} tone={getStatusTone(status)} />;
}
