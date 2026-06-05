-- Migration Pack 005: Kitchen / KDS Foundation
-- Scope: kitchen stations, kitchen order item state, KDS order view, indexes, and updated_at triggers.

create table if not exists public.kitchen_stations (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  branch_id uuid not null references public.branches(id) on delete cascade,
  name text not null,
  name_ar text,
  code text not null,
  description text,
  is_active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (branch_id, code)
);

create table if not exists public.kitchen_order_items (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  branch_id uuid not null references public.branches(id) on delete cascade,
  order_item_id uuid not null references public.order_items(id) on delete cascade,
  kitchen_station_id uuid references public.kitchen_stations(id) on delete set null,
  status public.kds_item_status not null default 'new',
  priority public.kds_priority not null default 'normal',
  estimated_prep_minutes int not null default 10,
  started_at timestamptz,
  ready_at timestamptz,
  completed_at timestamptz,
  is_delayed boolean not null default false,
  notes text,
  assigned_to_user_id uuid references public.app_users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (order_item_id, kitchen_station_id)
);

create index if not exists kitchen_stations_tenant_id_idx on public.kitchen_stations(tenant_id);
create index if not exists kitchen_stations_restaurant_id_idx on public.kitchen_stations(restaurant_id);
create index if not exists kitchen_stations_branch_id_idx on public.kitchen_stations(branch_id);
create index if not exists kitchen_stations_active_idx on public.kitchen_stations(is_active);

create index if not exists kitchen_order_items_tenant_id_idx on public.kitchen_order_items(tenant_id);
create index if not exists kitchen_order_items_restaurant_id_idx on public.kitchen_order_items(restaurant_id);
create index if not exists kitchen_order_items_branch_id_idx on public.kitchen_order_items(branch_id);
create index if not exists kitchen_order_items_order_item_id_idx on public.kitchen_order_items(order_item_id);
create index if not exists kitchen_order_items_station_id_idx on public.kitchen_order_items(kitchen_station_id);
create index if not exists kitchen_order_items_status_idx on public.kitchen_order_items(status);
create index if not exists kitchen_order_items_priority_idx on public.kitchen_order_items(priority);
create index if not exists kitchen_order_items_assigned_to_user_id_idx on public.kitchen_order_items(assigned_to_user_id);

drop trigger if exists set_kitchen_stations_updated_at on public.kitchen_stations;
create trigger set_kitchen_stations_updated_at
before update on public.kitchen_stations
for each row execute function public.set_updated_at();

drop trigger if exists set_kitchen_order_items_updated_at on public.kitchen_order_items;
create trigger set_kitchen_order_items_updated_at
before update on public.kitchen_order_items
for each row execute function public.set_updated_at();

create or replace view public.kds_order_views as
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
