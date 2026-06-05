import type { RoleCode } from "@/types/role";

export type UserStatus = "active" | "inactive";

export type AppUser = {
  id: string;
  tenantId: string;
  name: string;
  nameAr: string;
  email: string;
  phone: string;
  role: RoleCode;
  avatarUrl: string;
  status: UserStatus;
  branchId: string | null;
};
