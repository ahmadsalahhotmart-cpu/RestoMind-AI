import { AlertCard } from "@/components/dashboard/alert-card";
import { cn } from "@/lib/utils/cn";
import type { AiInsight } from "@/types/ai";

type AiRiskAlertCardProps = {
  insight: AiInsight;
  locale?: "en" | "ar";
  className?: string;
};

function getSeverity(priority: AiInsight["priority"]) {
  switch (priority) {
    case "high":
      return "high" as const;
    case "medium":
      return "medium" as const;
    default:
      return "low" as const;
  }
}

export function AiRiskAlertCard({
  insight,
  locale = "en",
  className,
}: AiRiskAlertCardProps) {
  return (
    <AlertCard
      title={locale === "ar" ? insight.titleAr : insight.title}
      description={locale === "ar" ? insight.descriptionAr : insight.description}
      severity={getSeverity(insight.priority)}
      actionLabel={insight.actionType === "create_campaign" ? "Apply Recommendation" : "Create Task"}
      onAction={() => undefined}
      className={cn("shadow-card", className)}
    />
  );
}
