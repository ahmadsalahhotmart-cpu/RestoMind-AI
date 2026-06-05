"use client";

import * as React from "react";
import { Layers3, Search, ShoppingBag } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { CartPanel } from "@/components/smart-order-desk/cart-panel";
import { CategoryChipRow } from "@/components/menu/category-chip-row";
import { ProductGrid } from "@/components/menu/product-grid";
import { ProductOrderCard } from "@/components/menu/product-order-card";
import { useDirection } from "@/hooks/use-direction";
import type { SmartOrderDeskData } from "@/lib/data/smart-order-desk";
import { buildCartLineId } from "@/lib/utils/order-line-items";
import { useOrderCartStore } from "@/stores/order-cart-store";

type SmartOrderDeskProps = {
  initialData: SmartOrderDeskData;
};

export function SmartOrderDesk({ initialData }: SmartOrderDeskProps) {
  const { categories, products } = initialData;
  const { locale } = useDirection();
  const [selectedCategoryId, setSelectedCategoryId] = React.useState<string | null>(null);

  const items = useOrderCartStore((state) => state.items);
  const addProduct = useOrderCartStore((state) => state.addProduct);
  const updateQuantity = useOrderCartStore((state) => state.updateQuantity);

  const sortedCategories = React.useMemo(
    () => [...categories].sort((left, right) => left.sortOrder - right.sortOrder),
    [categories]
  );

  const filteredProducts = React.useMemo(() => {
    return [...products]
      .filter((product) => product.isActive)
      .filter((product) => !selectedCategoryId || product.categoryId === selectedCategoryId)
      .sort((left, right) => right.popularityScore - left.popularityScore);
  }, [products, selectedCategoryId]);

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Operations"
        title="Smart Order Desk"
        description="Assemble dine-in, takeaway, and delivery orders from one operational workspace using reusable menu components and the shared cart store."
        meta={
          <div className="flex items-center gap-2 rounded-2xl border border-border-subtle bg-surface-soft px-3 py-2 text-body-small font-medium text-text-secondary">
            <ShoppingBag className="h-4 w-4 text-primary" />
            <span>{filteredProducts.length} products ready</span>
          </div>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_28rem]">
        <section className="space-y-5">
          <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-card">
            <div className="flex flex-col gap-4 border-b border-border-subtle bg-surface-soft/70 p-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-soft">
                  <Layers3 className="h-5 w-5" />
                </span>
                <div className="space-y-1">
                  <p className="text-title font-semibold text-text-primary">Menu Categories</p>
                  <p className="text-body-small text-text-secondary">
                    Filter products by active category before adding them to the current order.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-pill border border-border-subtle bg-surface px-3 py-2 text-caption font-medium text-text-secondary shadow-soft">
                <Search className="h-4 w-4" />
                <span>{sortedCategories.length} active categories</span>
              </div>
            </div>

            <div className="p-5">
              <CategoryChipRow
                categories={sortedCategories}
                selectedCategoryId={selectedCategoryId}
                onSelect={setSelectedCategoryId}
                locale={locale}
                allLabel={locale === "ar" ? "الكل" : "All"}
              />
            </div>
          </div>

          <ProductGrid
            itemCount={filteredProducts.length}
            emptyTitle="No products in this category"
            emptyDescription="Try switching to another category to continue building the order."
            className="gap-5"
          >
            {filteredProducts.map((product) => {
              const baseLineId = buildCartLineId(product.id, []);
              const existingItem = items.find((item) => item.id === baseLineId);

              return (
                <ProductOrderCard
                  key={product.id}
                  product={product}
                  locale={locale}
                  currency="SAR"
                  quantity={existingItem?.quantity}
                  onAdd={(nextProduct) => addProduct(nextProduct)}
                  onQuantityChange={(quantity) => {
                    if (!existingItem) {
                      addProduct(product, { quantity });
                      return;
                    }

                    updateQuantity(existingItem.id, quantity);
                  }}
                  showDescription
                  disabled={!product.isAvailable}
                  className="rounded-2xl border-border-subtle shadow-soft transition-shadow duration-base hover:shadow-card"
                />
              );
            })}
          </ProductGrid>
        </section>

        <aside>
          <CartPanel />
        </aside>
      </div>
    </div>
  );
}
