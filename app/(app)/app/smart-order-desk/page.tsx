import { SmartOrderDesk } from "@/components/smart-order-desk/smart-order-desk";
import { getSmartOrderDeskData } from "@/lib/data/smart-order-desk";
import { supabaseServer } from "@/lib/supabase/service-role";

export const dynamic = "force-dynamic";

export default async function SmartOrderDeskPage() {
  const smartOrderDeskData = await getSmartOrderDeskData(supabaseServer);

  return <SmartOrderDesk initialData={smartOrderDeskData} />;
}
