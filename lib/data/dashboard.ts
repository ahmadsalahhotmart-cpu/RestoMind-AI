import { mockAiDailyBrief } from "@/data/mock/ai";
import {
  mockDashboardSummary,
  mockPriorityAlerts,
  mockSalesChart,
} from "@/data/mock/dashboard";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { AiDailyBrief } from "@/types/ai";
import type {
  BranchPerformance,
  DashboardSummary,
  PriorityAlert,
  SalesChartPoint,
} from "@/types/dashboard";
import type { Order } from "@/types/order";

type DashboardClient = Pick<SupabaseClient, "from">;

type DashboardSummaryRow = {
  latest_order_at: string | null;
  revenue_today: number | string | null;
  orders_today: number | string | null;
  delayed_today: number | string | null;
  avg_order_value: number | string | null;
  direct_orders_revenue: number | string | null;
};

type BranchPerformanceRow = {
  branch_id: string;
  branch_name: string | null;
  branch_name_ar: string | null;
  revenue: number | string | null;
  orders: number | string | null;
  delayed_orders: number | string | null;
  health_score: number | string | null;
  status: BranchPerformance["status"];
};

type RecentOrderRow = {
  id: string;
  legacy_id: string | null;
  order_number: string;
  branch_id: string;
  customer_name_snapshot: string | null;
  source: Order["source"];
  mode: Order["mode"];
  status: Order["status"];
  payment_status: Order["paymentStatus"];
  total: number | string;
  currency: string;
  items_count: number | null;
  created_at: string;
  is_delayed: boolean;
};

export type DashboardData = {
  summary: DashboardSummary;
  branchPerformance: BranchPerformance[];
  priorityAlerts: PriorityAlert[];
  salesChart: SalesChartPoint[];
  aiBrief: AiDailyBrief;
  recentOrders: Order[];
};

function toNumber(value: number | string | null | undefined): number {
  return typeof value === "number" ? value : Number(value ?? 0);
}

function mapSummary(row: DashboardSummaryRow | null): DashboardSummary {
  if (!row) {
    return {
      ...mockDashboardSummary,
      revenueToday: 0,
      revenueChangePercent: 0,
      ordersToday: 0,
      ordersChangePercent: 0,
      averageOrderValue: 0,
      averageOrderValueChangePercent: 0,
      directOrdersRevenue: 0,
      directOrdersChangePercent: 0,
      delayedOrders: 0,
      delayedOrdersChangePercent: 0,
      netProfitEstimate: 0,
      netProfitChangePercent: 0,
    };
  }

  const revenueToday = toNumber(row.revenue_today);

  return {
    date: row.latest_order_at?.slice(0, 10) ?? mockDashboardSummary.date,
    currency: mockDashboardSummary.currency,
    revenueToday,
    revenueChangePercent: 0,
    ordersToday: toNumber(row.orders_today),
    ordersChangePercent: 0,
    averageOrderValue: toNumber(row.avg_order_value),
    averageOrderValueChangePercent: 0,
    directOrdersRevenue: toNumber(row.direct_orders_revenue),
    directOrdersChangePercent: 0,
    delayedOrders: toNumber(row.delayed_today),
    delayedOrdersChangePercent: 0,
    netProfitEstimate: 0,
    netProfitChangePercent: 0,
  };
}

function mapBranchPerformance(row: BranchPerformanceRow): BranchPerformance {
  return {
    branchId: row.branch_id,
    branchName: row.branch_name ?? "",
    branchNameAr: row.branch_name_ar ?? "",
    revenue: toNumber(row.revenue),
    orders: toNumber(row.orders),
    delayedOrders: toNumber(row.delayed_orders),
    healthScore: toNumber(row.health_score),
    status: row.status,
  };
}

function mapRecentOrder(row: RecentOrderRow): Order {
  return {
    id: row.legacy_id ?? row.id,
    orderNumber: row.order_number,
    tenantId: "",
    restaurantId: "",
    branchId: row.branch_id,
    customerId: null,
    customerName: row.customer_name_snapshot ?? "",
    customerNameAr: "",
    source: row.source,
    mode: row.mode,
    status: row.status,
    paymentStatus: row.payment_status,
    fulfillmentStatus: "new",
    subtotal: 0,
    discountTotal: 0,
    taxTotal: 0,
    deliveryFee: 0,
    total: toNumber(row.total),
    currency: row.currency,
    itemsCount: row.items_count ?? 0,
    createdAt: row.created_at,
    acceptedAt: null,
    preparingAt: null,
    readyAt: null,
    completedAt: null,
    isDelayed: row.is_delayed,
    estimatedReadyAt: null,
  };
}

export async function getDashboardData(client?: DashboardClient): Promise<DashboardData> {
  if (!client) {
    throw new Error("A server-side Supabase client is required for dashboard data.");
  }

  const [summaryResult, branchPerformanceResult, recentOrdersResult] = await Promise.all([
    client.from("dashboard_summary_view").select("*").limit(1),
    client.from("branch_performance_view").select("*").order("revenue", { ascending: false }),
    client.from("recent_orders_view").select("*").order("created_at", { ascending: false }).limit(10),
  ]);

  if (summaryResult.error) {
    console.error("Failed to load dashboard summary", summaryResult.error);
    throw new Error("Failed to load dashboard summary");
  }

  if (branchPerformanceResult.error) {
    console.error("Failed to load branch performance", branchPerformanceResult.error);
    throw new Error("Failed to load branch performance");
  }

  if (recentOrdersResult.error) {
    console.error("Failed to load recent orders", recentOrdersResult.error);
    throw new Error("Failed to load recent orders");
  }

  return {
    summary: mapSummary(
      ((summaryResult.data ?? []) as unknown as DashboardSummaryRow[])[0] ?? null
    ),
    branchPerformance: ((branchPerformanceResult.data ?? []) as unknown as BranchPerformanceRow[]).map(
      mapBranchPerformance
    ),
    // Fallback: mock-backed (not yet seeded from Supabase)
    priorityAlerts: mockPriorityAlerts,
    // Fallback: mock-backed (not yet seeded from Supabase)
    salesChart: mockSalesChart,
    // Fallback: mock-backed (not yet seeded from Supabase)
    aiBrief: mockAiDailyBrief,
    recentOrders: ((recentOrdersResult.data ?? []) as unknown as RecentOrderRow[]).map(mapRecentOrder),
  };
}
