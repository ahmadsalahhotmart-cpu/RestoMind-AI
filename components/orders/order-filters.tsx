import { Select } from "@/components/ui/select";
import { FilterBar } from "@/components/tables/filter-bar";
import type { OrderMode, OrderSource } from "@/types/order";

type BranchOption = {
  value: string;
  label: string;
};

type OrderFiltersProps = {
  branchValue: string;
  sourceValue: OrderSource | "all";
  modeValue: OrderMode | "all";
  branchOptions: BranchOption[];
  onBranchChange: (value: string) => void;
  onSourceChange: (value: OrderSource | "all") => void;
  onModeChange: (value: OrderMode | "all") => void;
};

export function OrderFilters({
  branchValue,
  sourceValue,
  modeValue,
  branchOptions,
  onBranchChange,
  onSourceChange,
  onModeChange,
}: OrderFiltersProps) {
  return (
    <FilterBar>
      <div className="grid w-full gap-2 md:grid-cols-3">
        <Select
          aria-label="Filter by branch"
          value={branchValue}
          onChange={(event) => onBranchChange(event.target.value)}
          className="h-12 rounded-2xl bg-surface shadow-soft"
        >
          <option value="all">All Branches</option>
          {branchOptions.map((branch) => (
            <option key={branch.value} value={branch.value}>
              {branch.label}
            </option>
          ))}
        </Select>

        <Select
          aria-label="Filter by source"
          value={sourceValue}
          onChange={(event) => onSourceChange(event.target.value as OrderSource | "all")}
          className="h-12 rounded-2xl bg-surface shadow-soft"
        >
          <option value="all">All Sources</option>
          <option value="smart_order_desk">Smart Order Desk</option>
          <option value="whatsapp">WhatsApp</option>
          <option value="direct_ordering">Direct Ordering</option>
          <option value="delivery_apps">Delivery Apps</option>
          <option value="dine_in">Dine-in</option>
          <option value="phone">Phone</option>
        </Select>

        <Select
          aria-label="Filter by mode"
          value={modeValue}
          onChange={(event) => onModeChange(event.target.value as OrderMode | "all")}
          className="h-12 rounded-2xl bg-surface shadow-soft"
        >
          <option value="all">All Modes</option>
          <option value="dine_in">Dine-in</option>
          <option value="takeaway">Takeaway</option>
          <option value="delivery">Delivery</option>
        </Select>
      </div>
    </FilterBar>
  );
}
