"use client";

import * as React from "react";
import { Activity, ChefHat } from "lucide-react";

import { DelayedOrderAlert } from "@/components/kds/delayed-order-alert";
import { KdsBoard } from "@/components/kds/kds-board";
import { KdsBranchSelector } from "@/components/kds/kds-branch-selector";
import { KdsStatusSummary } from "@/components/kds/kds-status-summary";
import { ReadyOrderList } from "@/components/kds/ready-order-list";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/components/ui/toast";
import { useDirection } from "@/hooks/use-direction";
import type { KdsData } from "@/lib/data/kds";
import type { KdsOrder } from "@/types/kds";

function formatBranchLabel(branchId: string, locale: "en" | "ar") {
  if (branchId === "branch_riyadh") {
    return locale === "ar" ? "فرع الرياض" : "Riyadh";
  }

  if (branchId === "branch_jeddah") {
    return locale === "ar" ? "فرع جدة" : "Jeddah";
  }

  // Fallback: humanize any unknown branch ID
  const cleaned = branchId.replace(/^branch_/, "");
  const humanized = cleaned
    .split("_")
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");

  return humanized || (locale === "ar" ? "غير معروف" : "Unknown");
}

type KdsPageProps = {
  initialData: KdsData;
};

export function KdsPage({ initialData }: KdsPageProps) {
  const { orders, stations } = initialData;
  const { locale } = useDirection();
  const { toast } = useToast();

  const branchOptions = React.useMemo(() => {
    const branchIds = Array.from(
      new Set(stations.map((station) => station.branchId))
    );

    return branchIds.map((branchId) => ({
      value: branchId,
      label: formatBranchLabel(branchId, "en"),
      labelAr: formatBranchLabel(branchId, "ar"),
    }));
  }, [stations]);

  const [selectedBranchId, setSelectedBranchId] = React.useState(
    branchOptions[0]?.value ?? ""
  );

  const filteredStations = React.useMemo(
    () => stations.filter((station) => station.branchId === selectedBranchId),
    [selectedBranchId, stations]
  );

  const filteredOrders = React.useMemo(
    () => orders.filter((order) => order.branchId === selectedBranchId),
    [orders, selectedBranchId]
  );

  const delayedCount = filteredOrders.filter(
    (order) => order.isDelayed || order.status === "delayed"
  ).length;
  const readyCount = filteredOrders.filter((order) => order.status === "ready").length;
  const preparingCount = filteredOrders.filter((order) => order.status === "preparing").length;
  const activeCount = filteredOrders.filter((order) => order.status !== "ready").length;

  function handleKitchenAction(order: KdsOrder, action: string) {
    toast({
      title: "Kitchen workflow queued",
      description: `${action} for ${order.orderNumber}. The action has been acknowledged.`,
      variant: "warning",
    });
  }

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="Kitchen Operations"
        title="KDS Dashboard"
        description="Monitor active kitchen flow, prioritize delayed orders, and surface ready handoff items from one high-contrast kitchen workspace."
        className="border-border-strong bg-surface-elevated shadow-card"
        meta={
          <div className="flex items-center gap-2 rounded-2xl border border-border-strong bg-surface-soft px-3 py-2 text-body-small font-medium text-text-secondary">
            <ChefHat className="h-4 w-4 text-accent-order" />
            <span>{filteredOrders.length} orders in branch queue</span>
          </div>
        }
      />

      <Card className="overflow-hidden border-border-strong bg-surface-elevated shadow-card">
        <CardContent className="p-0">
          <div className="flex flex-col gap-5 p-5 lg:flex-row lg:items-center lg:justify-between">
            <KdsBranchSelector
              options={branchOptions}
              value={selectedBranchId}
              onValueChange={setSelectedBranchId}
              locale={locale}
            />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:min-w-[34rem]">
              <QueueMetric label="Active" value={activeCount} tone="default" />
              <QueueMetric label="Preparing" value={preparingCount} tone="warning" />
              <QueueMetric label="Delayed" value={delayedCount} tone="danger" />
              <QueueMetric label="Ready" value={readyCount} tone="success" />
            </div>
          </div>
        </CardContent>
      </Card>

      <KdsStatusSummary
        activeCount={activeCount}
        preparingCount={preparingCount}
        delayedCount={delayedCount}
        readyCount={readyCount}
        stationCount={filteredStations.length}
      />

      <div className="grid gap-6 2xl:grid-cols-[minmax(0,1.65fr)_24rem]">
        <KdsBoard
          stations={filteredStations}
          orders={filteredOrders}
          locale={locale}
          onViewDetails={(order) => handleKitchenAction(order, "Review opened")}
          onStart={(order) => handleKitchenAction(order, "Prep start queued")}
          onMarkReady={(order) => handleKitchenAction(order, "Ready handoff queued")}
        />

        <aside className="space-y-6">
          <DelayedOrderAlert
            orders={filteredOrders}
            onReviewOrder={(order) => handleKitchenAction(order, "Delay review queued")}
          />
          <ReadyOrderList
            orders={filteredOrders}
            onComplete={(order) => handleKitchenAction(order, "Front-of-house handoff queued")}
          />
        </aside>
      </div>
    </div>
  );
}

type QueueMetricProps = {
  label: string;
  value: number;
  tone: "default" | "warning" | "danger" | "success";
};

function QueueMetric({ label, value, tone }: QueueMetricProps) {
  const toneClassName =
    tone === "danger"
      ? "bg-accent-danger-soft text-accent-danger"
      : tone === "warning"
        ? "bg-accent-warning-soft text-accent-warning"
        : tone === "success"
          ? "bg-accent-success-soft text-accent-success"
          : "bg-surface-soft text-text-primary";

  return (
    <div className={`rounded-2xl border border-border-subtle p-3 ${toneClassName}`}>
      <div className="flex items-center gap-2">
        <Activity className="h-4 w-4" />
        <span className="text-caption font-semibold uppercase tracking-[0.1em]">
          {label}
        </span>
      </div>
      <p className="mt-2 text-h3 font-semibold tracking-[-0.02em]">{value}</p>
    </div>
  );
}
