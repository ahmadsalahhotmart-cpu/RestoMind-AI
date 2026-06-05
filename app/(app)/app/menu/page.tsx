import { MenuProductsPage } from "@/components/menu/menu-products-page";
import { getMenuProductsData } from "@/lib/data/menu";
import { supabaseServer } from "@/lib/supabase/service-role";

export const dynamic = "force-dynamic";

export default async function MenuManagementPage() {
  const menuData = await getMenuProductsData(supabaseServer);

  return <MenuProductsPage initialData={menuData} />;
}
