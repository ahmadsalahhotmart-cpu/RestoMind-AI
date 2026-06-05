# RestoMind AI — Technical Architecture Pack  
## ملف المعمارية التقنية قبل توليد الأكواد

---

## 0. الغرض من هذا الملف

هذا الملف هو المرجع التقني الرئيسي لبناء مشروع **RestoMind AI**.

يجب استخدامه قبل كتابة أي كود Backend أو Frontend أو Database أو API.

الهدف:

```text
تحديد بنية النظام
تحديد قاعدة البيانات
تحديد العلاقات
تحديد API
تحديد الصلاحيات
تحديد هيكل الفرونت
تحديد المكونات
تحديد مسارات التطبيق
تحديد حالات الواجهة
تحديد طريقة إدارة البيانات والحالة
```

هذا الملف مصمم ليُستخدم مع:

```text
Claude Code
Cursor
Codex
OpenCode
أي AI Coding Agent
```

---

# 1. Technical Architecture Overview

## 1.1 نوع المنتج

```text
Multi-tenant SaaS Web Application
```

## 1.2 السوق المستهدف

```text
Restaurants, cafes, cloud kitchens, multi-branch food businesses in Saudi/GCC markets.
```

## 1.3 المتطلبات التقنية الأساسية

النظام يجب أن يدعم:

```text
Multi-tenancy
Restaurant-level isolation
Branch-level access
Role-based permissions
Arabic RTL
English LTR
Light/Dark mode
Responsive dashboards
Tablet POS/KDS views
Realtime order status
AI-powered insights
Audit logs
Scalable modules
```

---

# 2. Recommended Technical Stack

## 2.1 Frontend

```text
Next.js App Router
React
TypeScript
Tailwind CSS
shadcn/ui
Lucide Icons
```

## 2.2 Backend

### Option A — Recommended MVP

```text
Next.js Route Handlers
Supabase PostgreSQL
Supabase Auth
Supabase Realtime
Supabase Storage
```

### Option B — Alternative

```text
Next.js Route Handlers
PostgreSQL
Prisma
NextAuth
S3-compatible storage
```

## 2.3 State & Data

```text
TanStack Query for server state
Zustand for client UI/cart/filter state
React Hook Form for form state
Zod for validation
```

## 2.4 Charts

```text
Recharts for MVP
ECharts later for advanced heatmaps/radar/complex analytics
```

## 2.5 Deployment

```text
Vercel
Supabase
```

---

# 3. System Modules

RestoMind AI ينقسم إلى هذه الموديولات:

```text
auth
tenants
restaurants
branches
users
roles
menus
orders
smart-order-desk
kds
inventory
customers
campaigns
finance
reports
ai
notifications
tasks
integrations
billing
audit
settings
public-storefront
super-admin
```

---

# 4. Database Schema Blueprint

> هذا ليس SQL نهائيًا، بل Blueprint لتوجيه إنشاء schema لاحقًا.

---

## 4.1 Core SaaS Tables

### tenants

يمثل حساب SaaS أو مؤسسة/شركة.

```text
id
name
slug
status
plan_id
owner_user_id
created_at
updated_at
deleted_at
```

### subscriptions

```text
id
tenant_id
plan_id
status
billing_cycle
current_period_start
current_period_end
trial_ends_at
cancelled_at
created_at
updated_at
```

### plans

```text
id
name
code
price_monthly
price_yearly
features_json
limits_json
is_active
created_at
updated_at
```

---

## 4.2 Restaurant & Branch Tables

### restaurants

```text
id
tenant_id
name
slug
logo_url
brand_color
country
city
timezone
currency
language
status
created_at
updated_at
deleted_at
```

### branches

```text
id
tenant_id
restaurant_id
name
slug
city
area
address
latitude
longitude
phone
manager_user_id
status
opening_hours_json
created_at
updated_at
deleted_at
```

### restaurant_settings

```text
id
tenant_id
restaurant_id
settings_json
created_at
updated_at
```

### branch_settings

```text
id
tenant_id
branch_id
settings_json
created_at
updated_at
```

---

## 4.3 Users, Roles & Permissions

### users

```text
id
tenant_id
auth_user_id
name
email
phone
avatar_url
status
locale
theme_preference
created_at
updated_at
deleted_at
```

### roles

```text
id
tenant_id
name
code
description
is_system_role
created_at
updated_at
```

### permissions

```text
id
code
name
description
module
created_at
updated_at
```

### role_permissions

```text
id
role_id
permission_id
created_at
```

### user_roles

```text
id
tenant_id
user_id
role_id
restaurant_id
branch_id
scope
created_at
updated_at
```

### staff_profiles

```text
id
tenant_id
user_id
restaurant_id
branch_id
employee_code
job_title
employment_type
hourly_rate
salary
documents_json
status
created_at
updated_at
```

---

## 4.4 Menu Tables

### categories

```text
id
tenant_id
restaurant_id
parent_id
name
slug
description
image_url
sort_order
is_active
created_at
updated_at
deleted_at
```

### products

```text
id
tenant_id
restaurant_id
category_id
name
slug
description
image_url
base_price
cost_price
currency
sku
is_active
is_available
preparation_time_minutes
sort_order
created_at
updated_at
deleted_at
```

### product_variants

```text
id
tenant_id
product_id
name
price_delta
sku
is_active
sort_order
created_at
updated_at
```

### modifier_groups

```text
id
tenant_id
restaurant_id
name
min_select
max_select
is_required
sort_order
created_at
updated_at
```

### modifiers

```text
id
tenant_id
modifier_group_id
name
price_delta
is_active
sort_order
created_at
updated_at
```

### product_modifier_groups

```text
id
tenant_id
product_id
modifier_group_id
created_at
```

---

## 4.5 Orders Tables

### orders

```text
id
tenant_id
restaurant_id
branch_id
customer_id
order_number
source
mode
status
payment_status
fulfillment_status
subtotal
discount_total
tax_total
delivery_fee
service_fee
total
currency
table_number
notes
kitchen_notes
created_by_user_id
assigned_to_user_id
created_at
accepted_at
preparing_at
ready_at
completed_at
cancelled_at
updated_at
deleted_at
```

### order_items

```text
id
tenant_id
order_id
product_id
product_variant_id
name_snapshot
price_snapshot
quantity
subtotal
notes
status
created_at
updated_at
```

### order_item_modifiers

```text
id
tenant_id
order_item_id
modifier_id
name_snapshot
price_delta_snapshot
quantity
created_at
```

### order_status_events

```text
id
tenant_id
order_id
from_status
to_status
changed_by_user_id
note
created_at
```

### tables

```text
id
tenant_id
branch_id
table_number
name
capacity
status
created_at
updated_at
```

---

## 4.6 KDS / Kitchen Tables

### kitchen_stations

```text
id
tenant_id
branch_id
name
code
description
is_active
sort_order
created_at
updated_at
```

### kitchen_order_items

```text
id
tenant_id
order_item_id
kitchen_station_id
status
started_at
completed_at
assigned_to_user_id
created_at
updated_at
```

---

## 4.7 Inventory Tables

### inventory_items

```text
id
tenant_id
restaurant_id
name
sku
unit
category
current_stock
minimum_stock
maximum_stock
cost_per_unit
supplier_id
status
created_at
updated_at
deleted_at
```

### ingredients

```text
id
tenant_id
inventory_item_id
name
unit
created_at
updated_at
```

### recipes

```text
id
tenant_id
product_id
inventory_item_id
quantity_required
unit
waste_percentage
created_at
updated_at
```

### stock_movements

```text
id
tenant_id
inventory_item_id
branch_id
type
quantity
unit
reason
reference_type
reference_id
created_by_user_id
created_at
```

### suppliers

```text
id
tenant_id
name
contact_name
phone
email
address
status
created_at
updated_at
deleted_at
```

### purchase_orders

```text
id
tenant_id
supplier_id
branch_id
po_number
status
subtotal
tax_total
total
expected_delivery_at
created_by_user_id
created_at
updated_at
```

### purchase_order_items

```text
id
tenant_id
purchase_order_id
inventory_item_id
quantity
unit_price
total
created_at
updated_at
```

---

## 4.8 Customers & CRM

### customers

```text
id
tenant_id
restaurant_id
name
phone
email
city
area
birth_date
gender
total_orders
total_spent
last_order_at
source
status
created_at
updated_at
deleted_at
```

### customer_addresses

```text
id
tenant_id
customer_id
label
address
city
area
latitude
longitude
is_default
created_at
updated_at
```

### customer_segments

```text
id
tenant_id
restaurant_id
name
description
rules_json
created_at
updated_at
```

### customer_segment_members

```text
id
tenant_id
customer_id
segment_id
created_at
```

### customer_notes

```text
id
tenant_id
customer_id
note
created_by_user_id
created_at
```

---

## 4.9 Campaigns & Growth

### campaigns

```text
id
tenant_id
restaurant_id
name
type
status
goal
channel
budget
start_at
end_at
audience_segment_id
created_by_user_id
created_at
updated_at
deleted_at
```

### campaign_metrics

```text
id
tenant_id
campaign_id
date
impressions
clicks
orders
revenue
spend
profit
roas
profit_roas
created_at
updated_at
```

### coupons

```text
id
tenant_id
restaurant_id
code
name
type
value
min_order_amount
max_discount_amount
usage_limit
used_count
starts_at
ends_at
is_active
created_at
updated_at
```

### coupon_redemptions

```text
id
tenant_id
coupon_id
order_id
customer_id
discount_amount
created_at
```

---

## 4.10 Finance

### payments

```text
id
tenant_id
order_id
provider
method
status
amount
currency
transaction_id
paid_at
created_at
updated_at
```

### refunds

```text
id
tenant_id
payment_id
order_id
amount
reason
status
processed_by_user_id
processed_at
created_at
updated_at
```

### expenses

```text
id
tenant_id
restaurant_id
branch_id
category
amount
currency
description
vendor
expense_date
created_by_user_id
created_at
updated_at
```

### invoices

```text
id
tenant_id
type
supplier_id
customer_id
restaurant_id
branch_id
invoice_number
status
subtotal
tax_total
total
due_date
paid_at
created_at
updated_at
```

### transactions

```text
id
tenant_id
type
source
amount
currency
description
reference_type
reference_id
transaction_date
created_at
updated_at
```

---

## 4.11 AI, Notifications & Tasks

### ai_recommendations

```text
id
tenant_id
restaurant_id
branch_id
type
title
description
priority
status
impact_estimate_json
source_context_json
created_by_ai_model
approved_by_user_id
created_at
updated_at
```

### ai_decision_logs

```text
id
tenant_id
ai_recommendation_id
action_type
action_payload_json
status
approved_by_user_id
executed_at
created_at
```

### notifications

```text
id
tenant_id
user_id
restaurant_id
branch_id
type
title
message
priority
status
action_url
created_at
read_at
```

### tasks

```text
id
tenant_id
restaurant_id
branch_id
title
description
status
priority
source
source_id
assigned_to_user_id
created_by_user_id
due_at
completed_at
created_at
updated_at
```

---

## 4.12 Integrations & Audit

### integrations

```text
id
tenant_id
restaurant_id
provider
type
status
credentials_ref
settings_json
last_sync_at
created_at
updated_at
```

### integration_sync_logs

```text
id
tenant_id
integration_id
status
message
records_processed
started_at
completed_at
created_at
```

### audit_logs

```text
id
tenant_id
user_id
action
entity_type
entity_id
old_values_json
new_values_json
ip_address
user_agent
created_at
```

### files

```text
id
tenant_id
restaurant_id
branch_id
uploaded_by_user_id
name
url
mime_type
size
entity_type
entity_id
created_at
```

---

# 5. Entity Relationship Map

## 5.1 Core Relationships

```text
Tenant has many Restaurants
Tenant has many Users
Tenant has many Roles
Tenant has one Subscription

Restaurant belongs to Tenant
Restaurant has many Branches
Restaurant has many Products
Restaurant has many Customers
Restaurant has many Campaigns

Branch belongs to Restaurant
Branch has many Orders
Branch has many Staff Profiles
Branch has many Inventory Movements
```

## 5.2 Orders Relationships

```text
Order belongs to Tenant
Order belongs to Restaurant
Order belongs to Branch
Order may belong to Customer
Order has many OrderItems
Order has many Payments
Order has many StatusEvents
Order may create KitchenOrderItems
```

## 5.3 Menu Relationships

```text
Category belongs to Restaurant
Product belongs to Category
Product has many Variants
Product has many ModifierGroups through ProductModifierGroups
Product can have Recipe Items
Recipe connects Product to InventoryItem
```

## 5.4 Inventory Relationships

```text
InventoryItem belongs to Restaurant
InventoryItem may belong to Supplier
InventoryItem has many StockMovements
PurchaseOrder belongs to Supplier
PurchaseOrder has many PurchaseOrderItems
```

## 5.5 CRM & Campaign Relationships

```text
Customer belongs to Restaurant
Customer has many Orders
Customer belongs to many Segments
Campaign may target CustomerSegment
Campaign has many CampaignMetrics
Coupon can be redeemed by Orders
```

## 5.6 AI Relationships

```text
AIRecommendation belongs to Restaurant
AIRecommendation may belong to Branch
AIRecommendation may create Task
AIRecommendation may create Campaign
AIRecommendation creates DecisionLog
```

---

# 6. Multi-Tenant SaaS Rules

## 6.1 Tenant Isolation

كل بيانات العميل يجب أن تكون معزولة.

أي جدول مرتبط بالعميل يجب أن يحتوي على:

```text
tenant_id
```

## 6.2 Restaurant Scope

أي بيانات خاصة بمطعم يجب أن تحتوي على:

```text
restaurant_id
```

## 6.3 Branch Scope

أي بيانات تشغيلية مرتبطة بفرع يجب أن تحتوي على:

```text
branch_id
```

## 6.4 Access Rules

```text
Owner:
Can access all restaurants/branches inside tenant.

Branch Manager:
Can access assigned branch only.

Cashier:
Can access orders/order desk for assigned branch.

Kitchen:
Can access KDS for assigned branch.

Marketing:
Can access campaigns/customers/reports as allowed.

Accountant:
Can access finance/reports as allowed.

Super Admin:
Can access platform-level data with audit logging.
```

## 6.5 Never Trust Client

```text
All permissions must be enforced server-side.
Client-side hiding is not security.
```

---

# 7. Auth, Roles & Permissions Matrix

## 7.1 Roles

```text
Owner
Admin
Branch Manager
Cashier
Kitchen Staff
Driver
Marketing Manager
Accountant
Inventory Manager
Support
Super Admin
```

## 7.2 Permission Modules

```text
dashboard
orders
smart_order_desk
kds
menu
inventory
customers
campaigns
finance
staff
reports
ai
settings
billing
integrations
super_admin
```

## 7.3 Key Permissions

### Dashboard

```text
dashboard.view
dashboard.customize
dashboard.export
```

### Orders

```text
orders.view
orders.create
orders.update
orders.cancel
orders.refund
orders.export
```

### Smart Order Desk

```text
smart_order_desk.view
smart_order_desk.create_order
smart_order_desk.apply_discount
smart_order_desk.send_to_kitchen
```

### KDS

```text
kds.view
kds.update_status
kds.mark_ready
kds.view_delayed
```

### Menu

```text
menu.view
menu.create
menu.update
menu.delete
menu.change_availability
menu.manage_modifiers
```

### Inventory

```text
inventory.view
inventory.update_stock
inventory.create_purchase_order
inventory.approve_purchase_order
inventory.view_cost
```

### Customers

```text
customers.view
customers.create
customers.update
customers.export
customers.view_pii
```

### Campaigns

```text
campaigns.view
campaigns.create
campaigns.update
campaigns.launch
campaigns.pause
campaigns.view_performance
```

### Finance

```text
finance.view
finance.view_profit
finance.view_expenses
finance.manage_invoices
finance.process_refunds
finance.export
```

### Staff

```text
staff.view
staff.invite
staff.update_roles
staff.manage_schedule
staff.view_payroll
```

### AI

```text
ai.view
ai.generate
ai.approve_action
ai.execute_action
ai.view_logs
```

### Settings

```text
settings.view
settings.update_restaurant
settings.update_branch
settings.manage_integrations
settings.manage_billing
```

---

# 8. API Routes Specification

> هذه مواصفات أولية. التنفيذ النهائي يجب أن يستخدم validation وpermissions.

---

## 8.1 Auth

```text
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/register
GET  /api/auth/me
```

---

## 8.2 Restaurants

```text
GET    /api/restaurants
POST   /api/restaurants
GET    /api/restaurants/:id
PATCH  /api/restaurants/:id
DELETE /api/restaurants/:id
```

---

## 8.3 Branches

```text
GET    /api/branches
POST   /api/branches
GET    /api/branches/:id
PATCH  /api/branches/:id
DELETE /api/branches/:id
```

Filters:

```text
restaurant_id
status
city
```

---

## 8.4 Users & Roles

```text
GET    /api/users
POST   /api/users/invite
GET    /api/users/:id
PATCH  /api/users/:id
DELETE /api/users/:id

GET    /api/roles
POST   /api/roles
PATCH  /api/roles/:id
DELETE /api/roles/:id
```

---

## 8.5 Menu

```text
GET    /api/categories
POST   /api/categories
PATCH  /api/categories/:id
DELETE /api/categories/:id

GET    /api/products
POST   /api/products
GET    /api/products/:id
PATCH  /api/products/:id
DELETE /api/products/:id

GET    /api/modifier-groups
POST   /api/modifier-groups
PATCH  /api/modifier-groups/:id
DELETE /api/modifier-groups/:id
```

Filters:

```text
category_id
branch_id
is_available
is_active
search
```

---

## 8.6 Orders

```text
GET    /api/orders
POST   /api/orders
GET    /api/orders/:id
PATCH  /api/orders/:id
POST   /api/orders/:id/status
POST   /api/orders/:id/cancel
POST   /api/orders/:id/refund
```

Filters:

```text
branch_id
status
source
mode
payment_status
date_from
date_to
search
```

---

## 8.7 Smart Order Desk

```text
GET  /api/order-desk/menu
POST /api/order-desk/orders
POST /api/order-desk/validate-cart
POST /api/order-desk/apply-coupon
```

---

## 8.8 KDS

```text
GET  /api/kds/orders
POST /api/kds/order-items/:id/start
POST /api/kds/order-items/:id/ready
POST /api/kds/orders/:id/ready
GET  /api/kds/stations
```

---

## 8.9 Inventory

```text
GET    /api/inventory/items
POST   /api/inventory/items
PATCH  /api/inventory/items/:id
POST   /api/inventory/items/:id/adjust

GET    /api/suppliers
POST   /api/suppliers

GET    /api/purchase-orders
POST   /api/purchase-orders
PATCH  /api/purchase-orders/:id
```

---

## 8.10 Customers

```text
GET    /api/customers
POST   /api/customers
GET    /api/customers/:id
PATCH  /api/customers/:id
DELETE /api/customers/:id

GET    /api/customer-segments
POST   /api/customer-segments
```

---

## 8.11 Campaigns

```text
GET    /api/campaigns
POST   /api/campaigns
GET    /api/campaigns/:id
PATCH  /api/campaigns/:id
POST   /api/campaigns/:id/launch
POST   /api/campaigns/:id/pause
GET    /api/campaigns/:id/metrics
```

---

## 8.12 Finance

```text
GET /api/finance/summary
GET /api/finance/transactions
GET /api/finance/invoices
GET /api/finance/payouts
POST /api/finance/expenses
POST /api/finance/invoices/:id/pay
```

---

## 8.13 Reports

```text
GET /api/reports/dashboard
GET /api/reports/sales
GET /api/reports/products
GET /api/reports/branches
GET /api/reports/campaigns
GET /api/reports/finance
POST /api/reports/export
```

---

## 8.14 AI

```text
GET  /api/ai/daily-brief
POST /api/ai/command
POST /api/ai/generate-campaign-copy
POST /api/ai/explain-report
POST /api/ai/recommendations/:id/approve
POST /api/ai/recommendations/:id/create-task
```

---

## 8.15 Notifications & Tasks

```text
GET   /api/notifications
POST  /api/notifications/:id/read

GET   /api/tasks
POST  /api/tasks
PATCH /api/tasks/:id
POST  /api/tasks/:id/complete
```

---

## 8.16 Integrations

```text
GET  /api/integrations
POST /api/integrations/connect
POST /api/integrations/:id/sync
POST /api/integrations/:id/disconnect
```

---

# 9. API Response Patterns

## 9.1 Success List

```json
{
  "data": [],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "total": 100
  }
}
```

## 9.2 Success Single

```json
{
  "data": {}
}
```

## 9.3 Error

```json
{
  "error": {
    "code": "PERMISSION_DENIED",
    "message": "You do not have permission to perform this action."
  }
}
```

## 9.4 Validation Error

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input.",
    "fields": {
      "name": "Name is required."
    }
  }
}
```

---

# 10. Backend Module Architecture

## 10.1 Module Folder Pattern

```text
server/
  modules/
    orders/
      orders.types.ts
      orders.schema.ts
      orders.service.ts
      orders.repository.ts
      orders.permissions.ts
      orders.events.ts
```

## 10.2 Module Responsibilities

### service

```text
Business logic
Validation orchestration
Permission check calls
Events
```

### repository

```text
Database access only
No UI logic
No business decisions
```

### schema

```text
Zod validation
Input/output contracts
```

### permissions

```text
Permission checks
Scope checks
```

### events

```text
Audit logs
Notifications
Realtime events
```

---

# 11. Frontend Architecture Blueprint

## 11.1 App Shells

### Public Shell

```text
Landing page
Pricing
Demo
Public store pages
```

### Auth Shell

```text
Login
Register
Forgot password
Invite accept
```

### App Shell

```text
Main restaurant dashboard app
Sidebar
Topbar
Content area
AI command bar
Notifications
```

### Admin Shell

```text
Super admin
Tenants
Billing
Support
System health
```

---

## 11.2 Component Layers

```text
components/ui
Base primitives

components/layout
Shells, layouts, page structure

components/domain
Restaurant-specific components

components/screens
Optional screen composition only

components/forms
Shared forms

components/tables
Shared table patterns

components/charts
Chart wrappers

components/ai
AI-specific UI
```

---

## 11.3 Data Flow

```text
API / Server
→ TanStack Query
→ Page container
→ Domain components
→ UI primitives
```

For forms:

```text
React Hook Form
→ Zod validation
→ mutation
→ success/error state
```

For local UI:

```text
Zustand / local state
```

---

# 12. Routes & Navigation Map

## 12.1 Public Routes

```text
/
 /pricing
 /demo
 /features
 /contact
 /privacy
 /terms
```

## 12.2 Auth Routes

```text
/login
/register
/forgot-password
/invite
/onboarding
```

## 12.3 App Routes

```text
/app/dashboard
/app/orders
/app/orders/[id]
/app/smart-order-desk
/app/kds
/app/menu
/app/menu/products
/app/menu/products/[id]
/app/inventory
/app/customers
/app/customers/[id]
/app/campaigns
/app/campaigns/[id]
/app/reports
/app/finance
/app/staff
/app/ai
/app/notifications
/app/tasks
/app/settings
```

## 12.4 Admin Routes

```text
/admin
/admin/tenants
/admin/subscriptions
/admin/billing
/admin/support
/admin/system-health
/admin/feature-flags
```

## 12.5 Customer Storefront Routes

```text
/store/[restaurantSlug]
/store/[restaurantSlug]/menu
/store/[restaurantSlug]/checkout
/store/[restaurantSlug]/order-status/[orderId]
```

---

# 13. Navigation Structure

## 13.1 Main App Sidebar

```text
Dashboard
Orders
Smart Order Desk
Kitchen / KDS
Menu
Inventory
Customers
Campaigns
Reports
Finance
Staff
AI
Notifications
Settings
```

## 13.2 Bottom Mobile Navigation

```text
Home
Orders
Alerts
AI
More
```

## 13.3 Topbar

```text
Branch selector
Search / AI adaptive input
Date range optional
Notifications
Theme toggle
User menu
```

---

# 14. Component Inventory

## 14.1 Layout Components

```text
AppShell
PublicShell
AuthShell
AdminShell
Sidebar
CollapsedSidebar
SidebarItem
Topbar
MobileBottomNav
PageHeader
SectionHeader
ContentGrid
```

## 14.2 UI Primitives

```text
Button
IconButton
Input
Textarea
Select
Checkbox
RadioGroup
Switch
Tabs
Badge
Pill
Card
Popover
DropdownMenu
Tooltip
Modal
Drawer
Sheet
Skeleton
EmptyState
Toast
```

## 14.3 Dashboard Components

```text
KpiCard
MetricCard
InsightCard
AlertCard
WidgetCard
WidgetGrid
AddWidgetDrawer
ChartCard
GaugeCard
DonutCard
HeatmapCard
ActivityFeed
```

## 14.4 Table Components

```text
DataTable
TableToolbar
FilterBar
SearchBar
SavedViewsTabs
BulkActionsBar
PaginationBar
RowActionsMenu
StatusBadge
```

## 14.5 Orders Components

```text
OrderStatusBadge
OrderSourceBadge
OrderModeBadge
OrderList
OrderDetailsPanel
OrderTimeline
OrderItemsTable
OrderQueueCard
OrderActionMenu
```

## 14.6 Smart Order Desk Components

```text
ProductGrid
ProductOrderCard
CategoryChipRow
CartPanel
CartItemRow
QuantityStepper
ModifierSelector
OrderModeToggle
PaymentSummary
PlaceOrderButton
```

## 14.7 KDS Components

```text
KdsBoard
KdsOrderCard
KitchenStationColumn
DelayedOrderAlert
ReadyOrderList
KitchenTimer
StationFilter
```

## 14.8 Menu Components

```text
ProductCard
ProductDetailsHeader
ModifierGroupEditor
AvailabilityToggle
CategoryManager
ProductImageUploader
```

## 14.9 Finance Components

```text
FinanceSummaryCard
CashflowCard
InvoiceList
InvoiceDetailPanel
TransactionList
ExpenseBreakdownCard
PayoutCard
```

## 14.10 AI Components

```text
AICommandBar
AIAdaptiveTopbar
AIPromptBox
AIResponseCard
AIRecommendationCard
AIDailyBriefCard
AIApprovalModal
AIGenerationLoading
```

## 14.11 Staff Components

```text
StaffList
StaffProfilePanel
ShiftCalendar
AttendanceBadge
DocumentChip
StaffStatCard
```

---

# 15. Design Tokens Implementation Guide

## 15.1 Colors

```text
primary.deepTeal
primary.emerald
neutral.50
neutral.100
neutral.200
neutral.500
neutral.700
neutral.900
accent.orange
accent.coral
accent.purple
accent.blue
accent.freshGreen
status.success
status.warning
status.danger
status.info
```

## 15.2 Radius

```text
sm: 8px
md: 12px
lg: 16px
xl: 20px
2xl: 24px
3xl: 32px
full: 999px
```

## 15.3 Shadows

```text
soft
medium
float
modal
dark
```

## 15.4 Spacing

```text
4
8
12
16
20
24
32
40
48
64
```

## 15.5 Motion

```text
micro: 120ms
popover: 180ms
drawer: 280ms
modal: 240ms
dashboardReveal: 600ms
aiGeneration: 900ms
```

---

# 16. Frontend State Management Plan

## 16.1 Server State

Use TanStack Query for:

```text
orders
products
branches
customers
campaigns
reports
finance
notifications
tasks
```

## 16.2 UI State

Use Zustand or local state for:

```text
sidebar collapsed
theme
active branch
filters
table views
widget layout
cart/order desk state
AI command bar state
```

## 16.3 Form State

Use React Hook Form for:

```text
product forms
branch forms
campaign forms
order forms
settings forms
onboarding steps
```

## 16.4 Cart / Order State

Smart Order Desk should have a dedicated store:

```text
selected mode
selected customer
selected table
cart items
modifiers
discounts
coupon
notes
payment method
```

---

# 17. UI States Guide

Every major component/screen must support:

```text
default
loading
skeleton
empty
error
success
disabled
locked
permission denied
integration missing
offline
syncing
saving
saved
AI generating
AI failed
```

## 17.1 Integration Missing State

Example:

```text
Connect your POS to unlock sales analytics.
```

## 17.2 AI Generating State

Example:

```text
AI is analyzing your restaurant data...
```

## 17.3 Permission Denied State

Example:

```text
You do not have permission to view finance data.
```

## 17.4 Empty Orders State

Example:

```text
No orders yet. Create your first order from Smart Order Desk.
```

---

# 18. Realtime Architecture

## 18.1 Realtime Events

```text
order.created
order.status_changed
order.ready
order.delayed
kds.item_started
kds.item_ready
notification.created
inventory.low_stock
```

## 18.2 Realtime Consumers

```text
Orders page
Smart Order Desk
KDS
Dashboard
Notifications
Branch manager views
```

## 18.3 Rules

```text
Realtime must be scoped by tenant and branch.
Do not broadcast sensitive finance data to unauthorized clients.
```

---

# 19. Audit Log Strategy

Audit logs required for:

```text
role changes
permission changes
order cancellation
refunds
payment actions
menu price changes
inventory adjustments
campaign launch
AI action approval
data export
integration connect/disconnect
```

Audit log should include:

```text
user_id
action
entity_type
entity_id
old_values
new_values
timestamp
ip
user_agent
```

---

# 20. Security Rules

```text
Enforce tenant isolation.
Validate all inputs.
Use server-side permissions.
Never expose service role keys.
Never store raw integration secrets in plain text.
Use secure storage for credentials.
Log sensitive admin actions.
Limit export permissions.
Mask customer PII when user lacks permission.
```

---

# 21. MVP Technical Build Order

## Step 1

```text
Project setup
Folder structure
Design tokens
Theme/RTL provider
```

## Step 2

```text
Auth
Tenant
Restaurant
Branch
Users/Roles basic
```

## Step 3

```text
Menu
Products
Modifiers basic
Mock data
```

## Step 4

```text
Orders
Order lifecycle
Smart Order Desk
Cart state
```

## Step 5

```text
KDS basic
Realtime-ready structure
```

## Step 6

```text
Dashboard
Reports basic
AI Daily Brief mock
```

## Step 7

```text
Finance basic
Campaign basic
Notifications
```

---

# 22. Technical Do Not Build Yet

Avoid building now:

```text
Complex accounting
Deep delivery app integrations
Full native mobile app
Full payroll
White label enterprise
Advanced AI automation
Advanced forecasting
Complex marketplace
```

---

# 23. Implementation Prompts

## Prompt — Generate Database Schema

```text
Use the RestoMind AI Technical Architecture Pack.
Generate the MVP database schema for:
tenants, restaurants, branches, users, roles, permissions, categories, products, modifiers, orders, order_items, payments, kitchen stations, notifications, tasks, and ai_recommendations.

Keep it multi-tenant.
Add indexes.
Add created_at and updated_at.
Do not add post-MVP tables unless needed.
```

## Prompt — Generate App Routes

```text
Use the Routes & Navigation Map from the Technical Architecture Pack.
Create the Next.js App Router folder structure for public, auth, app, admin, and storefront routes.
Do not implement full screens yet. Add placeholders and layouts.
```

## Prompt — Generate Components

```text
Use the Component Inventory and Design Tokens sections.
Create reusable base components for AppShell, Sidebar, Topbar, KpiCard, DataTable, EmptyState, Skeleton, AICommandBar, ProductOrderCard, CartPanel, and KdsOrderCard.
Use TypeScript and Tailwind.
```

---

# 24. Final Technical Rule

```text
Architecture before implementation.
Schema before API.
Components before screens.
Permissions before sensitive actions.
Mock data before real integrations.
AI suggestions before AI automation.
```

---

# 25. Summary

This Technical Architecture Pack defines:

```text
system modules
database blueprint
entity relationships
multi-tenant rules
permissions
API routes
backend modules
frontend architecture
routes
components
design tokens
state management
UI states
realtime
audit logs
security
MVP build order
```

Next required file:

```text
RestoMind_AI_AI_Coding_Workflow_Pack.md
```
