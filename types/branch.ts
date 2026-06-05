export type BranchStatus = "active" | "inactive";

export type OpeningHours = Record<string, string>;

export type Branch = {
  id: string;
  tenantId: string;
  restaurantId: string;
  name: string;
  nameAr: string;
  city: string;
  area: string;
  address: string;
  phone: string;
  status: BranchStatus;
  healthScore: number;
  managerUserId: string;
  openingHours: OpeningHours;
};
