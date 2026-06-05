import type { SupabaseClient } from "@supabase/supabase-js";
import type { AiDailyBrief, AiInsight } from "@/types/ai";

type AiClient = Pick<SupabaseClient, "from">;

type AiDailyBriefRow = {
  id: string;
  legacy_id: string | null;
  brief_date: string;
  title: string;
  title_ar: string | null;
  summary: string;
  summary_ar: string | null;
  confidence: number | string | null;
};

type AiInsightRow = {
  id: string;
  legacy_id: string | null;
  type: AiInsight["type"];
  priority: AiInsight["priority"];
  title: string;
  title_ar: string | null;
  description: string | null;
  description_ar: string | null;
  suggested_action: string | null;
  suggested_action_ar: string | null;
  action_type: AiInsight["actionType"];
  estimated_impact: string | null;
};

export type AiDailyBriefData = {
  brief: AiDailyBrief;
};

function toNumber(value: number | string | null): number {
  return typeof value === "number" ? value : Number(value ?? 0);
}

function emptyBrief(): AiDailyBrief {
  return {
    id: "",
    date: "",
    title: "AI Daily Brief",
    titleAr: "ملخص AI اليومي",
    summary: "No AI daily brief is available yet.",
    summaryAr: "لا يوجد ملخص AI يومي متاح حالياً.",
    confidence: 0,
    insights: [],
  };
}

function mapInsight(row: AiInsightRow): AiInsight {
  return {
    id: row.legacy_id ?? row.id,
    type: row.type,
    priority: row.priority,
    title: row.title,
    titleAr: row.title_ar ?? "",
    description: row.description ?? "",
    descriptionAr: row.description_ar ?? "",
    suggestedAction: row.suggested_action ?? "",
    suggestedActionAr: row.suggested_action_ar ?? "",
    actionType: row.action_type,
    estimatedImpact: row.estimated_impact ?? "",
  };
}

function mapBrief(row: AiDailyBriefRow, insights: AiInsight[]): AiDailyBrief {
  return {
    id: row.legacy_id ?? row.id,
    date: row.brief_date,
    title: row.title,
    titleAr: row.title_ar ?? "",
    summary: row.summary,
    summaryAr: row.summary_ar ?? "",
    confidence: toNumber(row.confidence),
    insights,
  };
}

export async function getAiDailyBriefData(client?: AiClient): Promise<AiDailyBriefData> {
  if (!client) {
    throw new Error("A server-side Supabase client is required for AI daily brief data.");
  }

  const briefResult = await client
    .from("ai_daily_briefs")
    .select("id, legacy_id, brief_date, title, title_ar, summary, summary_ar, confidence")
    .is("deleted_at", null)
    .order("brief_date", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(1);

  if (briefResult.error) {
    console.error("Failed to load AI daily brief", briefResult.error);
    throw new Error("Failed to load AI daily brief");
  }

  const briefRow = ((briefResult.data ?? []) as unknown as AiDailyBriefRow[])[0];

  if (!briefRow) {
    return { brief: emptyBrief() };
  }

  const insightsResult = await client
    .from("ai_insights")
    .select(
      "id, legacy_id, type, priority, title, title_ar, description, description_ar, suggested_action, suggested_action_ar, action_type, estimated_impact"
    )
    .eq("ai_daily_brief_id", briefRow.id)
    .order("created_at", { ascending: true });

  if (insightsResult.error) {
    console.error("Failed to load AI insights", insightsResult.error);
    throw new Error("Failed to load AI insights");
  }

  return {
    brief: mapBrief(
      briefRow,
      ((insightsResult.data ?? []) as unknown as AiInsightRow[]).map(mapInsight)
    ),
  };
}
