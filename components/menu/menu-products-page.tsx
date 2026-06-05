"use client";

import * as React from "react";
import { AlertTriangle, CheckCircle2, PackageSearch } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { MenuProductsTable } from "@/components/menu/menu-products-table";
import type { ProductAvailabilityFilter } from "@/components/menu/product-category-filter";
import { Card, CardContent } from "@/components/ui/card";
import { useDirection } from "@/hooks/use-direction";
import type { MenuProductsData } from "@/lib/data/menu";

type MenuProductsPageProps = {
  initialData: MenuProductsData;
};

export function MenuProductsPage({ initialData }: MenuProductsPageProps) {
  const { categories, products } = initialData;
  const { locale } = useDirection();
  const [search, setSearch] = React.useState("");
  const [categoryId, setCategoryId] = React.useState<string>("all");
  const [availability, setAvailability] =
    React.useState<ProductAvailabilityFilter>("all");

  const filteredProducts = React.useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        !searchValue ||
        product.name.toLowerCase().includes(searchValue) ||
        product.nameAr.includes(searchValue) ||
        product.tags.some((tag) => tag.toLowerCase().includes(searchValue));

      const matchesCategory = categoryId === "all" || product.categoryId === categoryId;

      const matchesAvailability =
        availability === "all"
          ? true
          : availability === "available"
            ? product.isAvailable
            : availability === "unavailable"
              ? !product.isAvailable
              : product.stockStatus === availability;

      return matchesSearch && matchesCategory && matchesAvailability;
    });
  }, [availability, categoryId, products, search]);

  const totalProducts = products.length;
  const availableProducts = products.filter((product) => product.isAvailable).length;
  const stockAttentionCount = products.filter(
    (product) => product.stockStatus === "low_stock" || product.stockStatus === "out_of_stock"
  ).length;

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Menu Management"
        title="Menu Products"
        description="Review product pricing, margin health, preparation time, and availability from one menu workspace."
        meta={
          <div className="flex items-center gap-2 rounded-2xl border border-border-subtle bg-surface-soft px-3 py-2 text-body-small font-medium text-text-secondary">
            <PackageSearch className="h-4 w-4 text-primary" />
            <span>{filteredProducts.length} visible products</span>
          </div>
        }
      />

      <section className="grid gap-5 md:grid-cols-3">
        <SummaryCard
          label="Total Products"
          value={totalProducts}
          tone="default"
          icon={<PackageSearch className="h-5 w-5" />}
        />
        <SummaryCard
          label="Currently Available"
          value={availableProducts}
          tone="success"
          icon={<CheckCircle2 className="h-5 w-5" />}
        />
        <SummaryCard
          label="Stock Attention"
          value={stockAttentionCount}
          tone="warning"
          icon={<AlertTriangle className="h-5 w-5" />}
        />
      </section>

      <MenuProductsTable
        data={filteredProducts}
        categories={categories}
        locale={locale}
        searchValue={search}
        onSearchChange={setSearch}
        categoryValue={categoryId}
        availabilityValue={availability}
        onCategoryChange={setCategoryId}
        onAvailabilityChange={setAvailability}
      />
    </div>
  );
}

type SummaryCardProps = {
  label: string;
  value: number;
  tone: "default" | "success" | "warning";
  icon: React.ReactNode;
};

function SummaryCard({ label, value, tone, icon }: SummaryCardProps) {
  const toneClassName =
    tone === "success"
      ? "before:bg-accent-success"
      : tone === "warning"
        ? "before:bg-accent-warning"
        : "before:bg-primary";
  const iconClassName =
    tone === "success"
      ? "bg-accent-success-soft text-accent-success"
      : tone === "warning"
        ? "bg-accent-warning-soft text-accent-warning"
        : "bg-primary-soft text-primary";

  return (
    <Card className={`relative overflow-hidden rounded-2xl border-border-subtle shadow-soft before:absolute before:inset-y-5 before:start-0 before:w-1 before:rounded-e-pill ${toneClassName}`}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5">
            <p className="text-caption font-medium uppercase tracking-[0.08em] text-text-secondary">
              {label}
            </p>
            <p className="text-h2 font-semibold tracking-[-0.03em] text-text-primary">{value}</p>
          </div>

          <div className={`rounded-2xl px-3 py-3 text-body-small font-semibold shadow-soft ${iconClassName}`}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
