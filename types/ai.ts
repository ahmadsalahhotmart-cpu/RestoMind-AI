export type AiInsightType = "operations" | "growth" | "inventory";
export type AiPriority = "low" | "medium" | "high";
export type AiActionType =
  | "create_task"
  | "create_campaign"
  | "create_purchase_task";

export type AiInsight = {
  id: string;
  type: AiInsightType;
  priority: AiPriority;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  suggestedAction: string;
  suggestedActionAr: string;
  actionType: AiActionType;
  estimatedImpact: string;
};

export type AiDailyBrief = {
  id: string;
  date: string;
  title: string;
  titleAr: string;
  summary: string;
  summaryAr: string;
  confidence: number;
  insights: AiInsight[];
};
