-- Migration Pack 008: Inventory Foundation
-- Scope: inventory_items table, indexes, and updated_at trigger.

create table if not exists public.inventory_items (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  branch_id uuid not null references public.branches(id) on delete cascade,
  name text not null,
  name_ar text,
  sku_code text,
  category text,
  unit text not null,
  current_stock numeric(12,4) not null default 0,
  minimum_stock numeric(12,4) not null default 0,
  maximum_stock numeric(12,4) not null default 0,
  cost_per_unit numeric(12,2) not null default 0,
  status public.inventory_status not null default 'healthy',
  supplier_id uuid references public.suppliers(id) on delete set null,
  related_product_id uuid references public.menu_products(id) on delete set null,
  expiry_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create index if not exists inventory_items_tenant_id_idx on public.inventory_items(tenant_id);
create index if not exists inventory_items_restaurant_id_idx on public.inventory_items(restaurant_id);
create index if not exists inventory_items_branch_id_idx on public.inventory_items(branch_id);
create index if not exists inventory_items_supplier_id_idx on public.inventory_items(supplier_id);
create index if not exists inventory_items_related_product_id_idx on public.inventory_items(related_product_id);
create index if not exists inventory_items_status_idx on public.inventory_items(status);
create index if not exists inventory_items_expiry_idx on public.inventory_items(expiry_date);

drop trigger if exists set_inventory_items_updated_at on public.inventory_items;
create trigger set_inventory_items_updated_at
before update on public.inventory_items
for each row execute function public.set_updated_at();
