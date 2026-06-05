import type { Restaurant } from "@/types/restaurant";

import { mockTenant } from "@/data/mock/tenant";

export const mockRestaurant: Restaurant = {
  id: "rest_smoke_house",
  tenantId: mockTenant.id,
  name: "Smoke House",
  nameAr: "سموك هاوس",
  slug: "smoke-house",
  description:
    "Premium smoked burgers, grilled meals, and direct ordering experiences.",
  descriptionAr:
    "مطعم متخصص في البرجر المدخن والوجبات المشوية وتجربة الطلب المباشر.",
  country: "Saudi Arabia",
  city: "Riyadh",
  currency: "SAR",
  timezone: "Asia/Riyadh",
  language: "ar",
  status: "active",
  logoUrl: "/assets/mock/logos/smoke-house-logo.svg",
  brandColor: "#0F4F4A",
  createdAt: "2026-01-10T08:00:00.000Z",
};
