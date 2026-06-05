import type { Role } from "@/types/role";

export const mockRoles: Role[] = [
  {
    id: "role_owner",
    name: "Owner",
    nameAr: "المالك",
    code: "owner",
    scope: "tenant",
  },
  {
    id: "role_admin",
    name: "Admin",
    nameAr: "مدير النظام",
    code: "admin",
    scope: "restaurant",
  },
  {
    id: "role_branch_manager",
    name: "Branch Manager",
    nameAr: "مدير الفرع",
    code: "branch_manager",
    scope: "branch",
  },
  {
    id: "role_cashier",
    name: "Cashier",
    nameAr: "كاشير",
    code: "cashier",
    scope: "branch",
  },
  {
    id: "role_kitchen",
    name: "Kitchen Staff",
    nameAr: "فريق المطبخ",
    code: "kitchen_staff",
    scope: "branch",
  },
  {
    id: "role_marketing",
    name: "Marketing Manager",
    nameAr: "مدير التسويق",
    code: "marketing_manager",
    scope: "restaurant",
  },
  {
    id: "role_accountant",
    name: "Accountant",
    nameAr: "محاسب",
    code: "accountant",
    scope: "restaurant",
  },
  {
    id: "role_inventory",
    name: "Inventory Manager",
    nameAr: "مسؤول المخزون",
    code: "inventory_manager",
    scope: "branch",
  },
];
