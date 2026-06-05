import type { SupabaseClient } from "@supabase/supabase-js";
import type { MenuCategory, MenuProduct } from "@/types/menu";

type MenuClient = Pick<SupabaseClient, "from">;

type MenuCategoryRow = {
  id: string;
  legacy_id: string | null;
  name: string;
  name_ar: string | null;
  slug: string;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
};

type MenuProductRow = {
  id: string;
  legacy_id: string | null;
  category_id: string | null;
  name: string;
  name_ar: string | null;
  description: string | null;
  description_ar: string | null;
  image_url: string | null;
  base_price: number | string;
  cost_price: number | string;
  margin_percentage: number | string | null;
  preparation_time_minutes: number;
  is_available: boolean;
  is_active: boolean;
  popularity_score: number;
  stock_status: MenuProduct["stockStatus"];
  tags: string[] | null;
};

export type MenuProductsData = {
  categories: MenuCategory[];
  products: MenuProduct[];
};

function toNumber(value: number | string | null): number {
  return typeof value === "number" ? value : Number(value ?? 0);
}

function mapCategory(row: MenuCategoryRow): MenuCategory {
  return {
    id: row.legacy_id ?? row.id,
    name: row.name,
    nameAr: row.name_ar ?? "",
    slug: row.slug,
    imageUrl: row.image_url ?? "",
    sortOrder: row.sort_order,
    isActive: row.is_active,
  };
}

function mapProduct(row: MenuProductRow, categoryIdByUuid: Map<string, string>): MenuProduct {
  return {
    id: row.legacy_id ?? row.id,
    categoryId: row.category_id ? categoryIdByUuid.get(row.category_id) ?? row.category_id : "",
    name: row.name,
    nameAr: row.name_ar ?? "",
    description: row.description ?? "",
    descriptionAr: row.description_ar ?? "",
    imageUrl: row.image_url ?? "",
    basePrice: toNumber(row.base_price),
    costPrice: toNumber(row.cost_price),
    marginPercentage: toNumber(row.margin_percentage),
    preparationTimeMinutes: row.preparation_time_minutes,
    isAvailable: row.is_available,
    isActive: row.is_active,
    popularityScore: row.popularity_score,
    stockStatus: row.stock_status,
    tags: row.tags ?? [],
  };
}

export async function getMenuProductsData(client?: MenuClient): Promise<MenuProductsData> {
  if (!client) {
    throw new Error("A server-side Supabase client is required for menu data.");
  }

  const [categoriesResult, productsResult] = await Promise.all([
    client
      .from("menu_categories")
      .select("id, legacy_id, name, name_ar, slug, image_url, sort_order, is_active")
      .is("deleted_at", null)
      .order("sort_order", { ascending: true }),
    client
      .from("menu_products")
      .select(
        "id, legacy_id, category_id, name, name_ar, description, description_ar, image_url, base_price, cost_price, margin_percentage, preparation_time_minutes, is_available, is_active, popularity_score, stock_status, tags"
      )
      .is("deleted_at", null)
      .order("name", { ascending: true }),
  ]);

  if (categoriesResult.error) {
    console.error("Failed to load menu categories", categoriesResult.error);
    throw new Error("Failed to load menu categories");
  }

  if (productsResult.error) {
    console.error("Failed to load menu products", productsResult.error);
    throw new Error("Failed to load menu products");
  }

  const categoryRows = (categoriesResult.data ?? []) as unknown as MenuCategoryRow[];
  const categoryIdByUuid = new Map(
    categoryRows.map((category) => [category.id, category.legacy_id ?? category.id])
  );

  return {
    categories: categoryRows.map(mapCategory),
    products: ((productsResult.data ?? []) as unknown as MenuProductRow[]).map((product) =>
      mapProduct(product, categoryIdByUuid)
    ),
  };
}
