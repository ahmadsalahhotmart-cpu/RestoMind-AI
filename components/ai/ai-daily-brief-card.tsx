import { BrainCircuit, Sparkles } from "lucide-react";

import { InsightCard } from "@/components/dashboard/insight-card";
import { WidgetCard } from "@/components/dashboard/widget-card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { AiDailyBrief } from "@/types/ai";

type AiDailyBriefCardProps = {
  brief: AiDailyBrief;
  loading?: boolean;
};

export function AiDailyBriefCard({
  brief,
  loading = false,
}: AiDailyBriefCardProps) {
  return (
    <WidgetCard
      title={loading ? "AI Daily Brief" : brief.title}
      description={loading ? undefined : brief.summary}
      loading={false}
      className="h-full"
      headerAction={
        loading ? null : (
          <Badge variant="ai">{Math.round(brief.confidence * 100)}% confidence</Badge>
        )
      }
      contentClassName="space-y-4 pt-0"
    >
      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-16 rounded-xl" />
          <Skeleton className="h-32 rounded-xl" />
        </div>
      ) : (
        <>
          <div className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface-soft p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-accent-ai shadow-soft">
              <BrainCircuit className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <p className="text-body font-medium text-text-primary">Executive Summary</p>
              <p className="text-body-small text-text-secondary">{brief.summary}</p>
            </div>
          </div>

          <div className="space-y-3">
            {brief.insights.slice(0, 2).map((insight) => (
              <InsightCard
                key={insight.id}
                title={insight.title}
                description={insight.description}
                priority={insight.priority}
                icon={<Sparkles className="h-5 w-5" />}
                footer={
                  <div className="space-y-1 rounded-xl border border-border-subtle bg-surface-soft p-3">
                    <p className="text-caption font-medium uppercase tracking-[0.08em] text-text-muted">
                      Suggested action
                    </p>
                    <p className="text-body-small text-text-secondary">
                      {insight.suggestedAction}
                    </p>
                  </div>
                }
                className="shadow-soft"
              />
            ))}
          </div>
        </>
      )}
    </WidgetCard>
  );
}
