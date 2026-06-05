import type { Branch } from "@/types/branch";

import { mockRestaurant } from "@/data/mock/restaurant";
import { mockTenant } from "@/data/mock/tenant";

export const mockRiyadhBranch: Branch = {
  id: "branch_riyadh",
  tenantId: mockTenant.id,
  restaurantId: mockRestaurant.id,
  name: "Riyadh Branch",
  nameAr: "فرع الرياض",
  city: "Riyadh",
  area: "Al Olaya",
  address: "Olaya Street, Riyadh",
  phone: "+966500000001",
  status: "active",
  healthScore: 92,
  managerUserId: "user_branch_manager_riyadh",
  openingHours: {
    saturday: "12:00-02:00",
    sunday: "12:00-02:00",
    monday: "12:00-02:00",
    tuesday: "12:00-02:00",
    wednesday: "12:00-02:00",
    thursday: "12:00-03:00",
    friday: "13:00-03:00",
  },
};

export const mockJeddahBranch: Branch = {
  id: "branch_jeddah",
  tenantId: mockTenant.id,
  restaurantId: mockRestaurant.id,
  name: "Jeddah Branch",
  nameAr: "فرع جدة",
  city: "Jeddah",
  area: "Al Rawdah",
  address: "Al Rawdah District, Jeddah",
  phone: "+966500000002",
  status: "active",
  healthScore: 78,
  managerUserId: "user_branch_manager_jeddah",
  openingHours: {
    saturday: "12:00-02:00",
    sunday: "12:00-02:00",
    monday: "12:00-02:00",
    tuesday: "12:00-02:00",
    wednesday: "12:00-02:00",
    thursday: "12:00-03:00",
    friday: "13:00-03:00",
  },
};

export const mockDammamBranch: Branch = {
  id: "branch_dammam",
  tenantId: mockTenant.id,
  restaurantId: mockRestaurant.id,
  name: "Dammam Branch",
  nameAr: "فرع الدمام",
  city: "Dammam",
  area: "Al Faisaliyah",
  address: "Al Faisaliyah, Dammam",
  phone: "+966500000003",
  status: "active",
  healthScore: 84,
  managerUserId: "user_branch_manager_dammam",
  openingHours: {
    saturday: "12:00-01:00",
    sunday: "12:00-01:00",
    monday: "12:00-01:00",
    tuesday: "12:00-01:00",
    wednesday: "12:00-01:00",
    thursday: "12:00-02:00",
    friday: "13:00-02:00",
  },
};

export const mockBranches: Branch[] = [
  mockRiyadhBranch,
  mockJeddahBranch,
  mockDammamBranch,
];
