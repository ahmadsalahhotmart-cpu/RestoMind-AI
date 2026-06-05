export type OrderStatus =
  | "new"
  | "accepted"
  | "preparing"
  | "ready"
  | "served"
  | "delivered"
  | "cancelled"
  | "refunded"
  | "delayed";

export type OrderSource =
  | "smart_order_desk"
  | "whatsapp"
  | "direct_ordering"
  | "delivery_apps"
  | "dine_in"
  | "phone";

export type OrderMode = "dine_in" | "takeaway" | "delivery";
export type PaymentStatus = "paid" | "pending" | "failed" | "refunded";
export type FulfillmentStatus =
  | "new"
  | "in_kitchen"
  | "preparing"
  | "ready"
  | "completed";

export type Order = {
  id: string;
  orderNumber: string;
  tenantId: string;
  restaurantId: string;
  branchId: string;
  customerId: string | null;
  customerName: string;
  customerNameAr: string;
  source: OrderSource;
  mode: OrderMode;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  fulfillmentStatus: FulfillmentStatus;
  subtotal: number;
  discountTotal: number;
  taxTotal: number;
  deliveryFee: number;
  total: number;
  currency: string;
  itemsCount: number;
  tableNumber?: string;
  createdAt: string;
  acceptedAt: string | null;
  preparingAt: string | null;
  readyAt: string | null;
  completedAt: string | null;
  isDelayed: boolean;
  estimatedReadyAt: string | null;
};

export type OrderItemModifierSnapshot = {
  name: string;
  nameAr: string;
  priceDelta: number;
};

export type OrderItem = {
  id: string;
  orderId: string;
  productId: string;
  nameSnapshot: string;
  nameArSnapshot: string;
  quantity: number;
  priceSnapshot: number;
  subtotal: number;
  notes: string;
  status: OrderStatus | "ready";
  modifiers: OrderItemModifierSnapshot[];
};
