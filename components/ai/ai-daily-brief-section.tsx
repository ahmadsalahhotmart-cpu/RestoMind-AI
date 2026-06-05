import { BrainCircuit, Sparkles } from "lucide-react";

import { WidgetCard } from "@/components/dashboard/widget-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { AiDailyBrief } from "@/types/ai";

type AiDailyBriefSectionProps = {
  brief: AiDailyBrief;
  locale?: "en" | "ar";
};

export function AiDailyBriefSection({
  brief,
  locale = "en",
}: AiDailyBriefSectionProps) {
  const title = locale === "ar" ? brief.titleAr : brief.title;
  const summary = locale === "ar" ? brief.summaryAr : brief.summary;
  const impactInsights = brief.insights.slice(0, 3);
  const confidencePercent = Math.round(brief.confidence * 100);

  return (
    <WidgetCard
      title={title}
      description={summary}
      headerAction={
        <div className="flex items-center gap-3 rounded-2xl border border-accent-ai/20 bg-accent-ai-soft px-3 py-2 text-accent-ai shadow-soft">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-surface text-body-small font-semibold">
            <span>{confidencePercent}%</span>
            <span className="absolute inset-0 rounded-full border-2 border-accent-ai/30" />
          </div>
          <div className="hidden text-start sm:block">
            <p className="text-caption font-semibold uppercase tracking-[0.1em]">Confidence</p>
            <p className="text-caption text-accent-ai">Daily brief signal</p>
          </div>
        </div>
      }
      contentClassName="space-y-5"
    >
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="rounded-2xl border border-accent-ai/20 bg-accent-ai-soft/60 p-5 shadow-soft">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-surface text-accent-ai shadow-soft">
              <BrainCircuit className="h-6 w-6" />
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-caption font-medium uppercase tracking-[0.08em] text-text-muted">
                  Executive Summary
                </p>
                <p className="mt-1 text-body font-medium text-text-primary">{summary}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">{brief.date}</Badge>
                <Badge variant="secondary">{brief.insights.length} insights</Badge>
                <Badge variant="ai">Daily Brief</Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
          {impactInsights.map((insight) => (
            <div
              key={insight.id}
              className="rounded-2xl border border-border-subtle bg-surface p-4 shadow-soft"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-ai-soft text-accent-ai">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-caption font-medium uppercase tracking-[0.08em] text-text-muted">
                    Impact Estimate
                  </p>
                  <p className="text-body font-medium text-text-primary">
                    {insight.estimatedImpact}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="ai" size="sm" onClick={() => undefined}>
          Approve
        </Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => undefined}>
          Dismiss
        </Button>
      </div>
    </WidgetCard>
  );
}
