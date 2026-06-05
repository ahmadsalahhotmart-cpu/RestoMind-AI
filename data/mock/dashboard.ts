import type {
  BranchPerformance,
  DashboardSummary,
  PriorityAlert,
  SalesChartPoint,
} from "@/types/dashboard";

export const mockDashboardSummary: DashboardSummary = {
  date: "2026-06-01",
  currency: "SAR",
  revenueToday: 28450,
  revenueChangePercent: 12.4,
  ordersToday: 384,
  ordersChangePercent: 8.7,
  averageOrderValue: 74.1,
  averageOrderValueChangePercent: 4.2,
  directOrdersRevenue: 11890,
  directOrdersChangePercent: 19.5,
  delayedOrders: 1,
  delayedOrdersChangePercent: -6.1,
  netProfitEstimate: 9620,
  netProfitChangePercent: 10.2,
};

export const mockBranchPerformance: BranchPerformance[] = [
  {
    branchId: "branch_riyadh",
    branchName: "Riyadh Branch",
    branchNameAr: "فرع الرياض",
    revenue: 12840,
    orders: 162,
    delayedOrders: 0,
    healthScore: 92,
    status: "healthy",
  },
  {
    branchId: "branch_jeddah",
    branchName: "Jeddah Branch",
    branchNameAr: "فرع جدة",
    revenue: 9460,
    orders: 141,
    delayedOrders: 1,
    healthScore: 78,
    status: "needs_attention",
  },
  {
    branchId: "branch_dammam",
    branchName: "Dammam Branch",
    branchNameAr: "فرع الدمام",
    revenue: 6150,
    orders: 81,
    delayedOrders: 0,
    healthScore: 84,
    status: "stable",
  },
];

export const mockSalesChart: SalesChartPoint[] = [
  { date: "2026-05-26", revenue: 21400, orders: 292 },
  { date: "2026-05-27", revenue: 23800, orders: 311 },
  { date: "2026-05-28", revenue: 22950, orders: 305 },
  { date: "2026-05-29", revenue: 26300, orders: 344 },
  { date: "2026-05-30", revenue: 29780, orders: 398 },
  { date: "2026-05-31", revenue: 31120, orders: 421 },
  { date: "2026-06-01", revenue: 28450, orders: 384 },
];

export const mockPriorityAlerts: PriorityAlert[] = [
  {
    id: "alert_001",
    type: "operations",
    severity: "high",
    title: "Jeddah branch has 1 delayed order",
    titleAr: "فرع جدة لديه طلب متأخر واحد",
    description: "One takeaway order in Jeddah needs kitchen follow-up before the queue slips further.",
    descriptionAr: "يوجد طلب استلام واحد متأخر في فرع جدة ويحتاج متابعة من المطبخ قبل زيادة التأخير.",
    actionLabel: "View KDS",
    actionLabelAr: "عرض شاشة المطبخ",
    href: "/app/kds?branch=branch_jeddah",
  },
  {
    id: "alert_002",
    type: "inventory",
    severity: "medium",
    title: "Fries stock may run out in 6 hours",
    titleAr: "مخزون البطاطس قد ينتهي خلال ٦ ساعات",
    description: "Current stock is below the recommended threshold.",
    descriptionAr: "المخزون الحالي أقل من الحد الموصى به.",
    actionLabel: "View Inventory",
    actionLabelAr: "عرض المخزون",
    href: "/app/inventory",
  },
  {
    id: "alert_003",
    type: "growth",
    severity: "low",
    title: "Smoke Combo is trending today",
    titleAr: "كومبو سموك يحقق أداءً قويًا اليوم",
    description:
      "AI recommends pushing it in tonight’s direct ordering offer.",
    descriptionAr: "ينصح AI بدفعه في عرض الطلب المباشر الليلة.",
    actionLabel: "Create Campaign",
    actionLabelAr: "إنشاء حملة",
    href: "/app/campaigns/new",
  },
];
