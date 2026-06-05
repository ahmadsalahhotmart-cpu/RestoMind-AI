import { KdsPage } from "@/components/kds/kds-page";
import { getKdsData } from "@/lib/data/kds";
import { supabaseServer } from "@/lib/supabase/service-role";

export const dynamic = "force-dynamic";

export default async function KitchenDisplaySystemPage() {
  const kdsData = await getKdsData(supabaseServer);

  return <KdsPage initialData={kdsData} />;
}
