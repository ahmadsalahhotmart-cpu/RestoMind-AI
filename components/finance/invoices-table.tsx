"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";

import { DataTable } from "@/components/tables/data-table";
import { FinanceStatusBadge } from "@/components/finance/finance-status-badge";
import { formatShortDate } from "@/lib/dates/format-date";
import { formatCurrency } from "@/lib/money/format-money";
import type { FinancialTransaction, Invoice } from "@/types/finance";

type FinanceRecord =
  | {
      id: string;
      kind: "invoice";
      primary: string;
      secondary: string;
      reference: string;
      amount: number;
      currency: string;
      status: Invoice["status"];
      dateLabel: string;
      dateValue: string;
    }
  | {
      id: string;
      kind: "transaction";
      primary: string;
      secondary: string;
      reference: string;
      amount: number;
      currency: string;
      status: FinancialTransaction["status"];
      dateLabel: string;
      dateValue: string;
    };

type InvoicesTableProps = {
  invoices: Invoice[];
  transactions: FinancialTransaction[];
  locale?: "en" | "ar";
};

export function InvoicesTable({
  invoices,
  transactions,
  locale = "en",
}: InvoicesTableProps) {
  const records = React.useMemo<FinanceRecord[]>(() => {
    const invoiceRecords: FinanceRecord[] = invoices.map((invoice) => ({
      id: invoice.id,
      kind: "invoice",
      primary: locale === "ar" ? invoice.supplierNameAr : invoice.supplierName,
      secondary: locale === "ar" ? invoice.supplierName : invoice.supplierNameAr,
      reference: invoice.invoiceNumber,
      amount: invoice.total,
      currency: invoice.currency,
      status: invoice.status,
      dateLabel: "Due",
      dateValue: invoice.dueDate,
    }));

    const transactionRecords: FinanceRecord[] = transactions.map((transaction) => ({
      id: transaction.id,
      kind: "transaction",
      primary: locale === "ar" ? transaction.descriptionAr : transaction.description,
      secondary: locale === "ar" ? transaction.description : transaction.descriptionAr,
      reference: transaction.source.replaceAll("_", " "),
      amount: transaction.amount,
      currency: transaction.currency,
      status: transaction.status,
      dateLabel: "Date",
      dateValue: transaction.transactionDate,
    }));

    return [...invoiceRecords, ...transactionRecords].sort(
      (left, right) => new Date(right.dateValue).getTime() - new Date(left.dateValue).getTime()
    );
  }, [invoices, locale, transactions]);

  const columns = React.useMemo<ColumnDef<FinanceRecord>[]>(
    () => [
      {
        id: "record",
        header: "Record",
        cell: ({ row }) => (
          <div className="flex min-w-[18rem] items-start gap-3">
            <span className={row.original.kind === "invoice" ? "mt-0.5 h-9 w-1 rounded-pill bg-accent-finance" : "mt-0.5 h-9 w-1 rounded-pill bg-primary"} />
            <div className="space-y-1">
              <p className="text-body font-semibold text-text-primary">{row.original.primary}</p>
              <p className="text-body-small text-text-secondary">{row.original.secondary}</p>
            </div>
          </div>
        ),
      },
      {
        accessorKey: "kind",
        header: "Type",
        cell: ({ row }) => (
          <div className="space-y-1.5">
            <p className="inline-flex rounded-pill bg-surface-soft px-3 py-1 text-body-small font-semibold capitalize text-text-primary">
              {row.original.kind}
            </p>
            <p className="text-body-small capitalize text-text-secondary">{row.original.reference}</p>
          </div>
        ),
      },
      {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ row }) => (
          <span className="rounded-xl bg-surface-soft px-3 py-2 font-semibold text-text-primary shadow-soft">
            {formatCurrency(row.original.amount, { currency: row.original.currency })}
          </span>
        ),
      },
      {
        id: "status",
        header: "Status",
        cell: ({ row }) => <FinanceStatusBadge status={row.original.status} />,
      },
      {
        id: "date",
        header: "Date / Due",
        cell: ({ row }) => (
          <div className="space-y-1 text-body-small">
            <p className="font-semibold text-text-primary">{row.original.dateLabel}</p>
            <p className="text-text-secondary">{formatShortDate(row.original.dateValue)}</p>
          </div>
        ),
      },
    ],
    []
  );

  return (
    <DataTable<FinanceRecord, unknown>
      columns={columns}
      data={records}
      caption="Finance records table"
      emptyTitle="No finance records available"
      emptyDescription="Invoices and transactions will appear here when finance data is available."
      getRowId={(row) => row.id}
      initialPageSize={8}
      rowClassName={(row) =>
        row.kind === "invoice" && row.status === "overdue"
          ? "bg-accent-danger-soft/50"
          : undefined
      }
    />
  );
}
