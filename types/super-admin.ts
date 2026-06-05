export type SuperAdminTenantStatus = "active" | "trial" | "inactive";

export type SuperAdminTenantOverview = {
  id: string;
  name: string;
  plan: string;
  status: SuperAdminTenantStatus;
  restaurants: number;
  branches: number;
  monthlyRevenue: number;
  aiCreditsUsed: number;
  createdAt: string;
};
