import { AiPage } from "@/components/ai/ai-page";
import { getAiDailyBriefData } from "@/lib/data/ai";
import { supabaseServer } from "@/lib/supabase/service-role";

export const dynamic = "force-dynamic";

export default async function AIDailyBriefPage() {
  const aiDailyBriefData = await getAiDailyBriefData(supabaseServer);

  return <AiPage initialData={aiDailyBriefData} />;
}
