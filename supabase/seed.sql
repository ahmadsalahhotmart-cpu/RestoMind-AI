-- Migration Pack 011: Initial Database Seed
-- Based on: docs/02-architecture/RestoMind_AI_Initial_Database_Seeding_Strategy.md
-- Run after migrations 001-009 have been applied.
-- This file is idempotent: re-runs are safe using on conflict (legacy_id) do update.
-- No hard-coded UUIDs. All FKs resolved via subqueries by legacy_id.
-- No real auth.users created. app_users.auth_user_id remains null.

-- ============================================================
-- SECTION 01: TENANTS
-- ============================================================

insert into public.tenants (
  legacy_id, name, slug, status, plan_code, currency, country, timezone
) values (
  'tenant_smoke_house',
  'Smoke House Group',
  'smoke-house-group',
  'active',
  'growth',
  'SAR',
  'Saudi Arabia',
  'Asia/Riyadh'
)
on conflict (legacy_id) do update
set
  name = excluded.name,
  slug = excluded.slug,
  status = excluded.status,
  plan_code = excluded.plan_code,
  currency = excluded.currency,
  country = excluded.country,
  timezone = excluded.timezone,
  updated_at = now();

-- ============================================================
-- SECTION 02: RESTAURANTS
-- ============================================================

insert into public.restaurants (
  legacy_id, tenant_id, name, name_ar, slug, description, description_ar,
  country, city, currency, timezone, language, status, logo_url, brand_color
) values (
  'rest_smoke_house',
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  'Smoke House',
  'سموك هاوس',
  'smoke-house',
  'Premium smoked burgers, grilled meals, and direct ordering experiences.',
  'مطعم متخصص في البرجر المدخن والوجبات المشوية وتجربة الطلب المباشر.',
  'Saudi Arabia',
  'Riyadh',
  'SAR',
  'Asia/Riyadh',
  'ar',
  'active',
  '/assets/mock/logos/smoke-house-logo.svg',
  '#0F4F4A'
)
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  description = excluded.description,
  description_ar = excluded.description_ar,
  status = excluded.status,
  logo_url = excluded.logo_url,
  brand_color = excluded.brand_color,
  updated_at = now();

-- ============================================================
-- SECTION 03: BRANCHES
-- manager_user_id set to null here; backfilled after app_users exist.
-- ============================================================

insert into public.branches (
  legacy_id, tenant_id, restaurant_id, name, name_ar, slug,
  city, area, address, phone, status, health_score, opening_hours
) values
  (
    'branch_riyadh',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Riyadh Branch',
    'فرع الرياض',
    'riyadh',
    'Riyadh',
    'Al Olaya',
    'Olaya Street, Riyadh',
    '+966500000001',
    'active',
    92,
    '{"saturday":"12:00-02:00","sunday":"12:00-02:00","monday":"12:00-02:00","tuesday":"12:00-02:00","wednesday":"12:00-02:00","thursday":"12:00-03:00","friday":"13:00-03:00"}'::jsonb
  ),
  (
    'branch_jeddah',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Jeddah Branch',
    'فرع جدة',
    'jeddah',
    'Jeddah',
    'Al Rawdah',
    'Al Rawdah District, Jeddah',
    '+966500000002',
    'active',
    78,
    '{"saturday":"12:00-02:00","sunday":"12:00-02:00","monday":"12:00-02:00","tuesday":"12:00-02:00","wednesday":"12:00-02:00","thursday":"12:00-03:00","friday":"13:00-03:00"}'::jsonb
  ),
  (
    'branch_dammam',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Dammam Branch',
    'فرع الدمام',
    'dammam',
    'Dammam',
    'Al Faisaliyah',
    'Al Faisaliyah, Dammam',
    '+966500000003',
    'active',
    84,
    '{"saturday":"12:00-01:00","sunday":"12:00-01:00","monday":"12:00-01:00","tuesday":"12:00-01:00","wednesday":"12:00-01:00","thursday":"12:00-02:00","friday":"13:00-02:00"}'::jsonb
  )
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  city = excluded.city,
  area = excluded.area,
  address = excluded.address,
  phone = excluded.phone,
  status = excluded.status,
  health_score = excluded.health_score,
  opening_hours = excluded.opening_hours,
  updated_at = now();

-- ============================================================
-- SECTION 04: APP_USERS
-- auth_user_id = null for all. No real auth.users created in this pack.
-- ============================================================

insert into public.app_users (
  legacy_id, tenant_id, name, name_ar, email, phone, avatar_url, status, locale, primary_branch_id
) values
  (
    'user_owner',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'Fahad Al-Qahtani',
    'فهد القحطاني',
    'owner@smokehouse.sa',
    '+966511111111',
    '/assets/mock/avatars/owner.png',
    'active',
    'ar',
    null
  ),
  (
    'user_branch_manager_riyadh',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'Noura Al-Harbi',
    'نورة الحربي',
    'riyadh.manager@smokehouse.sa',
    '+966522222221',
    '/assets/mock/avatars/noura.png',
    'active',
    'ar',
    (select id from public.branches where legacy_id = 'branch_riyadh')
  ),
  (
    'user_branch_manager_jeddah',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'Abdullah Al-Shehri',
    'عبدالله الشهري',
    'jeddah.manager@smokehouse.sa',
    '+966522222222',
    '/assets/mock/avatars/abdullah.png',
    'active',
    'ar',
    (select id from public.branches where legacy_id = 'branch_jeddah')
  ),
  (
    'user_branch_manager_dammam',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'Mishaal Al-Otaibi',
    'مشعل العتيبي',
    'dammam.manager@smokehouse.sa',
    '+966522222223',
    '/assets/mock/avatars/mishaal.png',
    'active',
    'ar',
    (select id from public.branches where legacy_id = 'branch_dammam')
  ),
  (
    'user_cashier_riyadh',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'Sara Al-Otaibi',
    'سارة العتيبي',
    'cashier.riyadh@smokehouse.sa',
    '+966533333331',
    '/assets/mock/avatars/sara.png',
    'active',
    'ar',
    (select id from public.branches where legacy_id = 'branch_riyadh')
  ),
  (
    'user_kitchen_riyadh',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'Khaled Al-Mutairi',
    'خالد المطيري',
    'kitchen.riyadh@smokehouse.sa',
    '+966544444441',
    '/assets/mock/avatars/khaled.png',
    'active',
    'ar',
    (select id from public.branches where legacy_id = 'branch_riyadh')
  ),
  (
    'user_marketing',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'Lama Al-Zahrani',
    'لمى الزهراني',
    'marketing@smokehouse.sa',
    '+966555555551',
    '/assets/mock/avatars/lama.png',
    'active',
    'ar',
    null
  ),
  (
    'user_accountant',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'Omar Al-Dossari',
    'عمر الدوسري',
    'finance@smokehouse.sa',
    '+966566666661',
    '/assets/mock/avatars/omar.png',
    'active',
    'ar',
    null
  ),
  (
    'user_inventory',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'Haya Al-Ghamdi',
    'هيا الغامدي',
    'inventory@smokehouse.sa',
    '+966577777771',
    '/assets/mock/avatars/haya.png',
    'active',
    'ar',
    (select id from public.branches where legacy_id = 'branch_riyadh')
  )
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  phone = excluded.phone,
  avatar_url = excluded.avatar_url,
  status = excluded.status,
  primary_branch_id = excluded.primary_branch_id,
  updated_at = now();

-- ============================================================
-- SECTION 05: ROLES
-- All roles tenant-owned for MVP simplicity.
-- ============================================================

insert into public.roles (
  legacy_id, tenant_id, name, name_ar, code, scope, is_system_role
) values
  (
    'role_owner',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'Owner',
    'المالك',
    'owner',
    'tenant',
    false
  ),
  (
    'role_admin',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'Admin',
    'مدير النظام',
    'admin',
    'restaurant',
    false
  ),
  (
    'role_branch_manager',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'Branch Manager',
    'مدير الفرع',
    'branch_manager',
    'branch',
    false
  ),
  (
    'role_cashier',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'Cashier',
    'كاشير',
    'cashier',
    'branch',
    false
  ),
  (
    'role_kitchen',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'Kitchen Staff',
    'فريق المطبخ',
    'kitchen_staff',
    'branch',
    false
  ),
  (
    'role_marketing',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'Marketing Manager',
    'مدير التسويق',
    'marketing_manager',
    'restaurant',
    false
  ),
  (
    'role_accountant',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'Accountant',
    'محاسب',
    'accountant',
    'restaurant',
    false
  ),
  (
    'role_inventory',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'Inventory Manager',
    'مسؤول المخزون',
    'inventory_manager',
    'branch',
    false
  )
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  scope = excluded.scope,
  updated_at = now();

-- ============================================================
-- SECTION 06: PERMISSIONS (synthesized MVP set)
-- No permissions mock exists; this is a compact MVP synthesis.
-- ============================================================

insert into public.permissions (code, name, module) values
  ('orders.read',         'Read Orders',         'orders'),
  ('orders.update_status','Update Order Status', 'orders'),
  ('menu.read',           'Read Menu',           'menu'),
  ('menu.manage',         'Manage Menu',         'menu'),
  ('kds.read',            'Read KDS',            'kds'),
  ('kds.update_status',   'Update KDS Status',   'kds'),
  ('finance.read',        'Read Finance',         'finance'),
  ('inventory.read',      'Read Inventory',       'inventory'),
  ('inventory.manage',    'Manage Inventory',     'inventory'),
  ('ai.read',             'Read AI Insights',     'ai'),
  ('campaigns.read',      'Read Campaigns',       'campaigns'),
  ('campaigns.manage',    'Manage Campaigns',     'campaigns'),
  ('tasks.read',          'Read Tasks',           'tasks'),
  ('tasks.manage',        'Manage Tasks',         'tasks'),
  ('branches.read',       'Read Branches',        'branches'),
  ('branches.manage',     'Manage Branches',      'branches'),
  ('users.read',          'Read Users',           'users'),
  ('users.manage',        'Manage Users',         'users')
on conflict (code) do update set
  name = excluded.name,
  module = excluded.module,
  updated_at = now();

-- ============================================================
-- SECTION 07: ROLE_PERMISSIONS (synthesized MVP set)
-- owner -> all permissions
-- admin -> all permissions
-- branch_manager -> orders.read, orders.update_status, menu.read,
--                  kds.read, kds.update_status, inventory.read,
--                  tasks.read, tasks.manage, branches.read
-- cashier -> orders.read, orders.update_status, menu.read
-- kitchen_staff -> kds.read, kds.update_status, orders.read
-- marketing_manager -> ai.read, campaigns.read, campaigns.manage, orders.read
-- accountant -> finance.read, orders.read
-- inventory_manager -> inventory.read, inventory.manage, menu.read
-- ============================================================

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from (select id from public.roles where code = 'owner' and tenant_id = (select id from public.tenants where legacy_id = 'tenant_smoke_house')) r
cross join (select id from public.permissions where code in (
  'orders.read','orders.update_status','menu.read','menu.manage',
  'kds.read','kds.update_status','finance.read','inventory.read',
  'inventory.manage','ai.read','campaigns.read','campaigns.manage',
  'tasks.read','tasks.manage','branches.read','branches.manage',
  'users.read','users.manage'
)) p
on conflict (role_id, permission_id) do nothing;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from (select id from public.roles where code = 'admin' and tenant_id = (select id from public.tenants where legacy_id = 'tenant_smoke_house')) r
cross join (select id from public.permissions where code in (
  'orders.read','orders.update_status','menu.read','menu.manage',
  'kds.read','kds.update_status','finance.read','inventory.read',
  'inventory.manage','ai.read','campaigns.read','campaigns.manage',
  'tasks.read','tasks.manage','branches.read','branches.manage',
  'users.read','users.manage'
)) p
on conflict (role_id, permission_id) do nothing;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from (select id from public.roles where code = 'branch_manager' and tenant_id = (select id from public.tenants where legacy_id = 'tenant_smoke_house')) r
cross join (select id from public.permissions where code in (
  'orders.read','orders.update_status','menu.read',
  'kds.read','kds.update_status','inventory.read',
  'tasks.read','tasks.manage','branches.read'
)) p
on conflict (role_id, permission_id) do nothing;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from (select id from public.roles where code = 'cashier' and tenant_id = (select id from public.tenants where legacy_id = 'tenant_smoke_house')) r
cross join (select id from public.permissions where code in (
  'orders.read','orders.update_status','menu.read'
)) p
on conflict (role_id, permission_id) do nothing;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from (select id from public.roles where code = 'kitchen_staff' and tenant_id = (select id from public.tenants where legacy_id = 'tenant_smoke_house')) r
cross join (select id from public.permissions where code in (
  'kds.read','kds.update_status','orders.read'
)) p
on conflict (role_id, permission_id) do nothing;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from (select id from public.roles where code = 'marketing_manager' and tenant_id = (select id from public.tenants where legacy_id = 'tenant_smoke_house')) r
cross join (select id from public.permissions where code in (
  'ai.read','campaigns.read','campaigns.manage','orders.read'
)) p
on conflict (role_id, permission_id) do nothing;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from (select id from public.roles where code = 'accountant' and tenant_id = (select id from public.tenants where legacy_id = 'tenant_smoke_house')) r
cross join (select id from public.permissions where code in (
  'finance.read','orders.read'
)) p
on conflict (role_id, permission_id) do nothing;

insert into public.role_permissions (role_id, permission_id)
select r.id, p.id
from (select id from public.roles where code = 'inventory_manager' and tenant_id = (select id from public.tenants where legacy_id = 'tenant_smoke_house')) r
cross join (select id from public.permissions where code in (
  'inventory.read','inventory.manage','menu.read'
)) p
on conflict (role_id, permission_id) do nothing;

-- ============================================================
-- SECTION 08: USER_ROLES (synthesized from mock user role + branchId)
-- ============================================================

-- user_owner -> owner at scope=tenant
insert into public.user_roles (tenant_id, user_id, role_id, scope)
select
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.app_users where legacy_id = 'user_owner'),
  (select id from public.roles where code = 'owner' and tenant_id = (select id from public.tenants where legacy_id = 'tenant_smoke_house')),
  'tenant'
on conflict (tenant_id, user_id, role_id) where scope = 'tenant'
do nothing;

-- user_branch_manager_riyadh -> branch_manager at scope=branch (branch_riyadh)
insert into public.user_roles (tenant_id, user_id, role_id, scope, branch_id)
select
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.app_users where legacy_id = 'user_branch_manager_riyadh'),
  (select id from public.roles where code = 'branch_manager' and tenant_id = (select id from public.tenants where legacy_id = 'tenant_smoke_house')),
  'branch',
  (select id from public.branches where legacy_id = 'branch_riyadh')
on conflict (tenant_id, user_id, role_id, branch_id) where scope = 'branch'
do nothing;

-- user_branch_manager_jeddah -> branch_manager at scope=branch (branch_jeddah)
insert into public.user_roles (tenant_id, user_id, role_id, scope, branch_id)
select
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.app_users where legacy_id = 'user_branch_manager_jeddah'),
  (select id from public.roles where code = 'branch_manager' and tenant_id = (select id from public.tenants where legacy_id = 'tenant_smoke_house')),
  'branch',
  (select id from public.branches where legacy_id = 'branch_jeddah')
on conflict (tenant_id, user_id, role_id, branch_id) where scope = 'branch'
do nothing;

-- user_branch_manager_dammam -> branch_manager at scope=branch (branch_dammam)
insert into public.user_roles (tenant_id, user_id, role_id, scope, branch_id)
select
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.app_users where legacy_id = 'user_branch_manager_dammam'),
  (select id from public.roles where code = 'branch_manager' and tenant_id = (select id from public.tenants where legacy_id = 'tenant_smoke_house')),
  'branch',
  (select id from public.branches where legacy_id = 'branch_dammam')
on conflict (tenant_id, user_id, role_id, branch_id) where scope = 'branch'
do nothing;

-- user_cashier_riyadh -> cashier at scope=branch (branch_riyadh)
insert into public.user_roles (tenant_id, user_id, role_id, scope, branch_id)
select
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.app_users where legacy_id = 'user_cashier_riyadh'),
  (select id from public.roles where code = 'cashier' and tenant_id = (select id from public.tenants where legacy_id = 'tenant_smoke_house')),
  'branch',
  (select id from public.branches where legacy_id = 'branch_riyadh')
on conflict (tenant_id, user_id, role_id, branch_id) where scope = 'branch'
do nothing;

-- user_kitchen_riyadh -> kitchen_staff at scope=branch (branch_riyadh)
insert into public.user_roles (tenant_id, user_id, role_id, scope, branch_id)
select
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.app_users where legacy_id = 'user_kitchen_riyadh'),
  (select id from public.roles where code = 'kitchen_staff' and tenant_id = (select id from public.tenants where legacy_id = 'tenant_smoke_house')),
  'branch',
  (select id from public.branches where legacy_id = 'branch_riyadh')
on conflict (tenant_id, user_id, role_id, branch_id) where scope = 'branch'
do nothing;

-- user_marketing -> marketing_manager at scope=restaurant
insert into public.user_roles (tenant_id, user_id, role_id, scope, restaurant_id)
select
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.app_users where legacy_id = 'user_marketing'),
  (select id from public.roles where code = 'marketing_manager' and tenant_id = (select id from public.tenants where legacy_id = 'tenant_smoke_house')),
  'restaurant',
  (select id from public.restaurants where legacy_id = 'rest_smoke_house')
on conflict (tenant_id, user_id, role_id, restaurant_id) where scope = 'restaurant'
do nothing;

-- user_accountant -> accountant at scope=restaurant
insert into public.user_roles (tenant_id, user_id, role_id, scope, restaurant_id)
select
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.app_users where legacy_id = 'user_accountant'),
  (select id from public.roles where code = 'accountant' and tenant_id = (select id from public.tenants where legacy_id = 'tenant_smoke_house')),
  'restaurant',
  (select id from public.restaurants where legacy_id = 'rest_smoke_house')
on conflict (tenant_id, user_id, role_id, restaurant_id) where scope = 'restaurant'
do nothing;

-- user_inventory -> inventory_manager at scope=branch (branch_riyadh)
insert into public.user_roles (tenant_id, user_id, role_id, scope, branch_id)
select
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.app_users where legacy_id = 'user_inventory'),
  (select id from public.roles where code = 'inventory_manager' and tenant_id = (select id from public.tenants where legacy_id = 'tenant_smoke_house')),
  'branch',
  (select id from public.branches where legacy_id = 'branch_riyadh')
on conflict (tenant_id, user_id, role_id, branch_id) where scope = 'branch'
do nothing;

-- ============================================================
-- SECTION 09: BACKFILL branches.manager_user_id
-- Done after app_users exist so the FK reference is valid.
-- ============================================================

update public.branches set manager_user_id =
  (select id from public.app_users where legacy_id = 'user_branch_manager_riyadh')
where legacy_id = 'branch_riyadh';

update public.branches set manager_user_id =
  (select id from public.app_users where legacy_id = 'user_branch_manager_jeddah')
where legacy_id = 'branch_jeddah';

update public.branches set manager_user_id =
  (select id from public.app_users where legacy_id = 'user_branch_manager_dammam')
where legacy_id = 'branch_dammam';

-- ============================================================
-- SECTION 10: MENU_CATEGORIES
-- ============================================================

insert into public.menu_categories (
  legacy_id, tenant_id, restaurant_id, name, name_ar, slug,
  image_url, sort_order, is_active
) values
  (
    'cat_burgers',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Burgers',
    'برجر',
    'burgers',
    '/assets/mock/categories/burgers.png',
    1,
    true
  ),
  (
    'cat_grilled',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Grilled Meals',
    'وجبات مشوية',
    'grilled-meals',
    '/assets/mock/categories/grilled.png',
    2,
    true
  ),
  (
    'cat_combos',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Combos',
    'كومبو',
    'combos',
    '/assets/mock/categories/combos.png',
    3,
    true
  ),
  (
    'cat_sides',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Sides',
    'إضافات جانبية',
    'sides',
    '/assets/mock/categories/sides.png',
    4,
    true
  ),
  (
    'cat_drinks',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Drinks',
    'مشروبات',
    'drinks',
    '/assets/mock/categories/drinks.png',
    5,
    true
  ),
  (
    'cat_desserts',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Desserts',
    'حلويات',
    'desserts',
    '/assets/mock/categories/desserts.png',
    6,
    true
  )
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  image_url = excluded.image_url,
  sort_order = excluded.sort_order,
  is_active = excluded.is_active,
  updated_at = now();

-- ============================================================
-- SECTION 11: MENU_PRODUCTS
-- ============================================================

insert into public.menu_products (
  legacy_id, tenant_id, restaurant_id, category_id, name, name_ar,
  description, description_ar, image_url, base_price, cost_price,
  margin_percentage, preparation_time_minutes, is_available, is_active,
  popularity_score, stock_status, tags
) values
  (
    'prod_smoke_burger',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.menu_categories where legacy_id = 'cat_burgers'),
    'Smoke Burger',
    'سموك برجر',
    'Smoked beef patty, cheddar, caramelized onion, smoky sauce.',
    'قطعة لحم مدخنة، شيدر، بصل مكرمل، وصوص سموكي.',
    '/assets/images/product-placeholder.svg',
    39, 16, 58.9, 12,
    true, true, 94,
    'in_stock',
    ARRAY['best_seller','high_profit']
  ),
  (
    'prod_double_smoke',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.menu_categories where legacy_id = 'cat_burgers'),
    'Double Smoke Burger',
    'دبل سموك برجر',
    'Double smoked beef, double cheese, pickles, signature sauce.',
    'قطعتان لحم مدخن، جبن مضاعف، مخلل، وصوص خاص.',
    '/assets/images/product-placeholder.svg',
    49, 22, 55.1, 14,
    true, true, 89,
    'in_stock',
    ARRAY['popular']
  ),
  (
    'prod_brisket_burger',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.menu_categories where legacy_id = 'cat_burgers'),
    'Brisket Burger',
    'برجر بريسكيت',
    'Slow-cooked brisket, BBQ sauce, crispy onions.',
    'بريسكيت مطهو ببطء، صوص باربكيو، وبصل مقرمش.',
    '/assets/images/product-placeholder.svg',
    57, 31, 45.6, 16,
    true, true, 82,
    'low_stock',
    ARRAY['premium','low_stock']
  ),
  (
    'prod_grilled_chicken',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.menu_categories where legacy_id = 'cat_grilled'),
    'Grilled Chicken Plate',
    'طبق دجاج مشوي',
    'Charcoal grilled chicken served with rice and salad.',
    'دجاج مشوي على الفحم يقدم مع أرز وسلطة.',
    '/assets/images/product-placeholder.svg',
    42, 18, 57.1, 18,
    true, true, 76,
    'in_stock',
    ARRAY['lunch']
  ),
  (
    'prod_ribs_plate',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.menu_categories where legacy_id = 'cat_grilled'),
    'Smoked Ribs Plate',
    'طبق ريبز مدخن',
    'Smoked ribs with fries, coleslaw, and BBQ sauce.',
    'ريبز مدخن مع بطاطس، كولسلو، وصوص باربكيو.',
    '/assets/images/product-placeholder.svg',
    68, 39, 42.6, 22,
    false, true, 70,
    'out_of_stock',
    ARRAY['premium','out_of_stock']
  ),
  (
    'prod_smoke_combo',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.menu_categories where legacy_id = 'cat_combos'),
    'Smoke Combo',
    'كومبو سموك',
    'Smoke Burger, fries, drink, and smoky dip.',
    'سموك برجر، بطاطس، مشروب، وصوص سموكي.',
    '/assets/images/product-placeholder.svg',
    59, 25, 57.6, 15,
    true, true, 97,
    'in_stock',
    ARRAY['best_seller','ai_recommended','high_profit']
  ),
  (
    'prod_family_box',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.menu_categories where legacy_id = 'cat_combos'),
    'Family Smoke Box',
    'بوكس العائلة المدخن',
    '4 burgers, 4 fries, 4 drinks, and 4 sauces.',
    '٤ برجر، ٤ بطاطس، ٤ مشروبات، و٤ صوصات.',
    '/assets/images/product-placeholder.svg',
    189, 91, 51.9, 25,
    true, true, 83,
    'in_stock',
    ARRAY['family','weekend']
  ),
  (
    'prod_fries',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.menu_categories where legacy_id = 'cat_sides'),
    'Crispy Fries',
    'بطاطس مقرمشة',
    'Golden crispy fries with special seasoning.',
    'بطاطس ذهبية مقرمشة بتتبيلة خاصة.',
    '/assets/images/product-placeholder.svg',
    12, 4, 66.7, 6,
    true, true, 91,
    'low_stock',
    ARRAY['addon','low_stock']
  ),
  (
    'prod_onion_rings',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.menu_categories where legacy_id = 'cat_sides'),
    'Onion Rings',
    'حلقات بصل',
    'Crispy onion rings with smoky dip.',
    'حلقات بصل مقرمشة مع صوص سموكي.',
    '/assets/images/product-placeholder.svg',
    15, 6, 60.0, 7,
    true, true, 68,
    'in_stock',
    ARRAY['addon']
  ),
  (
    'prod_cola',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.menu_categories where legacy_id = 'cat_drinks'),
    'Cola',
    'كولا',
    'Chilled soft drink.',
    'مشروب غازي بارد.',
    '/assets/images/product-placeholder.svg',
    7, 2, 71.4, 1,
    true, true, 87,
    'in_stock',
    ARRAY['drink']
  ),
  (
    'prod_iced_tea',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.menu_categories where legacy_id = 'cat_drinks'),
    'Iced Tea',
    'آيس تي',
    'Fresh iced tea with lemon.',
    'شاي مثلج منعش بالليمون.',
    '/assets/images/product-placeholder.svg',
    14, 5, 64.3, 3,
    true, true, 63,
    'in_stock',
    ARRAY['drink','fresh']
  ),
  (
    'prod_brownie',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.menu_categories where legacy_id = 'cat_desserts'),
    'Smoked Chocolate Brownie',
    'براوني شوكولاتة مدخن',
    'Warm brownie with smoked chocolate sauce.',
    'براوني دافئ مع صوص شوكولاتة مدخن.',
    '/assets/images/product-placeholder.svg',
    21, 8, 61.9, 8,
    true, true, 73,
    'in_stock',
    ARRAY['dessert','upsell']
  )
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  description = excluded.description,
  description_ar = excluded.description_ar,
  category_id = excluded.category_id,
  base_price = excluded.base_price,
  cost_price = excluded.cost_price,
  margin_percentage = excluded.margin_percentage,
  preparation_time_minutes = excluded.preparation_time_minutes,
  is_available = excluded.is_available,
  is_active = excluded.is_active,
  popularity_score = excluded.popularity_score,
  stock_status = excluded.stock_status,
  tags = excluded.tags,
  updated_at = now();

-- ============================================================
-- SECTION 12: MODIFIER_GROUPS
-- ============================================================

insert into public.modifier_groups (
  legacy_id, tenant_id, restaurant_id, name, name_ar,
  min_select, max_select, is_required, sort_order
) values
  (
    'mod_group_size',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Size',
    'الحجم',
    1, 1, true, 1
  ),
  (
    'mod_group_cheese',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Cheese',
    'الجبن',
    0, 2, false, 2
  ),
  (
    'mod_group_sauce',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Sauce',
    'الصوص',
    0, 3, false, 3
  ),
  (
    'mod_group_spice',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Spice Level',
    'درجة الحار',
    1, 1, false, 4
  )
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  min_select = excluded.min_select,
  max_select = excluded.max_select,
  is_required = excluded.is_required,
  sort_order = excluded.sort_order,
  updated_at = now();

-- ============================================================
-- SECTION 13: MODIFIERS
-- ============================================================

insert into public.modifiers (
  legacy_id, tenant_id, modifier_group_id, name, name_ar, price_delta, is_active, sort_order
) values
  (
    'mod_size_regular',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.modifier_groups where legacy_id = 'mod_group_size'),
    'Regular',
    'عادي',
    0,
    true, 1
  ),
  (
    'mod_size_large',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.modifier_groups where legacy_id = 'mod_group_size'),
    'Large',
    'كبير',
    8,
    true, 2
  ),
  (
    'mod_cheddar',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.modifier_groups where legacy_id = 'mod_group_cheese'),
    'Extra Cheddar',
    'شيدر إضافي',
    5,
    true, 1
  ),
  (
    'mod_smoky_sauce',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.modifier_groups where legacy_id = 'mod_group_sauce'),
    'Smoky Sauce',
    'صوص سموكي',
    3,
    true, 1
  ),
  (
    'mod_bbq',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.modifier_groups where legacy_id = 'mod_group_sauce'),
    'BBQ Sauce',
    'صوص باربكيو',
    3,
    true, 2
  ),
  (
    'mod_spice_mild',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.modifier_groups where legacy_id = 'mod_group_spice'),
    'Mild',
    'خفيف',
    0,
    true, 1
  ),
  (
    'mod_spice_hot',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.modifier_groups where legacy_id = 'mod_group_spice'),
    'Hot',
    'حار',
    0,
    true, 2
  )
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  price_delta = excluded.price_delta,
  is_active = excluded.is_active,
  sort_order = excluded.sort_order,
  updated_at = now();

-- NOTE: product_modifier_groups is deferred.
-- No explicit product-to-modifier mapping has been approved.

-- ============================================================
-- SECTION 14: CUSTOMERS
-- ============================================================

insert into public.customers (
  legacy_id, tenant_id, restaurant_id, name, name_ar, phone, email,
  city, area, total_orders, total_spent, average_order_value,
  last_order_at, segment_ids, status
) values
  (
    'cust_001',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Mohammed Al-Anazi',
    'محمد العنزي',
    '+966577000001',
    'mohammed@example.com',
    'Riyadh',
    'Al Olaya',
    18, 1420.00, 78.90,
    '2026-06-01T18:40:00.000Z',
    ARRAY['seg_vip','seg_direct_ordering'],
    'active'
  ),
  (
    'cust_002',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Reem Al-Harbi',
    'ريم الحربي',
    '+966577000002',
    'reem@example.com',
    'Jeddah',
    'Al Rawdah',
    7, 489.00, 69.80,
    '2026-05-31T21:12:00.000Z',
    ARRAY['seg_direct_ordering'],
    'active'
  ),
  (
    'cust_003',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Abdulaziz Al-Qahtani',
    'عبدالعزيز القحطاني',
    '+966577000003',
    'abdulaziz@example.com',
    'Dammam',
    'Al Faisaliyah',
    3, 187.00, 62.30,
    '2026-04-18T20:05:00.000Z',
    ARRAY['seg_inactive'],
    'inactive'
  )
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  phone = excluded.phone,
  email = excluded.email,
  city = excluded.city,
  area = excluded.area,
  total_orders = excluded.total_orders,
  total_spent = excluded.total_spent,
  average_order_value = excluded.average_order_value,
  last_order_at = excluded.last_order_at,
  segment_ids = excluded.segment_ids,
  status = excluded.status,
  updated_at = now();

-- ============================================================
-- SECTION 15: ORDERS
-- created_by_user_id is null because no cashier/kitchen user is
-- tracked as the order creator in the mock data.
-- ============================================================

insert into public.orders (
  legacy_id, tenant_id, restaurant_id, branch_id, customer_id,
  order_number, customer_name_snapshot, customer_name_ar_snapshot,
  source, mode, status, payment_status, fulfillment_status,
  subtotal, discount_total, tax_total, delivery_fee, total, currency,
  items_count, table_number, created_at, accepted_at, preparing_at,
  ready_at, completed_at, is_delayed, estimated_ready_at
) values (
  'order_1001',
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
  (select id from public.branches where legacy_id = 'branch_riyadh'),
  (select id from public.customers where legacy_id = 'cust_001'),
  '#1001',
  'Mohammed Al-Anazi',
  'محمد العنزي',
  'direct_ordering',
  'delivery',
  'preparing',
  'paid',
  'in_kitchen',
  71.00, 5.00, 9.90, 8.00, 83.90, 'SAR',
  2, null,
  '2026-06-01T18:42:00.000Z',
  '2026-06-01T18:44:00.000Z',
  '2026-06-01T18:47:00.000Z',
  null, null,
  false,
  '2026-06-01T19:00:00.000Z'
)
on conflict (legacy_id) do update set
  status = excluded.status,
  payment_status = excluded.payment_status,
  fulfillment_status = excluded.fulfillment_status,
  subtotal = excluded.subtotal,
  discount_total = excluded.discount_total,
  tax_total = excluded.tax_total,
  delivery_fee = excluded.delivery_fee,
  total = excluded.total,
  is_delayed = excluded.is_delayed,
  estimated_ready_at = excluded.estimated_ready_at,
  accepted_at = excluded.accepted_at,
  preparing_at = excluded.preparing_at,
  ready_at = excluded.ready_at,
  updated_at = now();

insert into public.orders (
  legacy_id, tenant_id, restaurant_id, branch_id, customer_id,
  order_number, customer_name_snapshot, customer_name_ar_snapshot,
  source, mode, status, payment_status, fulfillment_status,
  subtotal, discount_total, tax_total, delivery_fee, total, currency,
  items_count, table_number, created_at, accepted_at, preparing_at,
  ready_at, completed_at, is_delayed, estimated_ready_at
) values (
  'order_1002',
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
  (select id from public.branches where legacy_id = 'branch_jeddah'),
  (select id from public.customers where legacy_id = 'cust_002'),
  '#1002',
  'Reem Al-Harbi',
  'ريم الحربي',
  'whatsapp',
  'takeaway',
  'delayed',
  'pending',
  'preparing',
  118.00, 0.00, 17.70, 0.00, 135.70, 'SAR',
  3, null,
  '2026-06-01T18:20:00.000Z',
  '2026-06-01T18:23:00.000Z',
  '2026-06-01T18:25:00.000Z',
  null, null,
  true,
  '2026-06-01T18:45:00.000Z'
)
on conflict (legacy_id) do update set
  status = excluded.status,
  payment_status = excluded.payment_status,
  fulfillment_status = excluded.fulfillment_status,
  subtotal = excluded.subtotal,
  discount_total = excluded.discount_total,
  tax_total = excluded.tax_total,
  delivery_fee = excluded.delivery_fee,
  total = excluded.total,
  is_delayed = excluded.is_delayed,
  estimated_ready_at = excluded.estimated_ready_at,
  accepted_at = excluded.accepted_at,
  preparing_at = excluded.preparing_at,
  ready_at = excluded.ready_at,
  updated_at = now();

insert into public.orders (
  legacy_id, tenant_id, restaurant_id, branch_id, customer_id,
  order_number, customer_name_snapshot, customer_name_ar_snapshot,
  source, mode, status, payment_status, fulfillment_status,
  subtotal, discount_total, tax_total, delivery_fee, total, currency,
  items_count, table_number, created_at, accepted_at, preparing_at,
  ready_at, completed_at, is_delayed, estimated_ready_at
) values (
  'order_1003',
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
  (select id from public.branches where legacy_id = 'branch_riyadh'),
  null,
  '#1003',
  'Walk-in Customer',
  'عميل داخل الفرع',
  'smart_order_desk',
  'dine_in',
  'ready',
  'paid',
  'ready',
  59.00, 0.00, 8.85, 0.00, 67.85, 'SAR',
  1, 'T-12',
  '2026-06-01T18:32:00.000Z',
  '2026-06-01T18:32:00.000Z',
  '2026-06-01T18:34:00.000Z',
  '2026-06-01T18:48:00.000Z', null,
  false,
  '2026-06-01T18:50:00.000Z'
)
on conflict (legacy_id) do update set
  status = excluded.status,
  payment_status = excluded.payment_status,
  fulfillment_status = excluded.fulfillment_status,
  subtotal = excluded.subtotal,
  discount_total = excluded.discount_total,
  tax_total = excluded.tax_total,
  delivery_fee = excluded.delivery_fee,
  total = excluded.total,
  is_delayed = excluded.is_delayed,
  estimated_ready_at = excluded.estimated_ready_at,
  accepted_at = excluded.accepted_at,
  preparing_at = excluded.preparing_at,
  ready_at = excluded.ready_at,
  updated_at = now();

-- ============================================================
-- SECTION 16: ORDER_ITEMS
-- 'ready' is a valid order_status value in the enum, no mapping needed.
-- ============================================================

insert into public.order_items (
  legacy_id, tenant_id, order_id, product_id, name_snapshot, name_ar_snapshot,
  quantity, price_snapshot, subtotal, notes, status
) values
  (
    'order_item_1001_1',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.orders where legacy_id = 'order_1001'),
    (select id from public.menu_products where legacy_id = 'prod_smoke_combo'),
    'Smoke Combo',
    'كومبو سموك',
    1, 59.00, 59.00,
    'No pickles',
    'preparing'
  ),
  (
    'order_item_1001_2',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.orders where legacy_id = 'order_1001'),
    (select id from public.menu_products where legacy_id = 'prod_cola'),
    'Cola',
    'كولا',
    1, 7.00, 7.00,
    '',
    'ready'
  ),
  (
    'order_item_1002_1',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.orders where legacy_id = 'order_1002'),
    (select id from public.menu_products where legacy_id = 'prod_double_smoke'),
    'Double Smoke Burger',
    'دبل سموك برجر',
    2, 49.00, 98.00,
    'Extra sauce',
    'preparing'
  ),
  (
    'order_item_1002_2',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.orders where legacy_id = 'order_1002'),
    (select id from public.menu_products where legacy_id = 'prod_fries'),
    'Crispy Fries',
    'بطاطس مقرمشة',
    2, 12.00, 24.00,
    '',
    'preparing'
  ),
  (
    'order_item_1003_1',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.orders where legacy_id = 'order_1003'),
    (select id from public.menu_products where legacy_id = 'prod_smoke_combo'),
    'Smoke Combo',
    'كومبو سموك',
    1, 59.00, 59.00,
    'Table rush',
    'ready'
  )
on conflict (legacy_id) do update set
  name_snapshot = excluded.name_snapshot,
  name_ar_snapshot = excluded.name_ar_snapshot,
  quantity = excluded.quantity,
  price_snapshot = excluded.price_snapshot,
  subtotal = excluded.subtotal,
  notes = excluded.notes,
  status = excluded.status,
  updated_at = now();

-- ============================================================
-- SECTION 17: ORDER_ITEM_MODIFIERS
-- modifier_id resolved by exact name+name_ar+price_delta.
-- Synthesized legacy IDs for rows without explicit IDs.
-- ============================================================

insert into public.order_item_modifiers (
  legacy_id, tenant_id, order_item_id, modifier_id,
  name_snapshot, name_ar_snapshot, price_delta_snapshot, quantity
) values
  (
    'order_item_1001_1_mod_1',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.order_items where legacy_id = 'order_item_1001_1'),
    (select id from public.modifiers where name = 'Extra Cheddar' and name_ar = 'شيدر إضافي' and price_delta = 5),
    'Extra Cheddar',
    'شيدر إضافي',
    5.00,
    1
  ),
  (
    'order_item_1002_1_mod_1',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.order_items where legacy_id = 'order_item_1002_1'),
    (select id from public.modifiers where name = 'BBQ Sauce' and name_ar = 'صوص باربكيو' and price_delta = 3),
    'BBQ Sauce',
    'صوص باربكيو',
    3.00,
    1
  )
on conflict (legacy_id) do update set
  name_snapshot = excluded.name_snapshot,
  name_ar_snapshot = excluded.name_ar_snapshot,
  price_delta_snapshot = excluded.price_delta_snapshot,
  quantity = excluded.quantity;

-- ============================================================
-- SECTION 18: PAYMENTS (synthesized one per order)
-- No payment mock exists; these are derived from order data.
-- method='cash' for dine_in; null otherwise.
-- paid_at = completed_at when payment_status='paid' and order has completed_at.
-- paid_at = null when payment is not paid or order not yet completed.
-- ============================================================

insert into public.payments (
  legacy_id, tenant_id, order_id, provider, method, status,
  amount, currency, paid_at
) values
  (
    'payment_order_1001',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.orders where legacy_id = 'order_1001'),
    null,
    null,
    'paid',
    83.90, 'SAR',
    (select completed_at from public.orders where legacy_id = 'order_1001' and status = 'delivered' limit 1)
  ),
  (
    'payment_order_1002',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.orders where legacy_id = 'order_1002'),
    null,
    null,
    'pending',
    135.70, 'SAR',
    null
  ),
  (
    'payment_order_1003',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.orders where legacy_id = 'order_1003'),
    null,
    'cash',
    'paid',
    67.85, 'SAR',
    (select completed_at from public.orders where legacy_id = 'order_1003' and status = 'delivered' limit 1)
  )
on conflict (legacy_id) do update set
  status = excluded.status,
  amount = excluded.amount,
  method = excluded.method,
  paid_at = excluded.paid_at,
  updated_at = now();

-- ============================================================
-- SECTION 19: KITCHEN_STATIONS
-- ============================================================

insert into public.kitchen_stations (
  legacy_id, tenant_id, restaurant_id, branch_id, name, name_ar, code, is_active, sort_order
) values (
  'station_grill',
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
  (select id from public.branches where legacy_id = 'branch_riyadh'),
  'Grill Station',
  'محطة الشوي',
  'grill',
  true, 1
)
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  is_active = excluded.is_active,
  sort_order = excluded.sort_order,
  updated_at = now();

insert into public.kitchen_stations (
  legacy_id, tenant_id, restaurant_id, branch_id, name, name_ar, code, is_active, sort_order
) values (
  'station_fryer',
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
  (select id from public.branches where legacy_id = 'branch_riyadh'),
  'Fryer Station',
  'محطة القلي',
  'fryer',
  true, 2
)
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  is_active = excluded.is_active,
  sort_order = excluded.sort_order,
  updated_at = now();

insert into public.kitchen_stations (
  legacy_id, tenant_id, restaurant_id, branch_id, name, name_ar, code, is_active, sort_order
) values (
  'station_assembly',
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
  (select id from public.branches where legacy_id = 'branch_riyadh'),
  'Assembly',
  'التجميع',
  'assembly',
  true, 3
)
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  is_active = excluded.is_active,
  sort_order = excluded.sort_order,
  updated_at = now();

insert into public.kitchen_stations (
  legacy_id, tenant_id, restaurant_id, branch_id, name, name_ar, code, is_active, sort_order
) values (
  'station_drinks',
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
  (select id from public.branches where legacy_id = 'branch_riyadh'),
  'Drinks',
  'المشروبات',
  'drinks',
  true, 4
)
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  is_active = excluded.is_active,
  sort_order = excluded.sort_order,
  updated_at = now();

insert into public.kitchen_stations (
  legacy_id, tenant_id, restaurant_id, branch_id, name, name_ar, code, is_active, sort_order
) values (
  'station_grill_jeddah',
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
  (select id from public.branches where legacy_id = 'branch_jeddah'),
  'Grill Station',
  'محطة الشوي',
  'grill',
  true, 1
)
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  is_active = excluded.is_active,
  sort_order = excluded.sort_order,
  updated_at = now();

insert into public.kitchen_stations (
  legacy_id, tenant_id, restaurant_id, branch_id, name, name_ar, code, is_active, sort_order
) values (
  'station_fryer_jeddah',
  (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
  (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
  (select id from public.branches where legacy_id = 'branch_jeddah'),
  'Fryer Station',
  'محطة القلي',
  'fryer',
  true, 2
)
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  is_active = excluded.is_active,
  sort_order = excluded.sort_order,
  updated_at = now();

-- ============================================================
-- SECTION 20: KITCHEN_ORDER_ITEMS
-- order_item_id resolved by parent order + item name + Arabic name + quantity.
-- started_at and is_delayed inherit from parent KDS order where absent.
-- estimated_prep_minutes defaults to 10 for MVP.
-- ============================================================

insert into public.kitchen_order_items (
  legacy_id, tenant_id, restaurant_id, branch_id, order_item_id,
  kitchen_station_id, status, priority, estimated_prep_minutes,
  started_at, is_delayed, notes
) values
  (
    'kds_item_1',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.branches where legacy_id = 'branch_riyadh'),
    (select id from public.order_items where legacy_id = 'order_item_1001_1'),
    (select id from public.kitchen_stations where legacy_id = 'station_assembly'),
    'preparing',
    'normal',
    10,
    '2026-06-01T18:47:00.000Z',
    false,
    'No pickles'
  ),
  (
    'kds_item_2',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.branches where legacy_id = 'branch_riyadh'),
    (select id from public.order_items where legacy_id = 'order_item_1001_2'),
    (select id from public.kitchen_stations where legacy_id = 'station_drinks'),
    'ready',
    'normal',
    10,
    null,
    false,
    ''
  ),
  (
    'kds_item_3',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.branches where legacy_id = 'branch_jeddah'),
    (select id from public.order_items where legacy_id = 'order_item_1002_1'),
    (select id from public.kitchen_stations where legacy_id = 'station_grill_jeddah'),
    'preparing',
    'high',
    10,
    '2026-06-01T18:25:00.000Z',
    true,
    'Extra sauce'
  ),
  (
    'kds_item_4',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.branches where legacy_id = 'branch_jeddah'),
    (select id from public.order_items where legacy_id = 'order_item_1002_2'),
    (select id from public.kitchen_stations where legacy_id = 'station_fryer_jeddah'),
    'preparing',
    'high',
    10,
    '2026-06-01T18:25:00.000Z',
    true,
    ''
  )
on conflict (order_item_id, kitchen_station_id) do update set
  status = excluded.status,
  priority = excluded.priority,
  estimated_prep_minutes = excluded.estimated_prep_minutes,
  started_at = excluded.started_at,
  is_delayed = excluded.is_delayed,
  notes = excluded.notes,
  updated_at = now();

-- ============================================================
-- SECTION 21: SUPPLIERS
-- Source: data/mock/inventory.ts (suppliers live there, not in finance mocks).
-- ============================================================

insert into public.suppliers (
  legacy_id, tenant_id, restaurant_id, name, name_ar, contact_name, phone, status
) values
  (
    'supplier_meat',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Premium Meat Supplier',
    'مورد اللحوم الممتاز',
    'Hassan',
    '+966588000001',
    'active'
  ),
  (
    'supplier_frozen',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Frozen Goods Trading',
    'مؤسسة المجمدات التجارية',
    'Majed',
    '+966588000002',
    'active'
  ),
  (
    'supplier_bakery',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Daily Bakery Co.',
    'شركة المخبوزات اليومية',
    'Yousef',
    '+966588000003',
    'active'
  )
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  contact_name = excluded.contact_name,
  phone = excluded.phone,
  status = excluded.status,
  updated_at = now();

-- ============================================================
-- SECTION 22: INVOICES
-- supplier_id resolved via legacy_id. inv_001 -> supplier_meat.
-- inv_002 has no matching supplier; stays null.
-- ============================================================

insert into public.invoices (
  legacy_id, tenant_id, restaurant_id, supplier_id,
  type, invoice_number, supplier_name_snapshot, supplier_name_ar_snapshot,
  status, subtotal, tax_total, total, currency,
  issued_at, due_date
) values
  (
    'inv_001',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.suppliers where legacy_id = 'supplier_meat'),
    'supplier',
    'INV-2041',
    'Premium Meat Supplier',
    'مورد اللحوم الممتاز',
    'due_soon',
    30.43, 4.57, 35.00, 'SAR',
    '2026-05-28', '2026-06-04'
  ),
  (
    'inv_002',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    null,
    'supplier',
    'INV-2042',
    'Fresh Produce Co.',
    'شركة المنتجات الطازجة',
    'overdue',
    15.22, 2.28, 17.50, 'SAR',
    '2026-05-23', '2026-05-30'
  )
on conflict (legacy_id) do update set
  supplier_id = excluded.supplier_id,
  status = excluded.status,
  subtotal = excluded.subtotal,
  tax_total = excluded.tax_total,
  total = excluded.total,
  due_date = excluded.due_date,
  updated_at = now();

-- ============================================================
-- SECTION 23: FINANCE_TRANSACTIONS
-- Optional FKs (order_id, payment_id, invoice_id, supplier_id) are null
-- in this seed. txn_003 references Meta Ads campaign spend.
-- ============================================================

insert into public.finance_transactions (
  legacy_id, tenant_id, restaurant_id, type, source,
  description, description_ar, amount, currency, status, transaction_date
) values
  (
    'txn_001',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'income',
    'direct_ordering',
    'Direct ordering payments settlement',
    'تسوية مدفوعات الطلب المباشر',
    286.45, 'SAR', 'completed',
    '2026-06-01T10:00:00.000Z'
  ),
  (
    'txn_002',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'expense',
    'supplier',
    'Meat supplier invoice payment',
    'سداد فاتورة مورد اللحوم',
    118.00, 'SAR', 'completed',
    '2026-05-31T14:30:00.000Z'
  ),
  (
    'txn_003',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'expense',
    'ads',
    'Meta Ads campaign spend',
    'مصروف حملة إعلانات ميتا',
    28.00, 'SAR', 'completed',
    '2026-05-31T20:00:00.000Z'
  ),
  (
    'txn_004',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'expense',
    'delivery_apps',
    'Delivery app commission fees',
    'رسوم عمولة تطبيقات التوصيل',
    24.00, 'SAR', 'completed',
    '2026-06-02T09:00:00.000Z'
  )
on conflict (legacy_id) do update set
  type = excluded.type,
  source = excluded.source,
  description = excluded.description,
  description_ar = excluded.description_ar,
  amount = excluded.amount,
  status = excluded.status,
  transaction_date = excluded.transaction_date,
  updated_at = now();

-- ============================================================
-- SECTION 24: INVENTORY_ITEMS
-- related_product_id is null (no explicit product mapping approved).
-- ============================================================

insert into public.inventory_items (
  legacy_id, tenant_id, restaurant_id, branch_id, name, name_ar,
  category, unit, current_stock, minimum_stock, maximum_stock,
  cost_per_unit, status, supplier_id
) values
  (
    'inv_item_beef_patty',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.branches where legacy_id = 'branch_riyadh'),
    'Beef Patty',
    'قطعة لحم برجر',
    'meat',
    'piece',
    840, 300, 1500,
    8.00,
    'healthy',
    (select id from public.suppliers where legacy_id = 'supplier_meat')
  ),
  (
    'inv_item_fries',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.branches where legacy_id = 'branch_riyadh'),
    'Frozen Fries',
    'بطاطس مجمدة',
    'frozen',
    'kg',
    18, 40, 160,
    7.00,
    'low_stock',
    (select id from public.suppliers where legacy_id = 'supplier_frozen')
  ),
  (
    'inv_item_buns',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.branches where legacy_id = 'branch_riyadh'),
    'Burger Buns',
    'خبز برجر',
    'bakery',
    'piece',
    220, 150, 700,
    1.20,
    'healthy',
    (select id from public.suppliers where legacy_id = 'supplier_bakery')
  ),
  (
    'inv_item_ribs',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.branches where legacy_id = 'branch_jeddah'),
    'Smoked Ribs',
    'ريبز مدخن',
    'meat',
    'kg',
    0, 25, 100,
    42.00,
    'out_of_stock',
    (select id from public.suppliers where legacy_id = 'supplier_meat')
  )
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  branch_id = excluded.branch_id,
  current_stock = excluded.current_stock,
  minimum_stock = excluded.minimum_stock,
  maximum_stock = excluded.maximum_stock,
  cost_per_unit = excluded.cost_per_unit,
  status = excluded.status,
  supplier_id = excluded.supplier_id,
  updated_at = now();

-- ============================================================
-- SECTION 25: AI_DAILY_BRIEFS
-- ============================================================

insert into public.ai_daily_briefs (
  legacy_id, tenant_id, restaurant_id, brief_date, title, title_ar,
  summary, summary_ar, confidence, model_name, source_context
) values
  (
    'brief_2026_06_01',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    '2026-06-01',
    'Today''s AI Brief',
    'ملخص AI لليوم',
    'Revenue is up 12.4%, and Jeddah branch needs attention because one takeaway order is currently delayed.',
    'الإيرادات ارتفعت بنسبة ١٢.٤٪، لكن فرع جدة يحتاج متابعة لأن هناك طلب استلام واحد متأخر حاليًا.',
    0.91,
    null,
    '{}'::jsonb
  )
on conflict (legacy_id) do update set
  title = excluded.title,
  title_ar = excluded.title_ar,
  summary = excluded.summary,
  summary_ar = excluded.summary_ar,
  confidence = excluded.confidence,
  updated_at = now();

-- ============================================================
-- SECTION 26: TASKS
-- Seed before ai_insights so created_task_id FK can resolve.
-- ai_insights.created_task_id resolved by matching tasks.source_id.
-- ============================================================

insert into public.tasks (
  legacy_id, tenant_id, restaurant_id, branch_id,
  title, title_ar, description, description_ar,
  status, priority, source, source_id,
  assigned_to_user_id, due_at
) values
  (
    'task_001',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.branches where legacy_id = 'branch_jeddah'),
    'Assign extra staff to Jeddah assembly station',
    'توجيه موظف إضافي لمحطة التجميع في جدة',
    'AI detected increased delay in order preparation.',
    'اكتشف AI زيادة في تأخير تجهيز الطلبات.',
    'open',
    'high',
    'ai_recommendation',
    'ai_insight_001',
    (select id from public.app_users where legacy_id = 'user_branch_manager_jeddah'),
    '2026-06-01T20:00:00.000Z'
  ),
  (
    'task_002',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.branches where legacy_id = 'branch_riyadh'),
    'Create urgent fries purchase request',
    'إنشاء طلب شراء عاجل للبطاطس',
    'Fries stock may run out before closing.',
    'مخزون البطاطس قد ينتهي قبل الإغلاق.',
    'open',
    'medium',
    'inventory_alert',
    'inv_item_fries',
    (select id from public.app_users where legacy_id = 'user_inventory'),
    '2026-06-01T21:00:00.000Z'
  )
on conflict (legacy_id) do update set
  title = excluded.title,
  title_ar = excluded.title_ar,
  description = excluded.description,
  description_ar = excluded.description_ar,
  status = excluded.status,
  priority = excluded.priority,
  assigned_to_user_id = excluded.assigned_to_user_id,
  due_at = excluded.due_at,
  updated_at = now();

-- ============================================================
-- SECTION 27: AI_INSIGHTS
-- created_task_id resolved by matching tasks.source_id = insights.legacy_id.
-- optional FKs (related_order_id, related_product_id, approved_by_user_id,
-- dismissed_by_user_id) are null.
-- ============================================================

insert into public.ai_insights (
  legacy_id, tenant_id, restaurant_id, ai_daily_brief_id,
  type, priority, title, title_ar, description, description_ar,
  suggested_action, suggested_action_ar, action_type, estimated_impact,
  status, created_task_id
) values
  (
    'ai_insight_001',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.ai_daily_briefs where legacy_id = 'brief_2026_06_01'),
    'operations',
    'high',
    'Jeddah takeaway order needs kitchen follow-up',
    'طلب الاستلام في فرع جدة يحتاج متابعة من المطبخ',
    'One takeaway order in Jeddah is currently delayed, and the fryer/grill flow needs attention before the delay expands.',
    'يوجد طلب استلام واحد متأخر حاليًا في فرع جدة، ويحتاج سير العمل بين القلي والشوي إلى متابعة قبل توسع التأخير.',
    'Check fryer and grill handoff, then assign one extra team member if the delay continues.',
    'مراجعة تسليم الطلب بين محطتي القلي والشوي، ثم توجيه موظف إضافي إذا استمر التأخير.',
    'create_task',
    'Prevent the current delay from spilling into the next orders',
    'new',
    (select id from public.tasks where legacy_id = 'task_001')
  ),
  (
    'ai_insight_002',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.ai_daily_briefs where legacy_id = 'brief_2026_06_01'),
    'growth',
    'medium',
    'Smoke Combo is the highest profit item today',
    'كومبو سموك هو أعلى منتج ربحًا اليوم',
    'It generated 28% of today''s net profit with strong direct ordering conversion.',
    'حقق ٢٨٪ من صافي ربح اليوم مع تحويل قوي عبر الطلب المباشر.',
    'Launch a 3-hour direct ordering promo tonight.',
    'إطلاق عرض طلب مباشر لمدة ٣ ساعات الليلة.',
    'create_campaign',
    '+9% revenue uplift',
    'new',
    null
  ),
  (
    'ai_insight_003',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    (select id from public.ai_daily_briefs where legacy_id = 'brief_2026_06_01'),
    'inventory',
    'medium',
    'Fries stock is below safe threshold',
    'مخزون البطاطس أقل من الحد الآمن',
    'Based on current demand, stock may run out before closing.',
    'بناءً على الطلب الحالي، قد ينتهي المخزون قبل الإغلاق.',
    'Create urgent purchase task for Riyadh branch.',
    'إنشاء مهمة شراء عاجلة لفرع الرياض.',
    'create_purchase_task',
    'Avoid stockout during peak hour',
    'new',
    (select id from public.tasks where legacy_id = 'task_002')
  )
on conflict (legacy_id) do update set
  title = excluded.title,
  title_ar = excluded.title_ar,
  description = excluded.description,
  description_ar = excluded.description_ar,
  suggested_action = excluded.suggested_action,
  suggested_action_ar = excluded.suggested_action_ar,
  priority = excluded.priority,
  action_type = excluded.action_type,
  estimated_impact = excluded.estimated_impact,
  status = excluded.status,
  created_task_id = excluded.created_task_id,
  updated_at = now();

-- ============================================================
-- SECTION 28: NOTIFICATIONS
-- user_id and branch_id null (no user/branch references in mock data).
-- action_url sourced from href field.
-- read_at derived: status='read' -> created_at, else null.
-- ============================================================

insert into public.notifications (
  legacy_id, tenant_id, type, title, title_ar, message, message_ar,
  priority, status, action_url, read_at
) values
  (
    'notif_001',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'order_delayed',
    'Order #1002 is delayed',
    'الطلب #1002 متأخر',
    'Jeddah branch order exceeded estimated prep time.',
    'طلب فرع جدة تجاوز وقت التحضير المتوقع.',
    'high',
    'unread',
    '/app/orders/order_1002',
    null
  ),
  (
    'notif_002',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'inventory_low',
    'Fries stock is low',
    'مخزون البطاطس منخفض',
    'Current fries stock is below threshold.',
    'مخزون البطاطس الحالي أقل من الحد المسموح.',
    'medium',
    'unread',
    '/app/inventory',
    null
  ),
  (
    'notif_003',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    'campaign_opportunity',
    'AI found a campaign opportunity',
    'AI وجد فرصة حملة',
    'Smoke Combo can be pushed tonight through direct ordering.',
    'يمكن دفع كومبو سموك الليلة عبر الطلب المباشر.',
    'low',
    'read',
    '/app/ai',
    '2026-06-01T17:40:00.000Z'
  )
on conflict (legacy_id) do update set
  title = excluded.title,
  title_ar = excluded.title_ar,
  message = excluded.message,
  message_ar = excluded.message_ar,
  priority = excluded.priority,
  status = excluded.status,
  action_url = excluded.action_url,
  read_at = excluded.read_at;

-- ============================================================
-- SECTION 29: CAMPAIGNS
-- Status mapping: 'live' -> 'active' via SQL CASE.
-- Future mock status 'failed' -> 'cancelled'.
-- owner_user_id resolved from app_users.legacy_id.
-- ============================================================

insert into public.campaigns (
  legacy_id, tenant_id, restaurant_id, name, name_ar,
  type, status, goal, channel,
  budget, spend, revenue, orders, roas, profit_roas,
  start_at, end_at, owner_user_id
) values
  (
    'campaign_weekend_combo',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Weekend Smoke Combo Push',
    'حملة كومبو سموك لنهاية الأسبوع',
    'direct_ordering',
    'active'::public.campaign_status,
    'increase_direct_orders',
    'direct_ordering',
    1200.00, 740.00, 6240.00, 84, 8.43, 3.60,
    '2026-05-30T16:00:00.000Z',
    '2026-06-02T02:00:00.000Z',
    (select id from public.app_users where legacy_id = 'user_marketing')
  ),
  (
    'campaign_reactivation',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Inactive Customer Reactivation',
    'إعادة تنشيط العملاء غير النشطين',
    'whatsapp',
    'scheduled'::public.campaign_status,
    'reactivate_customers',
    'whatsapp',
    450.00, 0.00, 0.00, 0, 0.00, 0.00,
    '2026-06-02T18:00:00.000Z',
    '2026-06-04T22:00:00.000Z',
    (select id from public.app_users where legacy_id = 'user_marketing')
  ),
  (
    'campaign_new_branch',
    (select id from public.tenants where legacy_id = 'tenant_smoke_house'),
    (select id from public.restaurants where legacy_id = 'rest_smoke_house'),
    'Dammam Branch Launch Boost',
    'دفعة افتتاح فرع الدمام',
    'paid_ads',
    'completed'::public.campaign_status,
    'new_branch_awareness',
    'meta_ads',
    3000.00, 2860.00, 14840.00, 196, 5.19, 2.40,
    '2026-05-15T10:00:00.000Z',
    '2026-05-25T23:59:00.000Z',
    (select id from public.app_users where legacy_id = 'user_marketing')
  )
on conflict (legacy_id) do update set
  name = excluded.name,
  name_ar = excluded.name_ar,
  status = excluded.status,
  budget = excluded.budget,
  spend = excluded.spend,
  revenue = excluded.revenue,
  orders = excluded.orders,
  roas = excluded.roas,
  profit_roas = excluded.profit_roas,
  start_at = excluded.start_at,
  end_at = excluded.end_at,
  owner_user_id = excluded.owner_user_id,
  updated_at = now();

-- ============================================================
-- DEFERRED TABLES
-- The following are intentionally not seeded in this file:
--
-- product_modifier_groups: no explicit product-to-modifier mapping approved.
-- files: no mock data and no approved storage flow.
-- audit_logs: no mock data; audit rows should reflect real actor activity.
-- data/mock/dashboard.ts: computed later via views/RPCs over orders/finance.
-- data/mock/reports.ts: computed later via views/RPCs.
-- data/mock/storefront.ts: no storefront tables approved.
-- data/mock/staff.ts: no staff shift table approved.
-- data/mock/super-admin.ts: super-admin module not approved.
-- ============================================================
