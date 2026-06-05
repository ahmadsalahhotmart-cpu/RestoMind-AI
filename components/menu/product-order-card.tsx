"use client";

import * as React from "react";

import { AvailabilityLabel } from "@/components/menu/availability-label";
import { ModifierTrigger } from "@/components/menu/modifier-trigger";
import { ProductImage } from "@/components/menu/product-image";
import { QuantityStepper } from "@/components/menu/quantity-stepper";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/money/format-money";
import { cn } from "@/lib/utils/cn";
import type { MenuProduct } from "@/types/menu";

type ProductOrderCardProps = {
  product: MenuProduct;
  locale?: "en" | "ar";
  currency?: string;
  quantity?: number;
  minQuantity?: number;
  maxQuantity?: number;
  disabled?: boolean;
  showDescription?: boolean;
  addLabel?: string;
  onAdd?: (product: MenuProduct) => void;
  onQuantityChange?: (nextValue: number, product: MenuProduct) => void;
  onModifierClick?: (product: MenuProduct) => void;
  className?: string;
};

export function ProductOrderCard({
  product,
  locale = "en",
  currency = "SAR",
  quantity,
  minQuantity = 1,
  maxQuantity,
  disabled = false,
  showDescription = false,
  addLabel = "Add",
  onAdd,
  onQuantityChange,
  onModifierClick,
  className,
}: ProductOrderCardProps) {
  const productName = locale === "ar" ? product.nameAr : product.name;
  const productDescription =
    locale === "ar" ? product.descriptionAr : product.description;
  const isActionDisabled = disabled || !product.isAvailable;
  const hasQuantityControls =
    quantity !== undefined && onQuantityChange !== undefined;

  return (
    <Card className={cn("overflow-hidden", className)}>
      <ProductImage
        src={product.imageUrl}
        alt={productName}
        variantKey={`${product.categoryId} ${productName}`}
        className="h-36"
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        <div className="absolute end-3 top-3">
          <AvailabilityLabel
            stockStatus={product.stockStatus}
            isAvailable={product.isAvailable}
          />
        </div>
      </ProductImage>

      <CardContent className="space-y-4 p-4">
        <div className="space-y-2">
          <p className="line-clamp-2 text-body font-semibold text-text-primary">
            {productName}
          </p>

          {showDescription ? (
            <p className="line-clamp-2 text-body-small text-text-secondary">
              {productDescription}
            </p>
          ) : null}

          <p className="text-body-small font-semibold text-primary">
            {formatCurrency(product.basePrice, {
              currency,
              locale: locale === "ar" ? "ar-SA" : "en-SA",
            })}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          {hasQuantityControls ? (
            <QuantityStepper
              value={quantity}
              onChange={(nextValue) => onQuantityChange(nextValue, product)}
              min={minQuantity}
              max={maxQuantity}
              disabled={isActionDisabled}
            />
          ) : (
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => onAdd?.(product)}
              disabled={isActionDisabled}
            >
              {addLabel}
            </Button>
          )}

          {onModifierClick ? (
            <ModifierTrigger
              onClick={() => onModifierClick(product)}
              disabled={disabled}
            />
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
