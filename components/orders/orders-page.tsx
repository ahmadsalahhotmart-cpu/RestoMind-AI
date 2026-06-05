"use client";

import * as React from "react";
import { ClipboardList } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { DataTable } from "@/components/tables/data-table";
import { TableToolbar } from "@/components/tables/table-toolbar";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { OrdersData } from "@/lib/data/orders";
import type { Order, OrderMode, OrderSource, OrderStatus } from "@/types/order";

import { OrderFilters } from "./order-filters";
import { getOrderTableColumns } from "./order-table-columns";

type StatusFilter = OrderStatus | "all";

const statusFilterOptions: readonly { label: string; value: StatusFilter }[] = [
  { label: "All Orders", value: "all" },
  { label: "New", value: "new" },
  { label: "Preparing", value: "preparing" },
  { label: "Ready", value: "ready" },
  { label: "Delayed", value: "delayed" },
] as const;

function getStatusTabClassName(value: StatusFilter) {
  switch (value) {
    case "new":
      return "data-[state=active]:bg-primary-soft data-[state=active]:text-primary";
    case "preparing":
      return "data-[state=active]:bg-accent-warning-soft data-[state=active]:text-accent-warning";
    case "ready":
      return "data-[state=active]:bg-accent-success-soft data-[state=active]:text-accent-success";
    case "delayed":
      return "data-[state=active]:bg-accent-danger-soft data-[state=active]:text-accent-danger";
    default:
      return "data-[state=active]:bg-primary-soft data-[state=active]:text-primary";
  }
}

type OrdersPageProps = {
  initialData: OrdersData;
};

export function OrdersPage({ initialData }: OrdersPageProps) {
  const { orders, branches } = initialData;
  const [search, setSearch] = React.useState("");
  const [status, setStatus] = React.useState<StatusFilter>("all");
  const [branchId, setBranchId] = React.useState<string>("all");
  const [source, setSource] = React.useState<OrderSource | "all">("all");
  const [mode, setMode] = React.useState<OrderMode | "all">("all");

  const branchOptions = React.useMemo(
    () => branches.map((branch) => ({ value: branch.id, label: branch.name })),
    [branches]
  );

  const branchNameMap = React.useMemo(
    () => new Map(branches.map((branch) => [branch.id, branch.name])),
    [branches]
  );

  const filteredOrders = React.useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesSearch =
        !searchValue ||
        order.orderNumber.toLowerCase().includes(searchValue) ||
        order.customerName.toLowerCase().includes(searchValue) ||
        order.customerNameAr.includes(searchValue);

      const matchesStatus = status === "all" || order.status === status;
      const matchesBranch = branchId === "all" || order.branchId === branchId;
      const matchesSource = source === "all" || order.source === source;
      const matchesMode = mode === "all" || order.mode === mode;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesBranch &&
        matchesSource &&
        matchesMode
      );
    });
  }, [branchId, mode, orders, search, source, status]);

  const columns = React.useMemo(
    () =>
      getOrderTableColumns({
        getBranchName: (value) => branchNameMap.get(value) ?? value,
      }),
    [branchNameMap]
  );

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Operations"
        title="Orders Management"
        description="Monitor order flow, track operational status, and review order intake across channels from one reusable data table foundation."
        meta={
          <div className="flex items-center gap-2 rounded-2xl border border-border-subtle bg-surface-soft px-3 py-2 text-body-small font-medium text-text-secondary">
            <ClipboardList className="h-4 w-4 text-primary" />
            <span>{filteredOrders.length} visible orders</span>
          </div>
        }
      />

      <section className="space-y-4">
        <Tabs
          value={status}
          defaultValue="all"
          onValueChange={(value) => setStatus(value as StatusFilter)}
        >
          <TabsList className="w-full justify-start overflow-x-auto rounded-2xl bg-surface p-1.5 shadow-soft">
            {statusFilterOptions.map((option) => (
              <TabsTrigger
                key={option.value}
                value={option.value}
                className={`shrink-0 rounded-xl px-4 py-2.5 font-semibold shadow-none data-[state=active]:shadow-soft ${getStatusTabClassName(option.value)}`}
              >
                {option.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <DataTable<Order, unknown>
          columns={columns}
          data={filteredOrders}
          caption="Orders management table"
          emptyTitle="No orders match the current filters"
          emptyDescription="Try adjusting search, status, branch, source, or mode filters."
          toolbar={
            <TableToolbar
              searchValue={search}
              onSearchChange={setSearch}
              searchPlaceholder="Search by order number or customer..."
              filters={
                <OrderFilters
                  branchValue={branchId}
                  sourceValue={source}
                  modeValue={mode}
                  branchOptions={branchOptions}
                  onBranchChange={setBranchId}
                  onSourceChange={setSource}
                  onModeChange={setMode}
                />
              }
            />
          }
          getRowId={(row) => row.id}
          initialPageSize={10}
        />
      </section>
    </div>
  );
}
