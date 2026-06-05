import { FilterBar } from "@/components/tables/filter-bar";
import { Select } from "@/components/ui/select";
import type { MenuCategory, ProductStockStatus } from "@/types/menu";

export type ProductAvailabilityFilter =
  | "all"
  | "available"
  | "unavailable"
  | ProductStockStatus;

type ProductCategoryFilterProps = {
  categories: MenuCategory[];
  locale?: "en" | "ar";
  categoryValue: string;
  availabilityValue: ProductAvailabilityFilter;
  onCategoryChange: (value: string) => void;
  onAvailabilityChange: (value: ProductAvailabilityFilter) => void;
};

export function ProductCategoryFilter({
  categories,
  locale = "en",
  categoryValue,
  availabilityValue,
  onCategoryChange,
  onAvailabilityChange,
}: ProductCategoryFilterProps) {
  return (
    <FilterBar>
      <div className="grid w-full gap-2 md:grid-cols-2">
        <Select
          aria-label="Filter by category"
          value={categoryValue}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="h-12 rounded-2xl bg-surface shadow-soft"
        >
          <option value="all">All Categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {locale === "ar" ? category.nameAr : category.name}
            </option>
          ))}
        </Select>

        <Select
          aria-label="Filter by availability or stock status"
          value={availabilityValue}
          onChange={(event) =>
            onAvailabilityChange(event.target.value as ProductAvailabilityFilter)
          }
          className="h-12 rounded-2xl bg-surface shadow-soft"
        >
          <option value="all">All Availability</option>
          <option value="available">Available</option>
          <option value="unavailable">Unavailable</option>
          <option value="in_stock">In Stock</option>
          <option value="low_stock">Low Stock</option>
          <option value="out_of_stock">Out of Stock</option>
        </Select>
      </div>
    </FilterBar>
  );
}
