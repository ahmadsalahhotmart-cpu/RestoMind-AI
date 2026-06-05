import type { OrderMode } from "@/types/order";

export type KitchenStation = {
  id: string;
  branchId: string;
  name: string;
  nameAr: string;
  code: string;
  isActive: boolean;
};

export type KdsItemStatus = "new" | "preparing" | "ready" | "delayed";
export type KdsPriority = "low" | "normal" | "high";

export type KdsOrderItem = {
  id: string;
  name: string;
  nameAr: string;
  quantity: number;
  station: string;
  status: KdsItemStatus;
  notes: string;
};

export type KdsOrder = {
  id: string;
  orderId: string;
  orderNumber: string;
  branchId: string;
  mode: OrderMode;
  tableNumber: string | null;
  status: KdsItemStatus;
  priority: KdsPriority;
  createdAt: string;
  startedAt: string | null;
  elapsedMinutes: number;
  estimatedReadyMinutes: number;
  isDelayed: boolean;
  items: KdsOrderItem[];
};
