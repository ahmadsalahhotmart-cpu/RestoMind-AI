"use client";

import type { Table } from "@tanstack/react-table";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/utils/cn";

type PaginationBarProps<TData> = {
  table: Table<TData>;
  pageSizeOptions?: number[];
  totalCount?: number;
  className?: string;
};

export function PaginationBar<TData>({
  table,
  pageSizeOptions = [5, 10, 20, 50],
  totalCount,
  className,
}: PaginationBarProps<TData>) {
  const pagination = table.getState().pagination;
  const rowCount = totalCount ?? table.getFilteredRowModel().rows.length;
  const start = rowCount === 0 ? 0 : pagination.pageIndex * pagination.pageSize + 1;
  const end = Math.min((pagination.pageIndex + 1) * pagination.pageSize, rowCount);

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-2xl border border-border-subtle bg-surface p-4 shadow-soft lg:flex-row lg:items-center lg:justify-between",
        className
      )}
    >
      <div className="flex flex-wrap items-center gap-3 text-body-small text-text-secondary">
        <span>
          Showing <span className="font-medium text-text-primary">{start}</span> to{" "}
          <span className="font-medium text-text-primary">{end}</span> of{" "}
          <span className="font-medium text-text-primary">{rowCount}</span>
        </span>

        <div className="flex items-center gap-2">
          <span>Rows per page</span>
          <div className="w-24">
            <Select
              value={String(pagination.pageSize)}
              onChange={(event) => table.setPageSize(Number(event.target.value))}
            >
              {pageSizeOptions.map((pageSize) => (
                <option key={pageSize} value={pageSize}>
                  {pageSize}
                </option>
              ))}
            </Select>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 lg:justify-end">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>

        <span className="min-w-24 text-center text-body-small text-text-secondary">
          Page <span className="font-medium text-text-primary">{pagination.pageIndex + 1}</span> of{" "}
          <span className="font-medium text-text-primary">{table.getPageCount() || 1}</span>
        </span>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
