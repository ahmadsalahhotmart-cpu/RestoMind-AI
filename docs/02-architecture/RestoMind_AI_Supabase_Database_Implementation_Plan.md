# RestoMind AI — Supabase Database Implementation Plan  
## خطة تنفيذ قاعدة بيانات Supabase لمشروع RestoMind AI

---

## 0. الهدف من هذا الملف

هذا الملف يحدد خطة تنفيذ قاعدة بيانات **RestoMind AI** على Supabase.

يغطي:

```text
Database schema
Enums
Tables
Indexes
RLS policies
Auth mapping
Storage buckets
Realtime channels
Seed data
Migration order
Security rules
MVP scope
```

---

# 1. Supabase Strategy

## 1.1 لماذا Supabase؟

Supabase مناسب للـ MVP لأنه يوفر:

```text
PostgreSQL
Auth
Row Level Security
Realtime
Storage
Edge Functions لاحقًا
Dashboard سهل
```

## 1.2 طريقة الاستخدام في MVP

في البداية نستخدم Supabase لـ:

```text
Auth
Database
RLS
Storage for product images/logos
Realtime for orders/KDS لاحقًا
```

## 1.3 ما لا نبنيه في البداية

```text
Advanced Edge Functions
Complex background jobs
Full accounting automation
Deep delivery app integrations
Complex AI pipelines
```

---

# 2. Database Principles

## 2.1 Multi-tenant by default

كل جدول مملوك للعميل يجب أن يحتوي على:

```sql
tenant_id uuid not null
```

## 2.2 Restaurant and Branch scope

حسب نوع البيانات:

```sql
restaurant_id uuid
branch_id uuid
```

## 2.3 Timestamps

كل جدول رئيسي يحتوي على:

```sql
created_at timestamptz default now()
updated_at timestamptz default now()
deleted_at timestamptz
```

## 2.4 Security

```text
RLS enabled on all tenant tables.
No public access to private business data.
Policies must check tenant membership.
Branch-level users only see assigned branch data.
```

---

# 3. MVP Tables

الـ MVP يبدأ بهذه الجداول فقط:

```text
tenants
restaurants
branches
users
roles
permissions
role_permissions
user_roles
categories
products
product_variants
modifier_groups
modifiers
product_modifier_groups
customers
orders
order_items
order_item_modifiers
payments
kitchen_stations
kitchen_order_items
notifications
tasks
ai_recommendations
ai_decision_logs
audit_logs
integrations
files
```

---

# 4. Enums

## 4.1 Create Enums

```sql
create type tenant_status as enum ('active', 'trial', 'suspended', 'cancelled');
create type restaurant_status as enum ('active', 'inactive', 'suspended');
create type branch_status as enum ('active', 'inactive', 'maintenance');

create type user_status as enum ('active', 'invited', 'inactive', 'suspended');
create type role_scope as enum ('tenant', 'restaurant', 'branch');

create type order_source as enum ('smart_order_desk', 'whatsapp', 'direct_ordering', 'delivery_apps', 'dine_in', 'phone');
create type order_mode as enum ('dine_in', 'takeaway', 'delivery');
create type order_status as enum ('new', 'accepted', 'preparing', 'ready', 'served', 'delivered', 'cancelled', 'refunded', 'delayed');
create type payment_status as enum ('pending', 'paid', 'failed', 'refunded', 'partially_refunded');

create type kitchen_item_status as enum ('queued', 'preparing', 'ready', 'cancelled');

create type task_status as enum ('open', 'in_progress', 'review', 'completed', 'cancelled');
create type priority_level as enum ('low', 'medium', 'high', 'urgent', 'critical');

create type campaign_status as enum ('draft', 'scheduled', 'live', 'paused', 'completed', 'failed');

create type integration_status as enum ('not_connected', 'connecting', 'connected', 'failed', 'disabled');
```

---

# 5. Helper Functions

## 5.1 updated_at trigger

```sql
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
```

## 5.2 current user tenant access helper

> يتم تطويرها حسب طريقة تخزين user profile.

```sql
create or replace function public.current_user_tenant_ids()
returns setof uuid
language sql
security definer
as $$
  select tenant_id
  from public.users
  where auth_user_id = auth.uid()
    and status = 'active';
$$;
```

## 5.3 is super admin placeholder

```sql
create or replace function public.is_super_admin()
returns boolean
language sql
security definer
as $$
  select exists (
    select 1
    from public.user_roles ur
    join public.roles r on r.id = ur.role_id
    join public.users u on u.id = ur.user_id
    where u.auth_user_id = auth.uid()
      and r.code = 'super_admin'
      and u.status = 'active'
  );
$$;
```

---

# 6. Core Tables SQL

## 6.1 tenants

```sql
create table public.tenants (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  status tenant_status not null default 'trial',
  plan_code text default 'starter',
  owner_user_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create trigger set_tenants_updated_at
before update on public.tenants
for each row execute function public.set_updated_at();
```

---

## 6.2 restaurants

```sql
create table public.restaurants (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  name text not null,
  name_ar text,
  slug text not null,
  logo_url text,
  brand_color text,
  country text default 'Saudi Arabia',
  city text,
  timezone text default 'Asia/Riyadh',
  currency text default 'SAR',
  language text default 'ar',
  status restaurant_status not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (tenant_id, slug)
);

create index restaurants_tenant_id_idx on public.restaurants(tenant_id);

create trigger set_restaurants_updated_at
before update on public.restaurants
for each row execute function public.set_updated_at();
```

---

## 6.3 branches

```sql
create table public.branches (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  name text not null,
  name_ar text,
  slug text not null,
  city text,
  area text,
  address text,
  latitude numeric,
  longitude numeric,
  phone text,
  manager_user_id uuid,
  status branch_status not null default 'active',
  opening_hours jsonb default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (restaurant_id, slug)
);

create index branches_tenant_id_idx on public.branches(tenant_id);
create index branches_restaurant_id_idx on public.branches(restaurant_id);

create trigger set_branches_updated_at
before update on public.branches
for each row execute function public.set_updated_at();
```

---

# 7. Users, Roles & Permissions

## 7.1 users

```sql
create table public.users (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  auth_user_id uuid unique,
  name text not null,
  name_ar text,
  email text,
  phone text,
  avatar_url text,
  status user_status not null default 'active',
  locale text default 'ar',
  theme_preference text default 'system',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create index users_tenant_id_idx on public.users(tenant_id);
create index users_auth_user_id_idx on public.users(auth_user_id);

create trigger set_users_updated_at
before update on public.users
for each row execute function public.set_updated_at();
```

## 7.2 roles

```sql
create table public.roles (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid references public.tenants(id) on delete cascade,
  name text not null,
  name_ar text,
  code text not null,
  description text,
  scope role_scope not null default 'tenant',
  is_system_role boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index roles_tenant_id_idx on public.roles(tenant_id);
create unique index roles_tenant_code_unique on public.roles(tenant_id, code);

create trigger set_roles_updated_at
before update on public.roles
for each row execute function public.set_updated_at();
```

## 7.3 permissions

```sql
create table public.permissions (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  description text,
  module text not null,
  created_at timestamptz not null default now()
);
```

## 7.4 role_permissions

```sql
create table public.role_permissions (
  id uuid primary key default gen_random_uuid(),
  role_id uuid not null references public.roles(id) on delete cascade,
  permission_id uuid not null references public.permissions(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (role_id, permission_id)
);
```

## 7.5 user_roles

```sql
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  role_id uuid not null references public.roles(id) on delete cascade,
  restaurant_id uuid references public.restaurants(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete cascade,
  scope role_scope not null default 'tenant',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index user_roles_tenant_id_idx on public.user_roles(tenant_id);
create index user_roles_user_id_idx on public.user_roles(user_id);
create index user_roles_branch_id_idx on public.user_roles(branch_id);

create trigger set_user_roles_updated_at
before update on public.user_roles
for each row execute function public.set_updated_at();
```

---

# 8. Menu Tables

## 8.1 categories

```sql
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  parent_id uuid references public.categories(id) on delete set null,
  name text not null,
  name_ar text,
  slug text not null,
  description text,
  description_ar text,
  image_url text,
  sort_order int default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (restaurant_id, slug)
);

create index categories_tenant_id_idx on public.categories(tenant_id);
create index categories_restaurant_id_idx on public.categories(restaurant_id);

create trigger set_categories_updated_at
before update on public.categories
for each row execute function public.set_updated_at();
```

## 8.2 products

```sql
create table public.products (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  category_id uuid references public.categories(id) on delete set null,
  name text not null,
  name_ar text,
  slug text not null,
  description text,
  description_ar text,
  image_url text,
  base_price numeric(12,2) not null default 0,
  cost_price numeric(12,2) default 0,
  currency text default 'SAR',
  sku text,
  is_active boolean not null default true,
  is_available boolean not null default true,
  preparation_time_minutes int default 10,
  sort_order int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (restaurant_id, slug)
);

create index products_tenant_id_idx on public.products(tenant_id);
create index products_restaurant_id_idx on public.products(restaurant_id);
create index products_category_id_idx on public.products(category_id);
create index products_available_idx on public.products(is_available);

create trigger set_products_updated_at
before update on public.products
for each row execute function public.set_updated_at();
```

## 8.3 product_variants

```sql
create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  name text not null,
  name_ar text,
  price_delta numeric(12,2) default 0,
  sku text,
  is_active boolean not null default true,
  sort_order int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index product_variants_tenant_id_idx on public.product_variants(tenant_id);
create index product_variants_product_id_idx on public.product_variants(product_id);

create trigger set_product_variants_updated_at
before update on public.product_variants
for each row execute function public.set_updated_at();
```

## 8.4 modifier_groups

```sql
create table public.modifier_groups (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  name text not null,
  name_ar text,
  min_select int default 0,
  max_select int default 1,
  is_required boolean not null default false,
  sort_order int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index modifier_groups_tenant_id_idx on public.modifier_groups(tenant_id);
create index modifier_groups_restaurant_id_idx on public.modifier_groups(restaurant_id);

create trigger set_modifier_groups_updated_at
before update on public.modifier_groups
for each row execute function public.set_updated_at();
```

## 8.5 modifiers

```sql
create table public.modifiers (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  modifier_group_id uuid not null references public.modifier_groups(id) on delete cascade,
  name text not null,
  name_ar text,
  price_delta numeric(12,2) default 0,
  is_active boolean not null default true,
  sort_order int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index modifiers_tenant_id_idx on public.modifiers(tenant_id);
create index modifiers_group_id_idx on public.modifiers(modifier_group_id);

create trigger set_modifiers_updated_at
before update on public.modifiers
for each row execute function public.set_updated_at();
```

## 8.6 product_modifier_groups

```sql
create table public.product_modifier_groups (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  modifier_group_id uuid not null references public.modifier_groups(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (product_id, modifier_group_id)
);

create index product_modifier_groups_tenant_id_idx on public.product_modifier_groups(tenant_id);
```

---

# 9. Customers

```sql
create table public.customers (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  name text,
  name_ar text,
  phone text,
  email text,
  city text,
  area text,
  total_orders int default 0,
  total_spent numeric(12,2) default 0,
  last_order_at timestamptz,
  source text,
  status text default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create index customers_tenant_id_idx on public.customers(tenant_id);
create index customers_restaurant_id_idx on public.customers(restaurant_id);
create index customers_phone_idx on public.customers(phone);

create trigger set_customers_updated_at
before update on public.customers
for each row execute function public.set_updated_at();
```

---

# 10. Orders Tables

## 10.1 orders

```sql
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid not null references public.restaurants(id) on delete cascade,
  branch_id uuid not null references public.branches(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete set null,
  order_number text not null,
  source order_source not null default 'smart_order_desk',
  mode order_mode not null default 'dine_in',
  status order_status not null default 'new',
  payment_status payment_status not null default 'pending',
  subtotal numeric(12,2) not null default 0,
  discount_total numeric(12,2) not null default 0,
  tax_total numeric(12,2) not null default 0,
  delivery_fee numeric(12,2) not null default 0,
  service_fee numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  currency text not null default 'SAR',
  table_number text,
  notes text,
  kitchen_notes text,
  created_by_user_id uuid references public.users(id) on delete set null,
  assigned_to_user_id uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now(),
  accepted_at timestamptz,
  preparing_at timestamptz,
  ready_at timestamptz,
  completed_at timestamptz,
  cancelled_at timestamptz,
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  unique (branch_id, order_number)
);

create index orders_tenant_id_idx on public.orders(tenant_id);
create index orders_restaurant_id_idx on public.orders(restaurant_id);
create index orders_branch_id_idx on public.orders(branch_id);
create index orders_status_idx on public.orders(status);
create index orders_created_at_idx on public.orders(created_at desc);
create index orders_customer_id_idx on public.orders(customer_id);

create trigger set_orders_updated_at
before update on public.orders
for each row execute function public.set_updated_at();
```

## 10.2 order_items

```sql
create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_variant_id uuid references public.product_variants(id) on delete set null,
  name_snapshot text not null,
  name_ar_snapshot text,
  price_snapshot numeric(12,2) not null default 0,
  quantity int not null default 1,
  subtotal numeric(12,2) not null default 0,
  notes text,
  status kitchen_item_status default 'queued',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index order_items_tenant_id_idx on public.order_items(tenant_id);
create index order_items_order_id_idx on public.order_items(order_id);

create trigger set_order_items_updated_at
before update on public.order_items
for each row execute function public.set_updated_at();
```

## 10.3 order_item_modifiers

```sql
create table public.order_item_modifiers (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  order_item_id uuid not null references public.order_items(id) on delete cascade,
  modifier_id uuid references public.modifiers(id) on delete set null,
  name_snapshot text not null,
  name_ar_snapshot text,
  price_delta_snapshot numeric(12,2) default 0,
  quantity int default 1,
  created_at timestamptz not null default now()
);

create index order_item_modifiers_tenant_id_idx on public.order_item_modifiers(tenant_id);
create index order_item_modifiers_order_item_id_idx on public.order_item_modifiers(order_item_id);
```

## 10.4 payments

```sql
create table public.payments (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  order_id uuid not null references public.orders(id) on delete cascade,
  provider text,
  method text,
  status payment_status not null default 'pending',
  amount numeric(12,2) not null default 0,
  currency text default 'SAR',
  transaction_id text,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index payments_tenant_id_idx on public.payments(tenant_id);
create index payments_order_id_idx on public.payments(order_id);

create trigger set_payments_updated_at
before update on public.payments
for each row execute function public.set_updated_at();
```

---

# 11. KDS Tables

## 11.1 kitchen_stations

```sql
create table public.kitchen_stations (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  branch_id uuid not null references public.branches(id) on delete cascade,
  name text not null,
  name_ar text,
  code text not null,
  description text,
  is_active boolean not null default true,
  sort_order int default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (branch_id, code)
);

create index kitchen_stations_tenant_id_idx on public.kitchen_stations(tenant_id);
create index kitchen_stations_branch_id_idx on public.kitchen_stations(branch_id);

create trigger set_kitchen_stations_updated_at
before update on public.kitchen_stations
for each row execute function public.set_updated_at();
```

## 11.2 kitchen_order_items

```sql
create table public.kitchen_order_items (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  order_item_id uuid not null references public.order_items(id) on delete cascade,
  kitchen_station_id uuid references public.kitchen_stations(id) on delete set null,
  status kitchen_item_status not null default 'queued',
  started_at timestamptz,
  completed_at timestamptz,
  assigned_to_user_id uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index kitchen_order_items_tenant_id_idx on public.kitchen_order_items(tenant_id);
create index kitchen_order_items_station_id_idx on public.kitchen_order_items(kitchen_station_id);
create index kitchen_order_items_status_idx on public.kitchen_order_items(status);

create trigger set_kitchen_order_items_updated_at
before update on public.kitchen_order_items
for each row execute function public.set_updated_at();
```

---

# 12. Notifications, Tasks, AI

## 12.1 notifications

```sql
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  user_id uuid references public.users(id) on delete cascade,
  restaurant_id uuid references public.restaurants(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete cascade,
  type text not null,
  title text not null,
  title_ar text,
  message text,
  message_ar text,
  priority priority_level not null default 'medium',
  status text not null default 'unread',
  action_url text,
  created_at timestamptz not null default now(),
  read_at timestamptz
);

create index notifications_tenant_id_idx on public.notifications(tenant_id);
create index notifications_user_id_idx on public.notifications(user_id);
create index notifications_status_idx on public.notifications(status);
```

## 12.2 tasks

```sql
create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid references public.restaurants(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete cascade,
  title text not null,
  title_ar text,
  description text,
  description_ar text,
  status task_status not null default 'open',
  priority priority_level not null default 'medium',
  source text,
  source_id uuid,
  assigned_to_user_id uuid references public.users(id) on delete set null,
  created_by_user_id uuid references public.users(id) on delete set null,
  due_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index tasks_tenant_id_idx on public.tasks(tenant_id);
create index tasks_branch_id_idx on public.tasks(branch_id);
create index tasks_status_idx on public.tasks(status);
create index tasks_assigned_to_user_id_idx on public.tasks(assigned_to_user_id);

create trigger set_tasks_updated_at
before update on public.tasks
for each row execute function public.set_updated_at();
```

## 12.3 ai_recommendations

```sql
create table public.ai_recommendations (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid references public.restaurants(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete cascade,
  type text not null,
  title text not null,
  title_ar text,
  description text,
  description_ar text,
  priority priority_level not null default 'medium',
  status text not null default 'new',
  impact_estimate jsonb default '{}'::jsonb,
  source_context jsonb default '{}'::jsonb,
  created_by_ai_model text,
  approved_by_user_id uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index ai_recommendations_tenant_id_idx on public.ai_recommendations(tenant_id);
create index ai_recommendations_priority_idx on public.ai_recommendations(priority);
create index ai_recommendations_status_idx on public.ai_recommendations(status);

create trigger set_ai_recommendations_updated_at
before update on public.ai_recommendations
for each row execute function public.set_updated_at();
```

## 12.4 ai_decision_logs

```sql
create table public.ai_decision_logs (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  ai_recommendation_id uuid references public.ai_recommendations(id) on delete cascade,
  action_type text not null,
  action_payload jsonb default '{}'::jsonb,
  status text not null default 'pending',
  approved_by_user_id uuid references public.users(id) on delete set null,
  executed_at timestamptz,
  created_at timestamptz not null default now()
);

create index ai_decision_logs_tenant_id_idx on public.ai_decision_logs(tenant_id);
```

---

# 13. Integrations, Files, Audit

## 13.1 integrations

```sql
create table public.integrations (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid references public.restaurants(id) on delete cascade,
  provider text not null,
  type text not null,
  status integration_status not null default 'not_connected',
  credentials_ref text,
  settings jsonb default '{}'::jsonb,
  last_sync_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index integrations_tenant_id_idx on public.integrations(tenant_id);
create index integrations_provider_idx on public.integrations(provider);

create trigger set_integrations_updated_at
before update on public.integrations
for each row execute function public.set_updated_at();
```

## 13.2 files

```sql
create table public.files (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  restaurant_id uuid references public.restaurants(id) on delete cascade,
  branch_id uuid references public.branches(id) on delete cascade,
  uploaded_by_user_id uuid references public.users(id) on delete set null,
  name text not null,
  url text not null,
  mime_type text,
  size_bytes bigint,
  entity_type text,
  entity_id uuid,
  created_at timestamptz not null default now()
);

create index files_tenant_id_idx on public.files(tenant_id);
create index files_entity_idx on public.files(entity_type, entity_id);
```

## 13.3 audit_logs

```sql
create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid references public.tenants(id) on delete cascade,
  user_id uuid references public.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  old_values jsonb,
  new_values jsonb,
  ip_address text,
  user_agent text,
  created_at timestamptz not null default now()
);

create index audit_logs_tenant_id_idx on public.audit_logs(tenant_id);
create index audit_logs_entity_idx on public.audit_logs(entity_type, entity_id);
create index audit_logs_created_at_idx on public.audit_logs(created_at desc);
```

---

# 14. Enable RLS

```sql
alter table public.tenants enable row level security;
alter table public.restaurants enable row level security;
alter table public.branches enable row level security;
alter table public.users enable row level security;
alter table public.roles enable row level security;
alter table public.role_permissions enable row level security;
alter table public.user_roles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.modifier_groups enable row level security;
alter table public.modifiers enable row level security;
alter table public.product_modifier_groups enable row level security;
alter table public.customers enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.order_item_modifiers enable row level security;
alter table public.payments enable row level security;
alter table public.kitchen_stations enable row level security;
alter table public.kitchen_order_items enable row level security;
alter table public.notifications enable row level security;
alter table public.tasks enable row level security;
alter table public.ai_recommendations enable row level security;
alter table public.ai_decision_logs enable row level security;
alter table public.integrations enable row level security;
alter table public.files enable row level security;
alter table public.audit_logs enable row level security;
```

---

# 15. RLS Policy Pattern

## 15.1 Generic tenant select policy

مثال عام:

```sql
create policy "tenant members can select restaurants"
on public.restaurants
for select
using (
  tenant_id in (select public.current_user_tenant_ids())
  or public.is_super_admin()
);
```

## 15.2 Generic tenant insert policy

```sql
create policy "tenant members can insert restaurants"
on public.restaurants
for insert
with check (
  tenant_id in (select public.current_user_tenant_ids())
  or public.is_super_admin()
);
```

## 15.3 Generic tenant update policy

```sql
create policy "tenant members can update restaurants"
on public.restaurants
for update
using (
  tenant_id in (select public.current_user_tenant_ids())
  or public.is_super_admin()
)
with check (
  tenant_id in (select public.current_user_tenant_ids())
  or public.is_super_admin()
);
```

## 15.4 Apply same pattern to tenant tables

طبّق نفس النمط على:

```text
branches
categories
products
orders
order_items
customers
tasks
notifications
ai_recommendations
```

> لاحقًا نطور policies أكثر دقة حسب permissions، لكن للـ MVP هذا يكفي كبداية آمنة نسبيًا مع tenant isolation.

---

# 16. Branch-Level Policy — Later Enhancement

للمستخدمين المرتبطين بفرع فقط:

```sql
create or replace function public.current_user_branch_ids()
returns setof uuid
language sql
security definer
as $$
  select ur.branch_id
  from public.user_roles ur
  join public.users u on u.id = ur.user_id
  where u.auth_user_id = auth.uid()
    and ur.branch_id is not null
    and u.status = 'active';
$$;
```

مثال orders:

```sql
create policy "branch users can view scoped orders"
on public.orders
for select
using (
  tenant_id in (select public.current_user_tenant_ids())
  and (
    branch_id in (select public.current_user_branch_ids())
    or public.is_super_admin()
  )
);
```

> في MVP يمكن البدء بـ tenant-level ثم تضييقها branch-level قبل production.

---

# 17. Storage Buckets

## 17.1 Buckets

```text
restaurant-assets
product-images
user-avatars
documents
ai-uploads
```

## 17.2 Rules

```text
restaurant-assets:
logos, brand files

product-images:
menu/product photos

user-avatars:
staff/customer avatars

documents:
invoices, licenses, staff docs

ai-uploads:
files attached to AI prompts
```

## 17.3 Security

```text
Do not make private documents public.
Product images can be public.
Invoices and staff documents must be private.
Use signed URLs for private files.
```

---

# 18. Realtime Channels

## 18.1 MVP Realtime Channels

```text
orders:{tenant_id}:{branch_id}
kds:{tenant_id}:{branch_id}
notifications:{tenant_id}:{user_id}
```

## 18.2 Realtime Events

```text
order.created
order.status_changed
order.ready
order.delayed
kds.item_started
kds.item_ready
notification.created
```

## 18.3 Tables to enable realtime

```text
orders
order_items
kitchen_order_items
notifications
tasks
```

---

# 19. Seed Data Plan

Seed data يجب أن يأتي من:

```text
RestoMind_AI_Mock_Data_Specification.md
```

## 19.1 Seed Order

```text
1. tenants
2. restaurants
3. branches
4. users
5. roles
6. permissions
7. user_roles
8. categories
9. products
10. modifier_groups
11. modifiers
12. product_modifier_groups
13. customers
14. orders
15. order_items
16. payments
17. kitchen_stations
18. kitchen_order_items
19. tasks
20. notifications
21. ai_recommendations
22. integrations
```

---

# 20. Migration Order

## Migration 001

```text
extensions
enums
helper functions
```

## Migration 002

```text
core SaaS tables
tenants
restaurants
branches
users
roles
permissions
```

## Migration 003

```text
menu tables
categories
products
variants
modifiers
```

## Migration 004

```text
customers
orders
order_items
payments
```

## Migration 005

```text
kds
notifications
tasks
ai
integrations
files
audit logs
```

## Migration 006

```text
RLS policies
```

## Migration 007

```text
seed data
```

---

# 21. Supabase Client Structure

## 21.1 File structure

```text
lib/supabase/
  client.ts
  server.ts
  middleware.ts
  types.ts
```

## 21.2 Browser client

```ts
// lib/supabase/client.ts
import { createBrowserClient } from "@supabase/ssr"

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
```

## 21.3 Server client

يتم تنفيذه لاحقًا حسب Next.js cookies pattern.

---

# 22. Environment Variables

```text
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DATABASE_URL=
```

Rules:

```text
Never expose service role key to browser.
Only use service role in trusted server contexts.
```

---

# 23. Security Checklist Before Production

```text
RLS enabled on all tenant tables
Policies tested with multiple tenants
Branch-level access tested
Service role not exposed
Private storage buckets protected
Customer PII permissions checked
Audit logs enabled for sensitive actions
Exports restricted
AI actions require approval
Payment actions protected
```

---

# 24. MVP Supabase Implementation Tasks

## Task DB-01

```text
Initialize Supabase project.
```

## Task DB-02

```text
Create enums and helper functions.
```

## Task DB-03

```text
Create core SaaS tables.
```

## Task DB-04

```text
Create menu and product tables.
```

## Task DB-05

```text
Create orders and payments tables.
```

## Task DB-06

```text
Create KDS tables.
```

## Task DB-07

```text
Create AI, tasks, notifications.
```

## Task DB-08

```text
Enable RLS and basic tenant policies.
```

## Task DB-09

```text
Create storage buckets.
```

## Task DB-10

```text
Seed mock data.
```

---

# 25. Prompt جاهز لتنفيذ Supabase Plan

```text
You are inside the RestoMind AI repository.

Read:
- RestoMind_AI_Supabase_Database_Implementation_Plan.md
- RestoMind_AI_Technical_Architecture_Pack.md
- RestoMind_AI_Mock_Data_Specification.md
- .agents/skills/database-schema-design
- .agents/skills/supabase-postgres-best-practices
- .agents/skills/multi-tenant-saas
- .agents/skills/auth-rbac-permissions

Task:
Create Supabase migrations for the MVP database.

Before coding:
1. Explain migration files to create.
2. Confirm MVP scope.
3. Confirm RLS strategy.

Then create:
- migrations for enums/helpers
- migrations for core tables
- migrations for menu/orders/KDS/AI tables
- migrations for RLS
- seed file from mock data

Do not create post-MVP tables unless necessary.
Do not weaken tenant isolation.
```

---

# 26. What Not to Do

لا تفعل الآن:

```text
لا تبني full accounting schema
لا تبني payroll كامل
لا تبني loyalty معقد
لا تبني delivery app sync tables بشكل عميق
لا تبني AI automation execution بدون approval
لا تجعل storage كله public
لا تعطل RLS للتسهيل
```

---

# 27. Definition of Done

تعتبر خطة Supabase منفذة عندما:

```text
All MVP tables created
Enums created
Indexes created
RLS enabled
Basic policies exist
Supabase client setup ready
Storage buckets planned or created
Seed data inserted
Two-tenant isolation tested
Branch access tested
App can query basic dashboard/menu/orders
```

---

# 28. Summary

هذا الملف هو خطة تنفيذ Supabase لمشروع RestoMind AI.

يجب استخدامه قبل بناء الباك اند الحقيقي أو ربط قاعدة البيانات.

الترتيب الصحيح:

```text
Mock Data first
Schema second
RLS third
Seed fourth
API fifth
Realtime sixth
```
