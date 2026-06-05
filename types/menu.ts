export type ProductStockStatus = "in_stock" | "low_stock" | "out_of_stock";

export type MenuCategory = {
  id: string;
  name: string;
  nameAr: string;
  slug: string;
  imageUrl: string;
  sortOrder: number;
  isActive: boolean;
};

export type MenuProduct = {
  id: string;
  categoryId: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  imageUrl: string;
  basePrice: number;
  costPrice: number;
  marginPercentage: number;
  preparationTimeMinutes: number;
  isAvailable: boolean;
  isActive: boolean;
  popularityScore: number;
  stockStatus: ProductStockStatus;
  tags: string[];
};

export type ModifierGroup = {
  id: string;
  name: string;
  nameAr: string;
  minSelect: number;
  maxSelect: number;
  isRequired: boolean;
};

export type Modifier = {
  id: string;
  groupId: string;
  name: string;
  nameAr: string;
  priceDelta: number;
};
