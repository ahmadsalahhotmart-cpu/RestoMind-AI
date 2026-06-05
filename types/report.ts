export type ChannelBreakdownItem = {
  channel: string;
  label: string;
  labelAr: string;
  revenue: number;
  orders: number;
  spend: number;
  profit: number;
  roas: number | null;
  profitRoas: number | null;
  fees?: number;
};

export type ProductPerformanceTrend = "up" | "stable" | "down";

export type ProductPerformanceItem = {
  productId: string;
  name: string;
  nameAr: string;
  orders: number;
  revenue: number;
  profit: number;
  marginPercentage: number;
  trend: ProductPerformanceTrend;
};
