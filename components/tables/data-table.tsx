"use client";

import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type ColumnDef,
  type PaginationState,
  type SortingState,
  useReactTable,
} from "@tanstack/react-table";
import { Table2 } from "lucide-react";

import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/cn";

import { PaginationBar } from "./pagination-bar";

type DataTableProps<TData, TValue> = {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  caption?: string;
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  toolbar?: React.ReactNode;
  pageSizeOptions?: number[];
  initialPageSize?: number;
  className?: string;
  tableClassName?: string;
  rowClassName?: (row: TData) => string | undefined;
  getRowId?: (originalRow: TData, index: number, parent?: unknown) => string;
};

export function DataTable<TData, TValue>({
  columns,
  data,
  caption,
  loading = false,
  emptyTitle = "No results found",
  emptyDescription = "Try adjusting your search or filters.",
  toolbar,
  pageSizeOptions = [5, 10, 20, 50],
  initialPageSize = 10,
  className,
  tableClassName,
  rowClassName,
  getRowId,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: initialPageSize,
  });

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      globalFilter,
      pagination,
    },
    getRowId,
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    globalFilterFn: "includesString",
  });

  const visibleColumnCount = table.getVisibleLeafColumns().length || columns.length;
  const rows = table.getRowModel().rows;
  const isEmpty = !loading && rows.length === 0;

  return (
    <div className={cn("space-y-4", className)}>
      {toolbar}

      <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-card">
        <div className="overflow-x-auto">
          <table className={cn("min-w-full border-separate border-spacing-0", tableClassName)}>
            {caption ? <caption className="sr-only">{caption}</caption> : null}

            <thead className="bg-surface-soft/90">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      scope="col"
                      className="border-b border-border-subtle px-4 py-3 text-start text-caption font-semibold uppercase tracking-[0.08em] text-text-muted"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>

            <tbody>
              {loading
                ? Array.from({ length: Math.min(pagination.pageSize, 5) }).map((_, rowIndex) => (
                    <tr key={`skeleton-${rowIndex}`}>
                      {Array.from({ length: visibleColumnCount }).map((__, columnIndex) => (
                        <td
                          key={`skeleton-cell-${rowIndex}-${columnIndex}`}
                          className="border-b border-border-subtle px-4 py-4 last:border-b-0"
                        >
                          <Skeleton className="h-5 w-full rounded-lg" />
                        </td>
                      ))}
                    </tr>
                  ))
                : isEmpty
                  ? (
                      <tr>
                        <td colSpan={visibleColumnCount} className="p-6">
                          <EmptyState
                            icon={<Table2 className="h-6 w-6" />}
                            title={emptyTitle}
                            description={emptyDescription}
                            className="border-0 bg-transparent py-10 shadow-none"
                          />
                        </td>
                      </tr>
                    )
                  : rows.map((row) => (
                      <tr
                        key={row.id}
                        className={cn(
                          "group transition-colors duration-fast odd:bg-surface even:bg-surface-soft/25 hover:bg-primary-soft/40",
                          rowClassName?.(row.original)
                        )}
                      >
                        {row.getVisibleCells().map((cell) => (
                          <td
                            key={cell.id}
                            className="border-b border-border-subtle px-4 py-4 align-top text-body text-text-primary last:border-b-0"
                          >
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </td>
                        ))}
                      </tr>
                    ))}
            </tbody>
          </table>
        </div>
      </div>

      <PaginationBar
        table={table}
        pageSizeOptions={pageSizeOptions}
        totalCount={table.getFilteredRowModel().rows.length}
      />
    </div>
  );
}
