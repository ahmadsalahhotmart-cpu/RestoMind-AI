# RestoMind AI — Supabase Backend Contract & Schema Plan

## Purpose

This document defines the practical MVP backend contract for moving RestoMind AI from mock data to Supabase without disrupting the stabilized frontend.

The goal is to describe the database shape, access boundaries, security model, seed strategy, and phased migration path before writing migrations or connecting Supabase.

This document does not create migrations, Supabase client code, APIs, realtime subscriptions, storage upload flows, or backend integrations.

## Current Frontend Data Access Boundary

The frontend currently reads data through `lib/data/*` getter functions. Feature screens should continue depending on these getters instead of importing from `data/mock/*` directly.

Current getters:

- `getDashboardData()`
- `getOrdersData()`
- `getOrderDetailsData(orderId)`
- `getSmartOrderDeskData()`
- `getKdsData()`
- `getMenuProductsData()`
- `getAiDailyBriefData()`
- `getFinanceOverviewData()`

Approved migration boundary:

- Keep `lib/data/*` as the backend migration seam.
- Keep feature screens unchanged during the first backend migration.
- Convert getter internals from mock-backed synchronous reads to Supabase-backed async reads only after schema, RLS, seed data, and Supabase clients are approved.
- Preserve current frontend type contracts where practical to avoid broad UI refactors.

## Getter-to-Backend Mapping

| Getter | Backend source | Notes |
| --- | --- | --- |
| `getDashboardData()` | Computed dashboard views/RPCs over `orders`, `order_items`, `branches`, `finance_transactions`, `ai_daily_briefs`, `ai_insights` | Dashboard metrics should be computed for MVP, not stored as standalone dashboard tables. |
| `getOrdersData()` | `orders` joined with `branches`, optionally `customers` | Supports order list, branch filters, status/source/mode display. |
| `getOrderDetailsData(orderId)` | `orders`, `order_items`, `order_item_modifiers`, `customers`, `branches` | Returns `null` when the order is not found. Preserve item and modifier snapshots. |
| `getSmartOrderDeskData()` | `menu_categories`, `menu_products`, later `modifier_groups`, `modifiers`, `product_modifier_groups` | Start with active categories and available products. Modifiers can be added when the order builder requires them. |
| `getKdsData()` | `kitchen_stations` plus `kds_order_views` | `kds_order_views` should be a view over orders, order items, and kitchen item state. |
| `getMenuProductsData()` | `menu_categories`, `menu_products` | Product media should initially use seeded image URLs or placeholders. |
| `getAiDailyBriefData()` | `ai_daily_briefs` with nested `ai_insights` | Store the current daily brief and insight records. Actual AI provider integration is later. |
| `getFinanceOverviewData()` | `finance_transactions`, `invoices`, finance summary views/RPCs | Summary values should be computed from records where practical. |

## MVP Database Tables

The MVP table set is intentionally limited to what the current frontend and near-term backend migration need.

- `tenants`
- `restaurants`
- `branches`
- `app_users`
- `roles`
- `permissions`
- `role_permissions`
- `user_roles`
- `menu_categories`
- `menu_products`
- `modifier_groups`
- `modifiers`
- `product_modifier_groups`
- `customers`
- `orders`
- `order_items`
- `order_item_modifiers`
- `payments`
- `kitchen_stations`
- `kitchen_order_items`
- `inventory_items`
- `suppliers`
- `finance_transactions`
- `invoices`
- `ai_daily_briefs`
- `ai_insights`
- `tasks`
- `notifications`
- `audit_logs`
- `files`

## Table Naming Decisions

- Use `app_users` instead of `users` to avoid confusion with Supabase `auth.users`.
- Use `menu_categories` instead of generic `categories` so the table purpose is explicit.
- Use `menu_products` instead of generic `products` so future inventory or supplier products do not conflict conceptually.
- Use `kds_order_views` as a database view, not a persisted table, unless KDS state needs to diverge from order and kitchen item state.
- Keep dashboard metrics computed for MVP, not stored in dedicated dashboard metric tables.
- Keep order item names, prices, and modifiers as snapshots so historical orders remain accurate if menu data changes.
- Use `data/mock/*` as the initial seed source.
- Preserve current mock IDs where practical to simplify verification and keep demo references stable.

## Required Enums

Use enums aligned with the current TypeScript contracts and MVP screens.

### Tenant And Organization

- `tenant_status`: `active`, `trial`, `inactive`, `suspended`, `cancelled`
- `restaurant_status`: `active`, `inactive`, `suspended`
- `branch_status`: `active`, `inactive`, `maintenance`

### Users And Roles

- `user_status`: `active`, `invited`, `inactive`, `suspended`
- `role_scope`: `tenant`, `restaurant`, `branch`

### Orders And Payments

- `order_source`: `smart_order_desk`, `whatsapp`, `direct_ordering`, `delivery_apps`, `dine_in`, `phone`
- `order_mode`: `dine_in`, `takeaway`, `delivery`
- `order_status`: `new`, `accepted`, `preparing`, `ready`, `served`, `delivered`, `cancelled`, `refunded`, `delayed`
- `payment_status`: `paid`, `pending`, `failed`, `refunded`, `partially_refunded`
- `fulfillment_status`: `new`, `in_kitchen`, `preparing`, `ready`, `completed`

### Kitchen

- `kds_item_status`: `new`, `preparing`, `ready`, `delayed`, `cancelled`
- `kds_priority`: `low`, `normal`, `high`

### Menu And Inventory

- `product_stock_status`: `in_stock`, `low_stock`, `out_of_stock`
- `inventory_status`: `healthy`, `low_stock`, `out_of_stock`, `overstock`, `expiring_soon`

### Finance

- `transaction_type`: `income`, `expense`
- `transaction_source`: `direct_ordering`, `supplier`, `ads`, `delivery_apps`
- `transaction_status`: `pending`, `completed`, `failed`
- `invoice_status`: `due_soon`, `overdue`, `paid`, `pending`
- `invoice_type`: `supplier`, `customer`

### AI, Tasks, And Notifications

- `ai_insight_type`: `operations`, `growth`, `inventory`
- `ai_priority`: `low`, `medium`, `high`
- `ai_action_type`: `create_task`, `create_campaign`, `create_purchase_task`
- `task_status`: `open`, `in_progress`, `completed`, `cancelled`
- `notification_status`: `read`, `unread`
- `priority_level`: `low`, `medium`, `high`, `urgent`, `critical`

## Core Relationships

- `tenants` owns tenant-scoped business data.
- `restaurants` belongs to `tenants`.
- `branches` belongs to `restaurants` and `tenants`.
- `app_users` belongs to `tenants` and maps to Supabase `auth.users` through `auth_user_id`.
- `roles` can be tenant-owned or system-defined.
- `permissions` defines permission codes by module.
- `role_permissions` connects roles to permissions.
- `user_roles` assigns users to roles at tenant, restaurant, or branch scope.
- `menu_categories` belongs to a tenant and restaurant.
- `menu_products` belongs to a tenant, restaurant, and menu category.
- `modifier_groups` belongs to a tenant and restaurant.
- `modifiers` belongs to a modifier group.
- `product_modifier_groups` connects menu products to modifier groups.
- `customers` belongs to a tenant and restaurant.
- `orders` belongs to a tenant, restaurant, branch, and optionally a customer.
- `order_items` belongs to an order and optionally references a menu product.
- `order_item_modifiers` belongs to an order item and optionally references a modifier.
- `payments` belongs to an order.
- `kitchen_stations` belongs to a branch.
- `kitchen_order_items` belongs to an order item and optionally a kitchen station.
- `inventory_items` belongs to a tenant, restaurant, and branch.
- `suppliers` belongs to a tenant and restaurant.
- `finance_transactions` belongs to a tenant and restaurant, optionally a branch, order, invoice, or supplier.
- `invoices` belongs to a tenant and restaurant, optionally a branch, supplier, or customer.
- `ai_daily_briefs` belongs to a tenant and restaurant, optionally a branch.
- `ai_insights` belongs to an AI daily brief and can optionally reference a task.
- `tasks` belongs to a tenant and can be scoped to restaurant or branch.
- `notifications` belongs to a tenant and can target a user, restaurant, or branch.
- `files` belongs to a tenant and can attach to a business entity.
- `audit_logs` records sensitive changes by tenant, user, entity type, and entity ID.

## Tenant / Restaurant / Branch Scoping Model

All tenant-owned tables should include `tenant_id`.

Restaurant-level tables should also include `restaurant_id`:

- `branches`
- `menu_categories`
- `menu_products`
- `modifier_groups`
- `customers`
- `orders`
- `inventory_items`
- `suppliers`
- `finance_transactions`
- `invoices`
- `ai_daily_briefs`
- `tasks`
- `notifications`
- `files`

Branch-level operational tables should include `branch_id`:

- `orders`
- `kitchen_stations`
- `inventory_items`
- `finance_transactions` where branch-specific
- `invoices` where branch-specific
- `tasks` where branch-specific
- `notifications` where branch-specific

Practical MVP access scopes:

- Tenant scope: owner-level access across the tenant.
- Restaurant scope: admin/manager access across a restaurant.
- Branch scope: cashier, kitchen, inventory, or branch manager access to assigned branches.

## Auth / Roles / Permissions Model

Supabase Auth should own authentication. The application database should own business profiles and authorization.

Core model:

- `auth.users`: Supabase-managed authentication identity.
- `app_users.auth_user_id`: nullable UUID reference to the authenticated Supabase user.
- `roles`: role definitions such as `owner`, `admin`, `branch_manager`, `cashier`, `kitchen_staff`, `marketing_manager`, `accountant`, `inventory_manager`.
- `permissions`: module/action permissions, for example `orders.read`, `orders.update_status`, `menu.manage`, `finance.read`.
- `role_permissions`: maps roles to permission codes.
- `user_roles`: assigns a user to a role with tenant, restaurant, or branch scope.

MVP permission enforcement should be server-side. Frontend checks can hide UI affordances, but should not be treated as authorization.

## RLS Strategy

Enable RLS on all tenant-owned tables.

Recommended helper functions:

- `current_app_user_id()` returns the `app_users.id` for `auth.uid()`.
- `current_user_tenant_ids()` returns active tenant memberships for the current authenticated user.
- `current_user_restaurant_ids()` returns restaurant scopes from `user_roles`.
- `current_user_branch_ids()` returns branch scopes from `user_roles`.
- `has_permission(permission_code text)` checks whether the current user has a permission through assigned roles.
- `is_super_admin()` should exist only if a super-admin control panel is approved later.

MVP RLS approach:

- Tenant tables: allow access only when `tenant_id` is in `current_user_tenant_ids()`.
- Restaurant-scoped tables: additionally restrict by restaurant scope when the user has restaurant-specific roles.
- Branch-scoped operational tables: restrict branch users to `branch_id` in `current_user_branch_ids()`.
- Inserts and updates must use `with check` policies that enforce the same tenant and scope boundaries.
- Deletes should be restricted or avoided for MVP; prefer `deleted_at` soft deletes on core business records.
- Service role keys must never be exposed to browser code.

Before production:

- Test policies with at least two tenants.
- Test owner/admin access across branches.
- Test branch users against unauthorized branches.
- Test customer PII access restrictions.
- Test finance access restrictions.

## Dashboard / KDS / Finance Views and RPCs

Dashboard, KDS, and finance screens need frontend-friendly aggregate shapes. For MVP, prefer views or small RPC functions over persisted summary tables.

### Dashboard

Suggested computed outputs:

- `dashboard_summary_view` or `get_dashboard_summary(tenant_id, restaurant_id, date_range)`
- `branch_performance_view` or `get_branch_performance(tenant_id, restaurant_id, date_range)`
- `sales_chart_view` or `get_sales_chart(tenant_id, restaurant_id, date_range)`
- `priority_alerts_view` or `get_priority_alerts(tenant_id, restaurant_id)`

Dashboard metrics should be derived from orders, branches, finance records, inventory thresholds, and AI insights.

### KDS

Use `kds_order_views` as a view over:

- `orders`
- `order_items`
- `kitchen_order_items`
- `kitchen_stations`

The view should produce the frontend KDS shape: order number, mode, table number, status, priority, elapsed minutes, estimated ready minutes, delayed state, and nested or separately fetched items.

Persist KDS-specific state only in `kitchen_order_items`. Do not create a persisted `kds_orders` table unless KDS state needs to diverge from the order lifecycle.

### Finance

Suggested computed outputs:

- `finance_summary_view` or `get_finance_summary(tenant_id, restaurant_id, date_range)`
- `finance_transaction_list_view`
- `invoice_list_view`

Finance summary should derive from `finance_transactions`, `invoices`, payments, refunds, delivery fees, and supplier expenses where available.

## Seed Data Strategy

Use `data/mock/*` as the initial seed source.

Seed order:

1. `tenants`
2. `restaurants`
3. `branches`
4. `app_users`
5. `roles`
6. `permissions`
7. `role_permissions`
8. `user_roles`
9. `menu_categories`
10. `menu_products`
11. `modifier_groups`
12. `modifiers`
13. `product_modifier_groups`
14. `customers`
15. `orders`
16. `order_items`
17. `order_item_modifiers`
18. `payments`
19. `kitchen_stations`
20. `kitchen_order_items`
21. `inventory_items`
22. `suppliers`
23. `finance_transactions`
24. `invoices`
25. `ai_daily_briefs`
26. `ai_insights`
27. `tasks`
28. `notifications`
29. `files`

Seed principles:

- Preserve current mock IDs where practical.
- Preserve Saudi market demo context.
- Preserve Arabic and English fields.
- Preserve `SAR` currency and `Asia/Riyadh` timezone.
- Keep product placeholder images until Supabase Storage upload flows are approved.
- Use realistic seed values that match existing dashboard, order, KDS, AI, and finance narratives.

## Migration Implementation Phases

### Phase 1: Foundation

- Create required extensions.
- Create enums.
- Create timestamp helper trigger.
- Create auth/RLS helper function stubs.

### Phase 2: Core SaaS And Auth Tables

- Create `tenants`.
- Create `restaurants`.
- Create `branches`.
- Create `app_users`.
- Create `roles`, `permissions`, `role_permissions`, `user_roles`.
- Add core indexes and `updated_at` triggers.

### Phase 3: Menu And Modifiers

- Create `menu_categories`.
- Create `menu_products`.
- Create `modifier_groups`.
- Create `modifiers`.
- Create `product_modifier_groups`.

### Phase 4: Customers, Orders, And Payments

- Create `customers`.
- Create `orders`.
- Create `order_items`.
- Create `order_item_modifiers`.
- Create `payments`.

### Phase 5: Kitchen, Inventory, Finance, AI, Tasks, Notifications

- Create `kitchen_stations`.
- Create `kitchen_order_items`.
- Create `inventory_items`.
- Create `suppliers`.
- Create `finance_transactions`.
- Create `invoices`.
- Create `ai_daily_briefs`.
- Create `ai_insights`.
- Create `tasks`.
- Create `notifications`.
- Create `files`.
- Create `audit_logs`.

### Phase 6: Views And RPCs

- Create dashboard summary outputs.
- Create branch performance outputs.
- Create sales chart outputs.
- Create KDS order view.
- Create finance summary outputs.

### Phase 7: RLS Policies

- Enable RLS on all tenant-owned tables.
- Add tenant-level policies.
- Add restaurant-level and branch-level policy refinements.
- Add permission-aware policies for sensitive modules.

### Phase 8: Seed Data

- Seed from `data/mock/*`.
- Preserve mock IDs where practical.
- Verify the seeded data can reproduce current frontend screens.

## Data Access Migration Strategy

Do not change feature screens first. Change data access in controlled passes.

Recommended sequence:

1. Generate Supabase database types after migrations are created.
2. Add Supabase server/browser clients after package and environment approval.
3. Convert `lib/data/menu.ts` first because it is mostly read-only and low risk.
4. Convert `lib/data/smart-order-desk.ts` using the same menu query shape.
5. Convert `lib/data/orders.ts` for order list and detail reads.
6. Convert `lib/data/kds.ts` using `kds_order_views` and `kitchen_stations`.
7. Convert `lib/data/ai.ts` using `ai_daily_briefs` and `ai_insights`.
8. Convert `lib/data/finance.ts` using finance views and lists.
9. Convert `lib/data/dashboard.ts` after orders, AI, finance, and views are stable.
10. Only after read paths are stable, introduce write flows for orders, KDS status updates, tasks, and notifications.

Each getter should keep the frontend return shape stable. Any unavoidable return shape change should be handled at the getter layer before changing screens.

## What Not To Build Yet

The following are explicitly later features, not part of the first backend migration:

- Payment gateway integration.
- Delivery app integrations.
- Advanced Edge Functions.
- AI provider integration.
- Realtime subscriptions.
- Supabase Storage upload flows.
- Super-admin SaaS control panel.
- Complex background jobs.
- Full accounting automation.
- Deep inventory procurement automation.
- Advanced analytics warehouse or BI layer.

For MVP, keep the backend small enough to support the current stabilized screens and safe seed-backed verification.

## First Implementation Step After Approval

The recommended first implementation step is Migration Pack 001: Foundation.

Migration Pack 001 should include only:

- PostgreSQL extensions required for UUID generation.
- Required enum definitions.
- `set_updated_at()` trigger function.
- Initial auth/RLS helper function stubs, if the exact `app_users` shape is approved.

Do not include application tables in the first pack unless the enum and helper design has been reviewed. After Migration Pack 001 is approved, proceed to Migration Pack 002 for core SaaS and auth tables.
