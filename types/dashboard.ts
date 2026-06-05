export type DashboardSummary = {
  date: string;
  currency: string;
  revenueToday: number;
  revenueChangePercent: number;
  ordersToday: number;
  ordersChangePercent: number;
  averageOrderValue: number;
  averageOrderValueChangePercent: number;
  directOrdersRevenue: number;
  directOrdersChangePercent: number;
  delayedOrders: number;
  delayedOrdersChangePercent: number;
  netProfitEstimate: number;
  netProfitChangePercent: number;
};

export type BranchPerformanceStatus = "healthy" | "needs_attention" | "stable";

export type BranchPerformance = {
  branchId: string;
  branchName: string;
  branchNameAr: string;
  revenue: number;
  orders: number;
  delayedOrders: number;
  healthScore: number;
  status: BranchPerformanceStatus;
};

export type SalesChartPoint = {
  date: string;
  revenue: number;
  orders: number;
};

export type AlertSeverity = "low" | "medium" | "high";
export type AlertType = "operations" | "inventory" | "growth";

export type PriorityAlert = {
  id: string;
  type: AlertType;
  severity: AlertSeverity;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  actionLabel: string;
  actionLabelAr: string;
  href: string;
};
