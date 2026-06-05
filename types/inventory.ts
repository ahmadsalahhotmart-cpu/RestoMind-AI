export type InventoryStatus =
  | "healthy"
  | "low_stock"
  | "out_of_stock"
  | "overstock"
  | "expiring_soon";

export type InventoryItem = {
  id: string;
  name: string;
  nameAr: string;
  category: string;
  unit: string;
  currentStock: number;
  minimumStock: number;
  maximumStock: number;
  costPerUnit: number;
  supplierId: string;
  status: InventoryStatus;
  branchId: string;
};

export type Supplier = {
  id: string;
  name: string;
  nameAr: string;
  contactName: string;
  phone: string;
  status: "active" | "inactive";
};
