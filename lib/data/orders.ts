import type { SupabaseClient } from "@supabase/supabase-js";
import type { Branch } from "@/types/branch";
import type { Customer } from "@/types/customer";
import type { Order, OrderItem } from "@/types/order";

type OrdersClient = Pick<SupabaseClient, "from">;
type OrderDetailsClient = OrdersClient;

type OrderListRow = {
  id: string;
  legacy_id: string | null;
  tenant_id: string;
  restaurant_id: string;
  branch_id: string;
  customer_id: string | null;
  order_number: string;
  customer_name_snapshot: string | null;
  customer_name_ar_snapshot: string | null;
  source: Order["source"];
  mode: Order["mode"];
  status: Order["status"];
  payment_status: Order["paymentStatus"];
  fulfillment_status: Order["fulfillmentStatus"];
  subtotal: number | string;
  discount_total: number | string;
  tax_total: number | string;
  delivery_fee: number | string;
  total: number | string;
  currency: string;
  items_count: number;
  table_number: string | null;
  created_at: string;
  accepted_at: string | null;
  preparing_at: string | null;
  ready_at: string | null;
  completed_at: string | null;
  is_delayed: boolean;
  estimated_ready_at: string | null;
};

type BranchListRow = {
  id: string;
  legacy_id: string | null;
  tenant_id: string;
  restaurant_id: string;
  name: string;
  name_ar: string | null;
  city: string;
  area: string;
  address: string;
  phone: string;
  status: Branch["status"];
  health_score: number | null;
  manager_user_id: string | null;
  opening_hours: Branch["openingHours"] | null;
};

type OrderItemModifierRow = {
  name_snapshot: string;
  name_ar_snapshot: string | null;
  price_delta_snapshot: number | string;
};

type OrderItemRow = {
  id: string;
  order_id: string;
  product_id: string;
  name_snapshot: string;
  name_ar_snapshot: string;
  quantity: number;
  price_snapshot: number | string;
  subtotal: number | string;
  notes: string | null;
  status: OrderItem["status"];
  order_item_modifiers: OrderItemModifierRow[] | null;
};

type CustomerRow = {
  id: string;
  name: string;
  name_ar: string | null;
  phone: string | null;
  email: string | null;
  city: string | null;
  area: string | null;
  total_orders: number | null;
  total_spent: number | string | null;
  average_order_value: number | string | null;
  last_order_at: string | null;
  segment_ids: string[] | null;
  status: Customer["status"];
};

type BranchRow = {
  id: string;
  tenant_id: string;
  restaurant_id: string;
  name: string;
  name_ar: string | null;
  city: string;
  area: string;
  address: string;
  phone: string;
  status: Branch["status"];
  health_score: number | null;
  manager_user_id: string | null;
  opening_hours: Branch["openingHours"] | null;
};

type OrderDetailsRow = {
  id: string;
  tenant_id: string;
  restaurant_id: string;
  branch_id: string;
  customer_id: string | null;
  order_number: string;
  customer_name_snapshot: string;
  customer_name_ar_snapshot: string | null;
  source: Order["source"];
  mode: Order["mode"];
  status: Order["status"];
  payment_status: Order["paymentStatus"];
  fulfillment_status: Order["fulfillmentStatus"];
  subtotal: number | string;
  discount_total: number | string;
  tax_total: number | string;
  delivery_fee: number | string;
  total: number | string;
  currency: string;
  items_count: number;
  table_number: string | null;
  created_at: string;
  accepted_at: string | null;
  preparing_at: string | null;
  ready_at: string | null;
  completed_at: string | null;
  is_delayed: boolean;
  estimated_ready_at: string | null;
  customers: CustomerRow | null;
  branches: BranchRow | null;
  order_items: OrderItemRow[] | null;
};

export type OrdersData = {
  orders: Order[];
  branches: Branch[];
};

export type OrderDetailsData = {
  order: Order;
  orderItems: OrderItem[];
  customer: Customer | null;
  branch: Branch | null;
};

function toNumber(value: number | string | null): number {
  return typeof value === "number" ? value : Number(value ?? 0);
}

function mapListBranch(row: BranchListRow): Branch {
  return {
    id: row.legacy_id ?? row.id,
    tenantId: row.tenant_id,
    restaurantId: row.restaurant_id,
    name: row.name,
    nameAr: row.name_ar ?? "",
    city: row.city,
    area: row.area,
    address: row.address,
    phone: row.phone,
    status: row.status,
    healthScore: row.health_score ?? 0,
    managerUserId: row.manager_user_id ?? "",
    openingHours: row.opening_hours ?? {},
  };
}

function mapOrderListRow(row: OrderListRow, branchIdByUuid: Map<string, string>): Order {
  return {
    id: row.legacy_id ?? row.id,
    orderNumber: row.order_number,
    tenantId: row.tenant_id,
    restaurantId: row.restaurant_id,
    branchId: branchIdByUuid.get(row.branch_id) ?? row.branch_id,
    customerId: row.customer_id,
    customerName: row.customer_name_snapshot ?? "",
    customerNameAr: row.customer_name_ar_snapshot ?? "",
    source: row.source,
    mode: row.mode,
    status: row.status,
    paymentStatus: row.payment_status,
    fulfillmentStatus: row.fulfillment_status,
    subtotal: toNumber(row.subtotal),
    discountTotal: toNumber(row.discount_total),
    taxTotal: toNumber(row.tax_total),
    deliveryFee: toNumber(row.delivery_fee),
    total: toNumber(row.total),
    currency: row.currency,
    itemsCount: row.items_count,
    tableNumber: row.table_number ?? undefined,
    createdAt: row.created_at,
    acceptedAt: row.accepted_at,
    preparingAt: row.preparing_at,
    readyAt: row.ready_at,
    completedAt: row.completed_at,
    isDelayed: row.is_delayed,
    estimatedReadyAt: row.estimated_ready_at,
  };
}

export async function getOrdersData(client?: OrdersClient): Promise<OrdersData> {
  if (!client) {
    throw new Error("A server-side Supabase client is required for orders data.");
  }

  const [ordersResult, branchesResult] = await Promise.all([
    client.from("orders").select("*").order("created_at", { ascending: false }),
    client
      .from("branches")
      .select(
        "id, legacy_id, tenant_id, restaurant_id, name, name_ar, city, area, address, phone, status, health_score, manager_user_id, opening_hours"
      )
      .order("name", { ascending: true }),
  ]);

  if (ordersResult.error) {
    console.error("Failed to load orders", ordersResult.error);
    throw new Error("Failed to load orders");
  }

  if (branchesResult.error) {
    console.error("Failed to load branches", branchesResult.error);
    throw new Error("Failed to load branches");
  }

  const branchRows = (branchesResult.data ?? []) as unknown as BranchListRow[];
  const branchIdByUuid = new Map(
    branchRows.map((branch) => [branch.id, branch.legacy_id ?? branch.id])
  );

  return {
    orders: ((ordersResult.data ?? []) as unknown as OrderListRow[]).map((order) =>
      mapOrderListRow(order, branchIdByUuid)
    ),
    branches: branchRows.map(mapListBranch),
  };
}

function mapCustomer(row: CustomerRow | null): Customer | null {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    name: row.name,
    nameAr: row.name_ar ?? "",
    phone: row.phone ?? "",
    email: row.email ?? "",
    city: row.city ?? "",
    area: row.area ?? "",
    totalOrders: row.total_orders ?? 0,
    totalSpent: toNumber(row.total_spent),
    averageOrderValue: toNumber(row.average_order_value),
    lastOrderAt: row.last_order_at ?? "",
    segmentIds: row.segment_ids ?? [],
    status: row.status,
  };
}

function mapBranch(row: BranchRow | null): Branch | null {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    tenantId: row.tenant_id,
    restaurantId: row.restaurant_id,
    name: row.name,
    nameAr: row.name_ar ?? "",
    city: row.city,
    area: row.area,
    address: row.address,
    phone: row.phone,
    status: row.status,
    healthScore: row.health_score ?? 0,
    managerUserId: row.manager_user_id ?? "",
    openingHours: row.opening_hours ?? {},
  };
}

function mapOrderItem(row: OrderItemRow): OrderItem {
  return {
    id: row.id,
    orderId: row.order_id,
    productId: row.product_id,
    nameSnapshot: row.name_snapshot,
    nameArSnapshot: row.name_ar_snapshot,
    quantity: row.quantity,
    priceSnapshot: toNumber(row.price_snapshot),
    subtotal: toNumber(row.subtotal),
    notes: row.notes ?? "",
    status: row.status,
    modifiers: (row.order_item_modifiers ?? []).map((modifier) => ({
      name: modifier.name_snapshot,
      nameAr: modifier.name_ar_snapshot ?? "",
      priceDelta: toNumber(modifier.price_delta_snapshot),
    })),
  };
}

function mapOrder(row: OrderDetailsRow): Order {
  return {
    id: row.id,
    orderNumber: row.order_number,
    tenantId: row.tenant_id,
    restaurantId: row.restaurant_id,
    branchId: row.branch_id,
    customerId: row.customer_id,
    customerName: row.customer_name_snapshot,
    customerNameAr: row.customer_name_ar_snapshot ?? "",
    source: row.source,
    mode: row.mode,
    status: row.status,
    paymentStatus: row.payment_status,
    fulfillmentStatus: row.fulfillment_status,
    subtotal: toNumber(row.subtotal),
    discountTotal: toNumber(row.discount_total),
    taxTotal: toNumber(row.tax_total),
    deliveryFee: toNumber(row.delivery_fee),
    total: toNumber(row.total),
    currency: row.currency,
    itemsCount: row.items_count,
    tableNumber: row.table_number ?? undefined,
    createdAt: row.created_at,
    acceptedAt: row.accepted_at,
    preparingAt: row.preparing_at,
    readyAt: row.ready_at,
    completedAt: row.completed_at,
    isDelayed: row.is_delayed,
    estimatedReadyAt: row.estimated_ready_at,
  };
}

export async function getOrderDetailsData(
  orderId: string,
  client?: OrderDetailsClient
): Promise<OrderDetailsData | null> {
  if (!client) {
    throw new Error("A server-side Supabase client is required for order details.");
  }

  const { data, error } = await client
    .from("orders")
    .select(
      `
        *,
        customers(*),
        branches(*),
        order_items(*, order_item_modifiers(*))
      `
    )
    .eq("legacy_id", orderId)
    .maybeSingle<OrderDetailsRow>();

  if (error) {
    console.error("Failed to load order details", error);
    throw new Error("Failed to load order details");
  }

  if (!data) {
    return null;
  }

  return {
    order: mapOrder(data),
    orderItems: (data.order_items ?? []).map(mapOrderItem),
    customer: mapCustomer(data.customers),
    branch: mapBranch(data.branches),
  };
}
