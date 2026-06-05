export type RoleScope = "tenant" | "restaurant" | "branch";

export type RoleCode =
  | "owner"
  | "admin"
  | "branch_manager"
  | "cashier"
  | "kitchen_staff"
  | "marketing_manager"
  | "accountant"
  | "inventory_manager";

export type Role = {
  id: string;
  name: string;
  nameAr: string;
  code: RoleCode;
  scope: RoleScope;
};
