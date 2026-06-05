-- Migration Pack 003: Menu & Modifiers Foundation
-- Scope: menu categories, products, modifier groups, modifiers, product/modifier group links, indexes, and updated_at triggers.

create table if not exists public.menu_categories (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  name text not null,
  name_ar text,
  slug text not null,
  image_url text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (restaurant_id, slug)
);

create table if not exists public.menu_products (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  category_id uuid references public.menu_categories(id) on delete set null,
  name text not null,
  name_ar text,
  description text,
  description_ar text,
  image_url text,
  base_price numeric(12,2) not null default 0,
  cost_price numeric(12,2) not null default 0,
  margin_percentage numeric(6,2),
  preparation_time_minutes int not null default 10,
  is_available boolean not null default true,
  is_active boolean not null default true,
  popularity_score int not null default 0,
  stock_status public.product_stock_status not null default 'in_stock',
  tags text[] not null default '{}'::text[],
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.modifier_groups (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  name text not null,
  name_ar text,
  min_select int not null default 0,
  max_select int not null default 1,
  is_required boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.modifiers (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  modifier_group_id uuid not null references public.modifier_groups(id) on delete cascade,
  name text not null,
  name_ar text,
  price_delta numeric(12,2) not null default 0,
  is_active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.product_modifier_groups (
  id uuid primary key default extensions.gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  product_id uuid not null references public.menu_products(id) on delete cascade,
  modifier_group_id uuid not null references public.modifier_groups(id) on delete cascade,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  unique (product_id, modifier_group_id)
);

create index if not exists menu_categories_tenant_id_idx on public.menu_categories(tenant_id);
create index if not exists menu_categories_restaurant_id_idx on public.menu_categories(restaurant_id);
create index if not exists menu_categories_restaurant_sort_idx on public.menu_categories(restaurant_id, sort_order);

create index if not exists menu_products_tenant_id_idx on public.menu_products(tenant_id);
create index if not exists menu_products_restaurant_id_idx on public.menu_products(restaurant_id);
create index if not exists menu_products_category_id_idx on public.menu_products(category_id);
create index if not exists menu_products_available_idx on public.menu_products(is_available);
create index if not exists menu_products_active_idx on public.menu_products(is_active);
create index if not exists menu_products_stock_status_idx on public.menu_products(stock_status);
create index if not exists menu_products_tags_idx on public.menu_products using gin(tags);

create index if not exists modifier_groups_tenant_id_idx on public.modifier_groups(tenant_id);
create index if not exists modifier_groups_restaurant_id_idx on public.modifier_groups(restaurant_id);

create index if not exists modifiers_tenant_id_idx on public.modifiers(tenant_id);
create index if not exists modifiers_group_id_idx on public.modifiers(modifier_group_id);

create index if not exists product_modifier_groups_tenant_id_idx on public.product_modifier_groups(tenant_id);
create index if not exists product_modifier_groups_product_id_idx on public.product_modifier_groups(product_id);
create index if not exists product_modifier_groups_group_id_idx on public.product_modifier_groups(modifier_group_id);

drop trigger if exists set_menu_categories_updated_at on public.menu_categories;
create trigger set_menu_categories_updated_at
before update on public.menu_categories
for each row execute function public.set_updated_at();

drop trigger if exists set_menu_products_updated_at on public.menu_products;
create trigger set_menu_products_updated_at
before update on public.menu_products
for each row execute function public.set_updated_at();

drop trigger if exists set_modifier_groups_updated_at on public.modifier_groups;
create trigger set_modifier_groups_updated_at
before update on public.modifier_groups
for each row execute function public.set_updated_at();

drop trigger if exists set_modifiers_updated_at on public.modifiers;
create trigger set_modifiers_updated_at
before update on public.modifiers
for each row execute function public.set_updated_at();
