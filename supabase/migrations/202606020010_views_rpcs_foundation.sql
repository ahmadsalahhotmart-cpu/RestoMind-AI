-- Migration Pack 015: Analytical Views for Dashboard, KDS, and Finance
-- Scope: Read-only views to support UI getters before converting from mock data.
-- No seed data, no RLS, no RPCs, no materialized views.

-- ============================================================
-- View 1: dashboard_summary_view
-- Feeds: getDashboardData().summary
-- Purpose: All-time revenue, orders, delayed orders, AOV, direct ordering revenue
-- ============================================================

create or replace view public.dashboard_summary_view as
select
  o.tenant_id,
  max(o.created_at) as latest_order_at,
  sum(o.total)::numeric(12,2) as revenue_today,
  count(o.*)::bigint as orders_today,
  count(*) filter (where o.is_delayed = true)::bigint as delayed_today,
  (sum(o.total) / nullif(count(o.*), 0))::numeric(12,2) as avg_order_value,
  sum(o.total) filter (where o.source = 'direct_ordering')::numeric(12,2) as direct_orders_revenue
from public.orders o
where o.deleted_at is null
group by o.tenant_id;

-- ============================================================
-- View 2: branch_performance_view
-- Feeds: getDashboardData().branchPerformance
-- Purpose: Per-branch revenue, orders, delayed orders, health score, derived status
-- ============================================================

create or replace view public.branch_performance_view as
select
  b.tenant_id,
  b.id as branch_id,
  b.name as branch_name,
  b.name_ar as branch_name_ar,
  sum(o.total)::numeric(12,2) as revenue,
  count(o.*)::bigint as orders,
  count(*) filter (where o.is_delayed = true)::bigint as delayed_orders,
  coalesce(b.health_score, 0)::int as health_score,
  case
    when coalesce(b.health_score, 0) > 85 then 'healthy'
    when coalesce(b.health_score, 0) >= 70 then 'stable'
    else 'needs_attention'
  end as status
from public.branches b
left join public.orders o on o.branch_id = b.id and o.deleted_at is null
where b.deleted_at is null
group by b.id, b.tenant_id, b.name, b.name_ar, b.health_score;

-- ============================================================
-- View 3: recent_orders_view
-- Feeds: getDashboardData().recentOrders
-- Purpose: Last N orders for dashboard (getter applies LIMIT at query time)
-- ============================================================

create or replace view public.recent_orders_view as
select
  o.id,
  o.legacy_id,
  o.order_number,
  o.branch_id,
  o.customer_name_snapshot,
  o.source,
  o.mode,
  o.status,
  o.payment_status,
  o.total,
  o.currency,
  o.items_count,
  o.created_at,
  o.is_delayed
from public.orders o
where o.deleted_at is null;

-- ============================================================
-- View 4: kds_order_views (RECREATE)
-- Feeds: getKdsData()
-- Purpose: KDS order with items, priorities, status, timing
-- Includes: order_legacy_id, order_number
-- ============================================================

drop view if exists public.kds_order_views;
create view public.kds_order_views as
select
  o.id as order_id,
  o.legacy_id as order_legacy_id,
  o.order_number,
  o.tenant_id,
  o.restaurant_id,
  o.branch_id,
  o.mode,
  o.table_number,
  case
    when bool_or(koi.status = 'delayed' or koi.is_delayed or o.is_delayed) then 'delayed'
    when bool_or(koi.status = 'preparing') then 'preparing'
    when bool_and(koi.status = 'ready') then 'ready'
    else 'new'
  end::public.kds_item_status as status,
  case
    when bool_or(koi.priority = 'high') then 'high'
    when bool_or(koi.priority = 'normal') then 'normal'
    else 'low'
  end::public.kds_priority as priority,
  o.created_at,
  min(koi.started_at) as started_at,
  greatest(
    floor(
      extract(epoch from (now() - coalesce(min(koi.started_at), o.created_at))) / 60
    )::int,
    0
  ) as elapsed_minutes,
  max(koi.estimated_prep_minutes) as estimated_ready_minutes,
  bool_or(koi.is_delayed or o.is_delayed or koi.status = 'delayed') as is_delayed,
  jsonb_agg(
    jsonb_build_object(
      'id', koi.id,
      'legacyId', koi.legacy_id,
      'orderItemId', oi.id,
      'orderItemLegacyId', oi.legacy_id,
      'name', oi.name_snapshot,
      'nameAr', oi.name_ar_snapshot,
      'quantity', oi.quantity,
      'station', ks.code,
      'stationName', ks.name,
      'stationNameAr', ks.name_ar,
      'status', koi.status,
      'priority', koi.priority,
      'notes', coalesce(koi.notes, oi.notes, '')
    ) order by ks.sort_order, oi.created_at, koi.created_at
  ) as items
from public.orders o
join public.order_items oi on oi.order_id = o.id
join public.kitchen_order_items koi on koi.order_item_id = oi.id
left join public.kitchen_stations ks on ks.id = koi.kitchen_station_id
where o.deleted_at is null
group by
  o.id,
  o.legacy_id,
  o.order_number,
  o.tenant_id,
  o.restaurant_id,
  o.branch_id,
  o.mode,
  o.table_number,
  o.created_at;

-- ============================================================
-- View 5: finance_summary_view
-- Feeds: getFinanceOverviewData().summary
-- Purpose: Revenue, income, expenses, supplier dues, available payout
-- Note: refunds placeholder = 0, no refund source in transaction_source enum
-- ============================================================

drop view if exists public.finance_summary_view;
create view public.finance_summary_view as
select
  t.id as tenant_id,
  'SAR'::text as currency,
  coalesce(r.gross_revenue, 0)::numeric(12,2) as gross_revenue,
  coalesce(inc.total_income, 0)::numeric(12,2) as total_income,
  coalesce(inc.total_expenses, 0)::numeric(12,2) as total_expenses,
  0::numeric(12,2) as refunds,
  coalesce(due.supplier_payments_due, 0)::numeric(12,2) as supplier_payments_due,
  (coalesce(inc.total_income, 0) - coalesce(inc.total_expenses, 0) - coalesce(due.supplier_payments_due, 0))::numeric(12,2) as available_payout
from public.tenants t
left join lateral (
  select tenant_id, sum(total)::numeric(12,2) as gross_revenue
  from public.orders
  where tenant_id = t.id and deleted_at is null
  group by tenant_id
) r on true
left join lateral (
  select tenant_id,
    sum(amount)::numeric(12,2) as total_income,
    sum(amount) filter (where type = 'expense')::numeric(12,2) as total_expenses
  from public.finance_transactions
  where tenant_id = t.id and deleted_at is null
  group by tenant_id
) inc on true
left join lateral (
  select tenant_id, sum(total)::numeric(12,2) as supplier_payments_due
  from public.invoices
  where tenant_id = t.id
    and type = 'supplier'
    and status in ('due_soon', 'overdue')
    and deleted_at is null
  group by tenant_id
) due on true
where t.deleted_at is null;

-- ============================================================
-- View 6: finance_transactions_list_view
-- Feeds: getFinanceOverviewData().transactions
-- Purpose: Financial transactions list
-- ============================================================

create or replace view public.finance_transactions_list_view as
select
  id,
  legacy_id,
  tenant_id,
  type,
  source,
  description,
  description_ar,
  amount,
  currency,
  status,
  transaction_date
from public.finance_transactions
where deleted_at is null;

-- ============================================================
-- View 7: finance_invoices_list_view
-- Feeds: getFinanceOverviewData().invoices
-- Purpose: Supplier invoices list
-- ============================================================

create or replace view public.finance_invoices_list_view as
select
  id,
  legacy_id,
  tenant_id,
  type,
  invoice_number,
  supplier_name_snapshot,
  supplier_name_ar_snapshot,
  status,
  subtotal,
  tax_total,
  total,
  currency,
  issued_at,
  due_date
from public.invoices
where deleted_at is null;