import type { InventoryItem, InventoryStatus, Supplier } from "@/types/inventory";

import { mockJeddahBranch, mockRiyadhBranch } from "@/data/mock/branches";

export const INVENTORY_STATUSES: readonly InventoryStatus[] = [
  "healthy",
  "low_stock",
  "out_of_stock",
  "overstock",
  "expiring_soon",
] as const;

export const mockInventoryItems: InventoryItem[] = [
  {
    id: "inv_item_beef_patty",
    name: "Beef Patty",
    nameAr: "قطعة لحم برجر",
    category: "meat",
    unit: "piece",
    currentStock: 840,
    minimumStock: 300,
    maximumStock: 1500,
    costPerUnit: 8,
    supplierId: "supplier_meat",
    status: "healthy",
    branchId: mockRiyadhBranch.id,
  },
  {
    id: "inv_item_fries",
    name: "Frozen Fries",
    nameAr: "بطاطس مجمدة",
    category: "frozen",
    unit: "kg",
    currentStock: 18,
    minimumStock: 40,
    maximumStock: 160,
    costPerUnit: 7,
    supplierId: "supplier_frozen",
    status: "low_stock",
    branchId: mockRiyadhBranch.id,
  },
  {
    id: "inv_item_buns",
    name: "Burger Buns",
    nameAr: "خبز برجر",
    category: "bakery",
    unit: "piece",
    currentStock: 220,
    minimumStock: 150,
    maximumStock: 700,
    costPerUnit: 1.2,
    supplierId: "supplier_bakery",
    status: "healthy",
    branchId: mockRiyadhBranch.id,
  },
  {
    id: "inv_item_ribs",
    name: "Smoked Ribs",
    nameAr: "ريبز مدخن",
    category: "meat",
    unit: "kg",
    currentStock: 0,
    minimumStock: 25,
    maximumStock: 100,
    costPerUnit: 42,
    supplierId: "supplier_meat",
    status: "out_of_stock",
    branchId: mockJeddahBranch.id,
  },
];

export const mockSuppliers: Supplier[] = [
  {
    id: "supplier_meat",
    name: "Premium Meat Supplier",
    nameAr: "مورد اللحوم الممتاز",
    contactName: "Hassan",
    phone: "+966588000001",
    status: "active",
  },
  {
    id: "supplier_frozen",
    name: "Frozen Goods Trading",
    nameAr: "مؤسسة المجمدات التجارية",
    contactName: "Majed",
    phone: "+966588000002",
    status: "active",
  },
  {
    id: "supplier_bakery",
    name: "Daily Bakery Co.",
    nameAr: "شركة المخبوزات اليومية",
    contactName: "Yousef",
    phone: "+966588000003",
    status: "active",
  },
];
