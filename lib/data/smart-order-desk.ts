import type { SupabaseClient } from "@supabase/supabase-js";

import { getMenuProductsData } from "@/lib/data/menu";
import type { MenuCategory, MenuProduct } from "@/types/menu";

type SmartOrderDeskClient = Pick<SupabaseClient, "from">;

export type SmartOrderDeskData = {
  categories: MenuCategory[];
  products: MenuProduct[];
};

export async function getSmartOrderDeskData(
  client?: SmartOrderDeskClient
): Promise<SmartOrderDeskData> {
  return getMenuProductsData(client);
}
