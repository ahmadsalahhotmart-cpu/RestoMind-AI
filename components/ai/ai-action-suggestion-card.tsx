import { Sparkles } from "lucide-react";

import { WidgetCard } from "@/components/dashboard/widget-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils/cn";
import type { AiInsight } from "@/types/ai";

type AiActionSuggestionCardProps = {
  insight: AiInsight;
  locale?: "en" | "ar";
  className?: string;
};

function getActionTypeLabel(actionType: AiInsight["actionType"], locale: "en" | "ar") {
  if (locale === "ar") {
    switch (actionType) {
      case "create_campaign":
        return "إنشاء حملة";
      case "create_purchase_task":
        return "مهمة شراء";
      default:
        return "إنشاء مهمة";
    }
  }

  switch (actionType) {
    case "create_campaign":
      return "Create Campaign";
    case "create_purchase_task":
      return "Purchase Task";
    default:
      return "Create Task";
  }
}

export function AiActionSuggestionCard({
  insight,
  locale = "en",
  className,
}: AiActionSuggestionCardProps) {
  const { toast } = useToast();
  const title = locale === "ar" ? insight.titleAr : insight.title;
  const suggestedAction =
    locale === "ar" ? insight.suggestedActionAr : insight.suggestedAction;

  function handleApplyRecommendation() {
    toast({
      title: "Recommendation applied",
      description: "The action has been queued for execution.",
      variant: "ai",
    });
  }

  function handleCreateTask() {
    toast({
      title: "Task created",
      description: "A new task has been added to your workflow queue.",
      variant: "ai",
    });
  }

  return (
    <WidgetCard
      title={title}
      description={suggestedAction}
      className={cn(
        "relative overflow-hidden rounded-2xl border-accent-ai/20 before:absolute before:inset-y-5 before:start-0 before:w-1 before:rounded-e-pill before:bg-accent-ai",
        className
      )}
      headerAction={<Badge variant="ai">{getActionTypeLabel(insight.actionType, locale)}</Badge>}
      contentClassName="space-y-4"
    >
      <div className="rounded-2xl border border-accent-ai/20 bg-accent-ai-soft/60 p-4 shadow-soft">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-accent-ai shadow-soft">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <p className="text-caption font-medium uppercase tracking-[0.08em] text-text-muted">
              Estimated impact
            </p>
            <p className="text-body font-medium text-text-primary">{insight.estimatedImpact}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="ai" size="sm" onClick={handleApplyRecommendation}>
          Apply Recommendation
        </Button>
        <Button type="button" variant="secondary" size="sm" onClick={handleCreateTask}>
          Create Task
        </Button>
      </div>
    </WidgetCard>
  );
}
