import type { SuperAdminTenantOverview } from "@/types/super-admin";

export const mockSuperAdminTenants: SuperAdminTenantOverview[] = [
  {
    id: "tenant_smoke_house",
    name: "Smoke House Group",
    plan: "growth",
    status: "active",
    restaurants: 1,
    branches: 3,
    monthlyRevenue: 428900,
    aiCreditsUsed: 1240,
    createdAt: "2026-01-10T08:00:00.000Z",
  },
  {
    id: "tenant_pizza_lab",
    name: "Pizza Lab",
    plan: "starter",
    status: "trial",
    restaurants: 1,
    branches: 1,
    monthlyRevenue: 84200,
    aiCreditsUsed: 380,
    createdAt: "2026-05-02T10:30:00.000Z",
  },
];
