"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import type { MenuCategory } from "@/types/menu";

type CategoryChipRowProps = {
  categories: Pick<MenuCategory, "id" | "name" | "nameAr" | "isActive">[];
  selectedCategoryId: string | null;
  onSelect: (categoryId: string | null) => void;
  locale?: "en" | "ar";
  includeAllOption?: boolean;
  allLabel?: string;
  className?: string;
  disabled?: boolean;
};

export function CategoryChipRow({
  categories,
  selectedCategoryId,
  onSelect,
  locale = "en",
  includeAllOption = true,
  allLabel = "All",
  className,
  disabled = false,
}: CategoryChipRowProps) {
  const activeCategories = categories.filter((category) => category.isActive);

  return (
    <div
      className={cn(
        "flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]",
        className
      )}
    >
      {includeAllOption ? (
        <Button
          type="button"
          size="sm"
          variant={selectedCategoryId === null ? "primary" : "secondary"}
          disabled={disabled}
          onClick={() => onSelect(null)}
          className="shrink-0 rounded-pill"
        >
          {allLabel}
        </Button>
      ) : null}

      {activeCategories.map((category) => {
        const isSelected = selectedCategoryId === category.id;

        return (
          <Button
            key={category.id}
            type="button"
            size="sm"
            variant={isSelected ? "primary" : "secondary"}
            disabled={disabled}
            onClick={() => onSelect(category.id)}
            className="shrink-0 rounded-pill"
          >
            {locale === "ar" ? category.nameAr : category.name}
          </Button>
        );
      })}
    </div>
  );
}
