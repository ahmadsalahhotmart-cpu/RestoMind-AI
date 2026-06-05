import { OwnerDashboard } from "@/components/dashboard/owner-dashboard";
import { getDashboardData } from "@/lib/data/dashboard";
import { supabaseServer } from "@/lib/supabase/service-role";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const dashboardData = await getDashboardData(supabaseServer);

  return <OwnerDashboard initialData={dashboardData} />;
}
