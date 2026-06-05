"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";

import { ProductCategoryFilter, type ProductAvailabilityFilter } from "@/components/menu/product-category-filter";
import { ProductImage } from "@/components/menu/product-image";
import { ProductProfitBadge } from "@/components/menu/product-profit-badge";
import { ProductStatusBadge } from "@/components/menu/product-status-badge";
import { DataTable } from "@/components/tables/data-table";
import { RowActionsMenu } from "@/components/tables/row-actions-menu";
import { StatusBadge } from "@/components/tables/status-badge";
import { TableToolbar } from "@/components/tables/table-toolbar";
import { formatSar } from "@/lib/money/format-money";
import type { MenuCategory, MenuProduct } from "@/types/menu";

type MenuProductsTableProps = {
  data: MenuProduct[];
  categories: MenuCategory[];
  locale?: "en" | "ar";
  searchValue: string;
  onSearchChange: (value: string) => void;
  categoryValue: string;
  availabilityValue: ProductAvailabilityFilter;
  onCategoryChange: (value: string) => void;
  onAvailabilityChange: (value: ProductAvailabilityFilter) => void;
};

function getStockTone(stockStatus: MenuProduct["stockStatus"]) {
  switch (stockStatus) {
    case "in_stock":
      return "success" as const;
    case "low_stock":
      return "warning" as const;
    default:
      return "danger" as const;
  }
}

export function MenuProductsTable({
  data,
  categories,
  locale = "en",
  searchValue,
  onSearchChange,
  categoryValue,
  availabilityValue,
  onCategoryChange,
  onAvailabilityChange,
}: MenuProductsTableProps) {
  const categoryNameMap = React.useMemo(
    () =>
      new Map(
        categories.map((category) => [
          category.id,
          locale === "ar" ? category.nameAr : category.name,
        ])
      ),
    [categories, locale]
  );

  const columns = React.useMemo<ColumnDef<MenuProduct>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Product",
        cell: ({ row }) => {
          const product = row.original;

          return (
            <div className="flex min-w-[18rem] items-start gap-3">
              <ProductImage
                src={product.imageUrl}
                alt={product.name}
                variantKey={`${product.categoryId} ${product.name}`}
                className="h-16 w-16 rounded-2xl border border-border-subtle bg-surface-soft shadow-soft"
                sizes="56px"
                fallbackLabel=""
              />

              <div className="space-y-1.5">
                <p className="text-body font-semibold text-text-primary">{product.name}</p>
                <p className="text-body-small text-text-secondary">{product.nameAr}</p>
                {product.tags.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {product.tags.slice(0, 2).map((tag) => (
                      <span
                        key={`${product.id}-${tag}`}
                        className="rounded-pill bg-surface-soft px-2 py-0.5 text-micro font-medium text-text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "categoryId",
        header: "Category",
        cell: ({ row }) => (
          <span className="rounded-pill bg-primary-soft px-3 py-1 text-body-small font-semibold text-primary">
            {categoryNameMap.get(row.original.categoryId) ?? row.original.categoryId}
          </span>
        ),
      },
      {
        accessorKey: "basePrice",
        header: "Price",
        cell: ({ row }) => (
          <span className="rounded-xl bg-surface-soft px-3 py-2 font-semibold text-text-primary shadow-soft">
            {formatSar(row.original.basePrice)}
          </span>
        ),
      },
      {
        id: "costMargin",
        header: "Cost / Margin",
        cell: ({ row }) => (
          <div className="space-y-2">
            <p className="text-body-small text-text-secondary">
              Cost {formatSar(row.original.costPrice)}
            </p>
            <ProductProfitBadge marginPercentage={row.original.marginPercentage} />
          </div>
        ),
      },
      {
        accessorKey: "preparationTimeMinutes",
        header: "Prep Time",
        cell: ({ row }) => (
          <span className="rounded-pill bg-surface-soft px-3 py-1 text-body-small font-medium text-text-secondary">
            {row.original.preparationTimeMinutes} min
          </span>
        ),
      },
      {
        id: "availability",
        header: "Availability",
        cell: ({ row }) => <ProductStatusBadge isAvailable={row.original.isAvailable} />,
      },
      {
        accessorKey: "stockStatus",
        header: "Stock Status",
        cell: ({ row }) => (
          <StatusBadge
            label={row.original.stockStatus.replaceAll("_", " ")}
            tone={getStockTone(row.original.stockStatus)}
          />
        ),
      },
      {
        id: "actions",
        header: "Actions",
        cell: () => (
          <RowActionsMenu
            label="Product actions"
            items={[
              { label: "View product", onSelect: () => undefined },
              { label: "Edit product", onSelect: () => undefined },
              { label: "Toggle availability", onSelect: () => undefined },
            ]}
          />
        ),
      },
    ],
    [categoryNameMap]
  );

  return (
    <DataTable<MenuProduct, unknown>
      columns={columns}
      data={data}
      caption="Menu products management table"
      emptyTitle="No products match the current filters"
      emptyDescription="Try adjusting the search query, category filter, or availability filter."
      toolbar={
        <TableToolbar
          searchValue={searchValue}
          onSearchChange={onSearchChange}
          searchPlaceholder="Search by product name, Arabic name, or tag..."
          filters={
            <ProductCategoryFilter
              categories={categories}
              locale={locale}
              categoryValue={categoryValue}
              availabilityValue={availabilityValue}
              onCategoryChange={onCategoryChange}
              onAvailabilityChange={onAvailabilityChange}
            />
          }
        />
      }
      getRowId={(row) => row.id}
      initialPageSize={10}
      rowClassName={(row) => (!row.isAvailable ? "opacity-75" : undefined)}
    />
  );
}
