export type TenantStatus = "active" | "trial" | "inactive";
export type TenantPlan = "starter" | "growth" | "enterprise";

export type Tenant = {
  id: string;
  name: string;
  slug: string;
  status: TenantStatus;
  plan: TenantPlan;
  currency: string;
  country: string;
  timezone: string;
  createdAt: string;
};
