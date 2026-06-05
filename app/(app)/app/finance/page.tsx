import { FinancePage } from "@/components/finance/finance-page";
import { getFinanceOverviewData } from "@/lib/data/finance";
import { supabaseServer } from "@/lib/supabase/service-role";

export const dynamic = "force-dynamic";

export default async function FinanceOverviewPage() {
  const financeData = await getFinanceOverviewData(supabaseServer);

  return <FinancePage initialData={financeData} />;
}
