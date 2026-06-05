import { BrainCircuit, Megaphone, PackageSearch } from "lucide-react";

import { InsightCard } from "@/components/dashboard/insight-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils/cn";
import type { AiInsight } from "@/types/ai";

type AiInsightCardProps = {
  insight: AiInsight;
  locale?: "en" | "ar";
  className?: string;
};

function getInsightIcon(type: AiInsight["type"]) {
  switch (type) {
    case "growth":
      return <Megaphone className="h-5 w-5" />;
    case "inventory":
      return <PackageSearch className="h-5 w-5" />;
    default:
      return <BrainCircuit className="h-5 w-5" />;
  }
}

function getTypeLabel(type: AiInsight["type"], locale: "en" | "ar") {
  if (locale === "ar") {
    switch (type) {
      case "growth":
        return "النمو";
      case "inventory":
        return "المخزون";
      default:
        return "العمليات";
    }
  }

  switch (type) {
    case "growth":
      return "Growth";
    case "inventory":
      return "Inventory";
    default:
      return "Operations";
  }
}

function getInsightAccent(insight: AiInsight) {
  if (insight.priority === "high") {
    return "before:bg-accent-danger border-accent-danger/30";
  }

  if (insight.type === "growth") {
    return "before:bg-accent-success border-accent-success/30";
  }

  if (insight.type === "inventory") {
    return "before:bg-accent-warning border-accent-warning/30";
  }

  return "before:bg-accent-ai border-accent-ai/30";
}

export function AiInsightCard({
  insight,
  locale = "en",
  className,
}: AiInsightCardProps) {
  const { toast } = useToast();
  const title = locale === "ar" ? insight.titleAr : insight.title;
  const description = locale === "ar" ? insight.descriptionAr : insight.description;

  function handleApprove() {
    toast({
      title: "Action marked for review",
      description: "The recommendation has been queued for operational follow-up.",
      variant: "ai",
    });
  }

  function handleDismiss() {
    toast({
      title: "Insight dismissed",
      description: "This insight has been removed from your view.",
      variant: "default",
    });
  }

  return (
    <InsightCard
      title={title}
      description={description}
      priority={insight.priority}
      icon={getInsightIcon(insight.type)}
      className={cn(
        "relative overflow-hidden rounded-2xl before:absolute before:inset-y-5 before:start-0 before:w-1 before:rounded-e-pill",
        getInsightAccent(insight),
        className
      )}
      footer={
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="ai">{getTypeLabel(insight.type, locale)}</Badge>
            <Badge variant={insight.priority === "high" ? "danger" : "outline"}>
              {insight.estimatedImpact}
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" variant="ai" size="sm" onClick={handleApprove}>
              Approve
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={handleDismiss}>
              Dismiss
            </Button>
          </div>
        </div>
      }
    />
  );
}
