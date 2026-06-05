-- Migration Pack 004: Customers, Orders & Payments Foundation
-- Scope: customers, orders, order items, order item modifier snapshots, payments, indexes, and updated_at triggers.

create table if not exists public.customers (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  name text,
  name_ar text,
  phone text,
  email text,
  city text,
  area text,
  total_orders int not null default 0,
  total_spent numeric(12,2) not null default 0,
  average_order_value numeric(12,2) not null default 0,
  last_order_at timestamptz,
  segment_ids text[] not null default '{}'::text[],
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.orders (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  branch_id uuid not null references public.branches(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete set null,
  order_number text not null,
  customer_name_snapshot text,
  customer_name_ar_snapshot text,
  source public.order_source not null default 'smart_order_desk',
  mode public.order_mode not null default 'dine_in',
  status public.order_status not null default 'new',
  payment_status public.payment_status not null default 'pending',
  fulfillment_status public.fulfillment_status not null default 'new',
  subtotal numeric(12,2) not null default 0,
  discount_total numeric(12,2) not null default 0,
  tax_total numeric(12,2) not null default 0,
  delivery_fee numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  currency text not null default 'SAR',
  items_count int not null default 0,
  table_number text,
  notes text,
  kitchen_notes text,
  created_by_user_id uuid references public.app_users(id) on delete set null,
  accepted_at timestamptz,
  preparing_at timestamptz,
  ready_at timestamptz,
  completed_at timestamptz,
  cancelled_at timestamptz,
  estimated_ready_at timestamptz,
  is_delayed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (branch_id, order_number)
);

create table if not exists public.order_items (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.menu_products(id) on delete set null,
  name_snapshot text not null,
  name_ar_snapshot text,
  quantity int not null default 1,
  price_snapshot numeric(12,2) not null default 0,
  subtotal numeric(12,2) not null default 0,
  notes text,
  status public.order_status not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_item_modifiers (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  order_item_id uuid not null references public.order_items(id) on delete cascade,
  modifier_id uuid references public.modifiers(id) on delete set null,
  name_snapshot text not null,
  name_ar_snapshot text,
  price_delta_snapshot numeric(12,2) not null default 0,
  quantity int not null default 1,
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default extensions.gen_random_uuid(),
  legacy_id text unique,
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  order_id uuid not null references public.orders(id) on delete cascade,
  provider text,
  method text,
  status public.payment_status not null default 'pending',
  amount numeric(12,2) not null default 0,
  currency text not null default 'SAR',
  transaction_id text,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists customers_tenant_id_idx on public.customers(tenant_id);
create index if not exists customers_restaurant_id_idx on public.customers(restaurant_id);
create index if not exists customers_phone_idx on public.customers(phone);
create index if not exists customers_email_idx on public.customers(email);
create index if not exists customers_segment_ids_idx on public.customers using gin(segment_ids);

create index if not exists orders_tenant_id_idx on public.orders(tenant_id);
create index if not exists orders_restaurant_id_idx on public.orders(restaurant_id);
create index if not exists orders_branch_id_idx on public.orders(branch_id);
create index if not exists orders_customer_id_idx on public.orders(customer_id);
create index if not exists orders_status_idx on public.orders(status);
create index if not exists orders_payment_status_idx on public.orders(payment_status);
create index if not exists orders_fulfillment_status_idx on public.orders(fulfillment_status);
create index if not exists orders_created_at_idx on public.orders(created_at desc);
create index if not exists orders_branch_order_number_idx on public.orders(branch_id, order_number);

create index if not exists order_items_tenant_id_idx on public.order_items(tenant_id);
create index if not exists order_items_order_id_idx on public.order_items(order_id);
create index if not exists order_items_product_id_idx on public.order_items(product_id);

create index if not exists order_item_modifiers_tenant_id_idx on public.order_item_modifiers(tenant_id);
create index if not exists order_item_modifiers_order_item_id_idx on public.order_item_modifiers(order_item_id);
create index if not exists order_item_modifiers_modifier_id_idx on public.order_item_modifiers(modifier_id);

create index if not exists payments_tenant_id_idx on public.payments(tenant_id);
create index if not exists payments_order_id_idx on public.payments(order_id);
create index if not exists payments_status_idx on public.payments(status);

drop trigger if exists set_customers_updated_at on public.customers;
create trigger set_customers_updated_at
before update on public.customers
for each row execute function public.set_updated_at();

drop trigger if exists set_orders_updated_at on public.orders;
create trigger set_orders_updated_at
before update on public.orders
for each row execute function public.set_updated_at();

drop trigger if exists set_order_items_updated_at on public.order_items;
create trigger set_order_items_updated_at
before update on public.order_items
for each row execute function public.set_updated_at();

drop trigger if exists set_payments_updated_at on public.payments;
create trigger set_payments_updated_at
before update on public.payments
for each row execute function public.set_updated_at();
