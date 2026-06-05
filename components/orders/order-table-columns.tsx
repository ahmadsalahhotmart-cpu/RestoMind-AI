"use client";

import type { ColumnDef } from "@tanstack/react-table";

import { RowActionsMenu } from "@/components/tables/row-actions-menu";
import { formatDateTime } from "@/lib/dates/format-date";
import { formatSar } from "@/lib/money/format-money";
import type { Order } from "@/types/order";

import { OrderModeBadge } from "./order-mode-badge";
import { OrderSourceBadge } from "./order-source-badge";
import { OrderStatusBadge } from "./order-status-badge";

type OrderTableColumnOptions = {
  getBranchName: (branchId: string) => string;
};

export function getOrderTableColumns({
  getBranchName,
}: OrderTableColumnOptions): ColumnDef<Order>[] {
  return [
    {
      accessorKey: "orderNumber",
      header: "Order",
      cell: ({ row }) => (
        <div className="flex min-w-[9rem] items-start gap-3">
          <span className="mt-0.5 h-9 w-1 rounded-pill bg-primary" />
          <div className="space-y-1">
            <p className="text-body font-semibold text-text-primary">
              {row.original.orderNumber}
            </p>
            <p className="text-body-small text-text-secondary">
              {row.original.itemsCount} items
            </p>
          </div>
        </div>
      ),
    },
    {
      accessorKey: "customerName",
      header: "Customer",
      cell: ({ row }) => (
        <div className="space-y-1">
          <p className="font-semibold text-text-primary">{row.original.customerName}</p>
          <p className="text-body-small text-text-secondary">
            {row.original.customerNameAr}
          </p>
        </div>
      ),
    },
    {
      accessorKey: "branchId",
      header: "Branch",
      cell: ({ row }) => (
        <span className="text-body text-text-secondary">
          {getBranchName(row.original.branchId)}
        </span>
      ),
    },
    {
      accessorKey: "source",
      header: "Source",
      cell: ({ row }) => <OrderSourceBadge source={row.original.source} />,
    },
    {
      accessorKey: "mode",
      header: "Mode",
      cell: ({ row }) => <OrderModeBadge mode={row.original.mode} />,
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <OrderStatusBadge status={row.original.status} />,
    },
    {
      accessorKey: "total",
      header: "Total",
      cell: ({ row }) => (
        <span className="rounded-xl bg-surface-soft px-3 py-2 font-semibold text-text-primary shadow-soft">
          {formatSar(row.original.total)}
        </span>
      ),
    },
    {
      accessorKey: "createdAt",
      header: "Created",
      cell: ({ row }) => (
        <span className="text-body-small text-text-secondary">
          {formatDateTime(row.original.createdAt)}
        </span>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <RowActionsMenu
          label="Order actions"
          items={[
            { label: "View details", href: `/app/orders/${row.original.id}` },
            { label: "Mark as ready", onSelect: () => {} },
            { label: "Contact customer", onSelect: () => {} },
          ]}
        />
      ),
      enableSorting: false,
    },
  ];
}
