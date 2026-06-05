import { BrainCircuit } from "lucide-react";

import { AiInsightCard } from "@/components/ai/ai-insight-card";
import { WidgetCard } from "@/components/dashboard/widget-card";
import type { AiInsight } from "@/types/ai";

type AiInsightListProps = {
  insights: AiInsight[];
  locale?: "en" | "ar";
  title?: string;
  description?: string;
  className?: string;
};

export function AiInsightList({
  insights,
  locale = "en",
  title = "Top Insights",
  description = "High-priority AI observations based on today's restaurant performance.",
  className,
}: AiInsightListProps) {
  return (
    <WidgetCard
      title={title}
      description={description}
      className={className}
      empty={insights.length === 0}
emptyTitle="No insights available"
        emptyDescription="No priority insights available for this brief."
      emptyIcon={<BrainCircuit className="h-5 w-5" />}
      contentClassName="space-y-4 pt-0"
    >
      {insights.map((insight) => (
        <AiInsightCard key={insight.id} insight={insight} locale={locale} />
      ))}
    </WidgetCard>
  );
}
