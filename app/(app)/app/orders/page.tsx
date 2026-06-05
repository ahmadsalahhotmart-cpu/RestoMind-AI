import { OrdersPage } from "@/components/orders/orders-page";
import { getOrdersData } from "@/lib/data/orders";
import { supabaseServer } from "@/lib/supabase/service-role";

export const dynamic = "force-dynamic";

export default async function OrdersManagementPage() {
  const ordersData = await getOrdersData(supabaseServer);

  return <OrdersPage initialData={ordersData} />;
}
