import { Siren } from "lucide-react";

import { AlertCard } from "@/components/dashboard/alert-card";
import { EmptyState } from "@/components/ui/empty-state";
import { WidgetCard } from "@/components/dashboard/widget-card";
import type { PriorityAlert } from "@/types/dashboard";

type PriorityAlertsCardProps = {
  alerts: PriorityAlert[];
  loading?: boolean;
};

export function PriorityAlertsCard({
  alerts,
  loading = false,
}: PriorityAlertsCardProps) {
  if (!loading && alerts.length === 0) {
    return (
      <WidgetCard title="Priority Alerts">
        <EmptyState
          icon={<Siren className="h-6 w-6" />}
          title="No active alerts"
          description="Operational, inventory, and growth alerts will appear here when attention is needed."
          className="border-0 bg-transparent px-0 py-6 shadow-none"
        />
      </WidgetCard>
    );
  }

  return (
    <div className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-5 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-danger-soft text-accent-danger">
            <Siren className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-title font-semibold text-text-primary">Priority Alerts</h2>
            <p className="text-body-small text-text-secondary">
              Operational items that need executive attention.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {loading
          ? Array.from({ length: 3 }).map((_, index) => (
              <AlertCard
                key={index}
                title=""
                description=""
                severity="medium"
                loading
              />
            ))
          : alerts.map((alert) => (
              <AlertCard
                key={alert.id}
                title={alert.title}
                description={alert.description}
                severity={alert.severity}
                actionLabel={alert.actionLabel}
                href={alert.href}
              />
            ))}
      </div>
    </div>
  );
}
