export type RestaurantStatus = "active" | "inactive";
export type RestaurantLanguage = "ar" | "en";

export type Restaurant = {
  id: string;
  tenantId: string;
  name: string;
  nameAr: string;
  slug: string;
  description: string;
  descriptionAr: string;
  country: string;
  city: string;
  currency: string;
  timezone: string;
  language: RestaurantLanguage;
  status: RestaurantStatus;
  logoUrl: string;
  brandColor: string;
  createdAt: string;
};
