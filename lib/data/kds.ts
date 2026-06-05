import type { SupabaseClient } from "@supabase/supabase-js";
import type { KdsItemStatus, KdsOrder, KitchenStation } from "@/types/kds";

type KdsClient = Pick<SupabaseClient, "from">;

type BranchRelation = { legacy_id: string | null } | { legacy_id: string | null }[] | null;

type KitchenStationRow = {
  id: string;
  legacy_id: string | null;
  branch_id: string;
  name: string;
  name_ar: string | null;
  code: string;
  is_active: boolean;
  branches: BranchRelation;
};

type KdsOrderItemJson = {
  id?: string | null;
  legacyId?: string | null;
  name?: string | null;
  nameAr?: string | null;
  quantity?: number | string | null;
  station?: string | null;
  status?: KdsItemStatus | null;
  notes?: string | null;
};

type KdsOrderViewRow = {
  order_id: string;
  order_legacy_id: string | null;
  order_number: string;
  branch_id: string;
  mode: KdsOrder["mode"];
  table_number: string | null;
  status: KdsOrder["status"];
  priority: KdsOrder["priority"];
  created_at: string;
  started_at: string | null;
  elapsed_minutes: number | string | null;
  estimated_ready_minutes: number | string | null;
  is_delayed: boolean | null;
  items: KdsOrderItemJson[] | null;
};

export type KdsData = {
  orders: KdsOrder[];
  stations: KitchenStation[];
};

function toNumber(value: number | string | null | undefined): number {
  return typeof value === "number" ? value : Number(value ?? 0);
}

function getBranchLegacyId(branches: BranchRelation): string | null {
  if (Array.isArray(branches)) {
    return branches[0]?.legacy_id ?? null;
  }

  return branches?.legacy_id ?? null;
}

function mapStation(row: KitchenStationRow): KitchenStation {
  return {
    id: row.legacy_id ?? row.id,
    branchId: getBranchLegacyId(row.branches) ?? row.branch_id,
    name: row.name,
    nameAr: row.name_ar ?? "",
    code: row.code,
    isActive: row.is_active,
  };
}

function mapOrderItem(item: KdsOrderItemJson): KdsOrder["items"][number] {
  return {
    id: item.legacyId ?? item.id ?? "",
    name: item.name ?? "",
    nameAr: item.nameAr ?? "",
    quantity: toNumber(item.quantity),
    station: item.station ?? "",
    status: item.status ?? "new",
    notes: item.notes ?? "",
  };
}

function mapOrder(row: KdsOrderViewRow, branchIdByUuid: Map<string, string>): KdsOrder {
  return {
    id: row.order_id,
    orderId: row.order_legacy_id ?? row.order_id,
    orderNumber: row.order_number,
    branchId: branchIdByUuid.get(row.branch_id) ?? row.branch_id,
    mode: row.mode,
    tableNumber: row.table_number,
    status: row.status,
    priority: row.priority,
    createdAt: row.created_at,
    startedAt: row.started_at,
    elapsedMinutes: toNumber(row.elapsed_minutes),
    estimatedReadyMinutes: toNumber(row.estimated_ready_minutes),
    isDelayed: row.is_delayed ?? false,
    items: (row.items ?? []).map(mapOrderItem),
  };
}

export async function getKdsData(client?: KdsClient): Promise<KdsData> {
  if (!client) {
    throw new Error("A server-side Supabase client is required for KDS data.");
  }

  const [ordersResult, stationsResult] = await Promise.all([
    client.from("kds_order_views").select("*").order("created_at", { ascending: true }),
    client
      .from("kitchen_stations")
      .select("id, legacy_id, branch_id, name, name_ar, code, is_active, branches(legacy_id)")
      .order("sort_order", { ascending: true }),
  ]);

  if (ordersResult.error) {
    console.error("Failed to load KDS orders", ordersResult.error);
    throw new Error("Failed to load KDS orders");
  }

  if (stationsResult.error) {
    console.error("Failed to load kitchen stations", stationsResult.error);
    throw new Error("Failed to load kitchen stations");
  }

  const stationRows = (stationsResult.data ?? []) as unknown as KitchenStationRow[];
  const stations = stationRows.map(mapStation);
  const branchIdByUuid = new Map(
    stationRows.map((station) => [
      station.branch_id,
      getBranchLegacyId(station.branches) ?? station.branch_id,
    ])
  );

  return {
    orders: ((ordersResult.data ?? []) as unknown as KdsOrderViewRow[]).map((order) =>
      mapOrder(order, branchIdByUuid)
    ),
    stations,
  };
}
