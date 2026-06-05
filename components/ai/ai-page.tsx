"use client";

import * as React from "react";
import { ShieldAlert, Sparkles } from "lucide-react";

import { AiActionSuggestionCard } from "@/components/ai/ai-action-suggestion-card";
import { AiDailyBriefSection } from "@/components/ai/ai-daily-brief-section";
import { AiInsightList } from "@/components/ai/ai-insight-list";
import { AiRiskAlertCard } from "@/components/ai/ai-risk-alert-card";
import { WidgetCard } from "@/components/dashboard/widget-card";
import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { useDirection } from "@/hooks/use-direction";
import type { AiDailyBriefData } from "@/lib/data/ai";

type AiPageProps = {
  initialData: AiDailyBriefData;
};

export function AiPage({ initialData }: AiPageProps) {
  const { brief } = initialData;
  const { locale } = useDirection();

  const insights = brief.insights;
  const riskInsights = React.useMemo(
    () =>
      insights.filter(
        (insight) => insight.priority === "high" || insight.type === "operations"
      ),
    [insights]
  );

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="AI Workspace"
        title="AI Daily Brief"
        description="Review the daily AI summary, operational risks, and recommended follow-up actions from one intelligence workspace."
      />

      <AiDailyBriefSection brief={brief} locale={locale} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_25rem]">
        <AiInsightList insights={insights} locale={locale} />

        <div className="space-y-6">
          <WidgetCard
            title="Recommended Actions"
            description="Suggested operational, growth, and inventory actions for today."
            empty={insights.length === 0}
            emptyTitle="No recommendations"
            emptyDescription="Check back during your next AI brief update."
            headerAction={
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent-ai-soft text-accent-ai shadow-soft">
                <Sparkles className="h-5 w-5" />
              </span>
            }
            contentClassName="space-y-4"
          >
            {insights.map((insight) => (
              <AiActionSuggestionCard key={insight.id} insight={insight} locale={locale} />
            ))}
          </WidgetCard>

          <section className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-5 shadow-soft">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent-danger-soft text-accent-danger shadow-soft">
                <ShieldAlert className="h-5 w-5" />
              </span>
              <div className="space-y-1">
                <h2 className="text-title font-semibold text-text-primary">Risk Alerts</h2>
                <p className="text-body-small text-text-secondary">
                  High-priority AI items surfaced for attention before manual follow-up.
                </p>
              </div>
            </div>

            {riskInsights.length === 0 ? (
              <EmptyState
                title="No risk alerts"
                description="No operational or inventory risks detected at this time."
              />
            ) : (
              <div className="space-y-4">
                {riskInsights.map((insight) => (
                  <AiRiskAlertCard key={insight.id} insight={insight} locale={locale} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
