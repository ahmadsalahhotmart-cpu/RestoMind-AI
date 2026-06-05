# RestoMind AI — Initial Database Seeding Strategy

## 1. Purpose

This document defines the initial database seeding strategy for moving RestoMind AI from mock-backed reads to Supabase-backed reads without disrupting the stabilized frontend.

The goal is to describe how `data/mock/*` should be translated into Supabase rows in a way that:

- Preserves current mock IDs through `legacy_id`.
- Respects foreign-key order.
- Avoids hard-coded UUIDs.
- Keeps the current `lib/data/*` contract intact.
- Stays small enough to be reviewable for an internal MVP.

This document does not create `supabase/seed.sql`, Supabase client code, APIs, RLS policies, real auth users, or backend integrations.

The actual `supabase/seed.sql` is intentionally deferred to Migration Pack 011.

## 2. Seed Scope

The seed plan covers the following Supabase tables created through Migration Packs 001–009:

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
- `product_modifier_groups` (deferred)
- `customers`
- `orders`
- `order_items`
- `order_item_modifiers`
- `payments` (synthesized)
- `kitchen_stations`
- `kitchen_order_items`
- `suppliers`
- `invoices`
- `finance_transactions`
- `inventory_items`
- `ai_daily_briefs`
- `tasks`
- `ai_insights`
- `notifications`
- `campaigns`

The following tables are explicitly deferred in this plan:

- `product_modifier_groups` (no approved product-to-modifier mapping).
- `files` (no mock and no approved storage flow).
- `audit_logs` (no mock and no approved real actor history).

The following mock sources are explicitly out of scope and are not seed targets:

- `data/mock/dashboard.ts`
- `data/mock/reports.ts`
- `data/mock/storefront.ts`
- `data/mock/staff.ts`
- `data/mock/super-admin.ts`
- `data/mock/index.ts` (export barrel only).

## 3. Seed Now Files

These `data/mock/*` files should feed the initial MVP seed:

| Mock file | Seed target |
| --- | --- |
| `data/mock/tenant.ts` | `tenants` |
| `data/mock/restaurant.ts` | `restaurants` |
| `data/mock/branches.ts` | `branches` |
| `data/mock/users.ts` | `app_users`, `user_roles` |
| `data/mock/roles.ts` | `roles` |
| (synthesized) | `permissions`, `role_permissions` |
| `data/mock/categories.ts` | `menu_categories` |
| `data/mock/products.ts` | `menu_products` |
| `data/mock/modifiers.ts` | `modifier_groups`, `modifiers` |
| `data/mock/customers.ts` | `customers` (segment definitions deferred) |
| `data/mock/orders.ts` | `orders`, `order_items`, `order_item_modifiers`, synthesized `payments` |
| `data/mock/kds.ts` | `kitchen_stations`, `kitchen_order_items` |
| `data/mock/inventory.ts` | `suppliers`, `inventory_items` |
| `data/mock/finance.ts` | `invoices`, `finance_transactions` |
| `data/mock/ai.ts` | `ai_daily_briefs`, `ai_insights` |
| `data/mock/tasks.ts` | `tasks` |
| `data/mock/notifications.ts` | `notifications` |
| `data/mock/campaigns.ts` | `campaigns` |

## 4. Deferred Mock Files

These `data/mock/*` files should not be seeded in Pack 010:

| Mock file | Reason |
| --- | --- |
| `data/mock/dashboard.ts` | Dashboard is computed from orders, finance, AI, inventory, and branches. |
| `data/mock/reports.ts` | Reporting is computed later through views/RPCs. |
| `data/mock/storefront.ts` | No storefront tables are approved. |
| `data/mock/staff.ts` | No staff shift table is approved. |
| `data/mock/super-admin.ts` | Super-admin module is not approved. |
| `data/mock/index.ts` | Export barrel only. |

## 5. Exact Seed Order

The seed order is designed to satisfy all foreign-key constraints and to keep circular dependencies resolvable.

1. `tenants`
2. `restaurants`
3. `branches` with `manager_user_id = null` initially.
4. `app_users` with `auth_user_id = null`.
5. `roles`
6. `permissions` (synthesized).
7. `role_permissions` (synthesized).
8. `user_roles` (synthesized from mock user `role` + `branchId`).
9. `branches.manager_user_id` backfill.
10. `menu_categories`
11. `menu_products`
12. `modifier_groups`
13. `modifiers`
14. `product_modifier_groups` (deferred unless later approved).
15. `customers`
16. `orders`
17. `order_items`
18. `order_item_modifiers`
19. `payments` (synthesized from orders).
20. `kitchen_stations`
21. `kitchen_order_items`
22. `suppliers`
23. `invoices`
24. `finance_transactions`
25. `inventory_items`
26. `ai_daily_briefs`
27. `tasks`
28. `ai_insights` (with optional `created_task_id`).
29. `notifications`
30. `campaigns`

Deferred:

- `files`
- `audit_logs`

## 6. Legacy ID Strategy

- Every table that supports `legacy_id` should preserve the current mock `id` as `legacy_id`.
- Do not hard-code UUIDs.
- Omit `id` on insert so each table uses `default extensions.gen_random_uuid()`.
- Use `insert ... on conflict (legacy_id) do update` for idempotent seed reruns where `legacy_id` is unique.
- For join tables without `legacy_id` (`role_permissions`, `user_roles`, `product_modifier_groups`), use their natural unique keys.
- For synthesized child rows, create stable legacy IDs:
  - `payment_${order.legacy_id}` for synthesized payments.
  - `order_item_${order_item_legacy_id}_mod_${n}` for synthesized order item modifier rows.

## 7. UUID FK Resolution Strategy

- All foreign keys should be resolved with subqueries by `legacy_id` from the referenced table.
- Example pattern:

```sql
(select id from public.tenants where legacy_id = 'tenant_smoke_house')
```

- This keeps the seed portable across environments because no UUIDs are hard-coded.
- For multi-tenant expansion, the subquery approach supports adding new tenants without changing seed SQL structure.

## 8. Core SaaS Seed Plan

Order: `tenants` -> `restaurants` -> `branches` -> `app_users` -> `roles` -> `permissions` -> `role_permissions` -> `user_roles` -> branch manager backfill.

- Seed `mockTenant` into `tenants` with `legacy_id = 'tenant_smoke_house'`.
- Seed `mockRestaurant` into `restaurants`, resolving `tenant_id` from `tenants.legacy_id`.
- Seed `mockBranches` into `branches`, resolving `tenant_id` and `restaurant_id`.
- Leave `branches.manager_user_id` null during branch insert.
- Seed `mockUsers` into `app_users` with `auth_user_id = null` for now.
- Resolve `primary_branch_id` from `users[].branchId` by branch `legacy_id`.
- Seed `mockRoles` as tenant-owned MVP roles tied to `tenant_smoke_house`.

Synthesized `permissions` (compact MVP set):

- `orders.read`
- `orders.update_status`
- `menu.read`
- `menu.manage`
- `kds.read`
- `kds.update_status`
- `finance.read`
- `inventory.read`
- `inventory.manage`
- `ai.read`
- `campaigns.read`
- `campaigns.manage`
- `tasks.read`
- `tasks.manage`
- `branches.read`
- `branches.manage`
- `users.read`
- `users.manage`

Synthesized `role_permissions` (compact MVP set):

- `owner` -> all permissions above.
- `admin` -> all except `users.manage` is optional; default to all for MVP.
- `branch_manager` -> `orders.read`, `orders.update_status`, `menu.read`, `kds.read`, `kds.update_status`, `inventory.read`, `tasks.read`, `tasks.manage`, `branches.read`.
- `cashier` -> `orders.read`, `orders.update_status`, `menu.read`.
- `kitchen_staff` -> `kds.read`, `kds.update_status`, `orders.read`.
- `marketing_manager` -> `ai.read`, `campaigns.read`, `campaigns.manage`, `orders.read`.
- `accountant` -> `finance.read`, `orders.read`.
- `inventory_manager` -> `inventory.read`, `inventory.manage`, `menu.read`.

Synthesized `user_roles`:

- `user_owner` -> `owner` at `scope = 'tenant'`, no restaurant/branch.
- `user_admin` not present in mocks; skip.
- `user_branch_manager_riyadh` -> `branch_manager` at `scope = 'branch'`, `branch_id = branch_riyadh`.
- `user_branch_manager_jeddah` -> `branch_manager` at `scope = 'branch'`, `branch_id = branch_jeddah`.
- `user_branch_manager_dammam` -> `branch_manager` at `scope = 'branch'`, `branch_id = branch_dammam`.
- `user_cashier_riyadh` -> `cashier` at `scope = 'branch'`, `branch_id = branch_riyadh`.
- `user_kitchen_riyadh` -> `kitchen_staff` at `scope = 'branch'`, `branch_id = branch_riyadh`.
- `user_marketing` -> `marketing_manager` at `scope = 'restaurant'`, no branch.
- `user_accountant` -> `accountant` at `scope = 'restaurant'`, no branch.
- `user_inventory` -> `inventory_manager` at `scope = 'branch'`, `branch_id = branch_riyadh`.

After `user_roles` insert, backfill `branches.manager_user_id`:

- `branch_riyadh.manager_user_id = app_users.user_branch_manager_riyadh.id`.
- `branch_jeddah.manager_user_id = app_users.user_branch_manager_jeddah.id`.
- `branch_dammam.manager_user_id = app_users.user_branch_manager_dammam.id`.

Auth notes:

- No real `auth.users` are created in this pack.
- `app_users.auth_user_id` remains null for all seeded rows.
- `current_app_user_id()` and related helper functions will return null until auth is integrated.

## 9. Menu / Products / Modifiers Seed Plan

- Seed `mockCategories` into `menu_categories` with `restaurant_id` resolved from `rest_smoke_house`.
- Seed `mockProducts` into `menu_products`, resolving `category_id` by category `legacy_id`.
- Seed `mockModifierGroups` into `modifier_groups`.
- Seed `mockModifiers` into `modifiers`, resolving `modifier_group_id` by group `legacy_id`.
- Defer `product_modifier_groups` because mock products do not declare explicit modifier group associations.

## 10. Customers / Orders / Items / Payments Seed Plan

- Seed `mockCustomers` into `customers`, preserving `segmentIds` in `segment_ids`.
- Customer segment definitions are deferred (no `customer_segments` table).
- Seed `mockOrders` into `orders`, resolving `branch_id` and `customer_id` by `legacy_id`.
- Snapshot `customer_name` and `customer_name_ar` from the order directly because orders contain customer name snapshots.
- Seed `mockOrderItems` into `order_items`, resolving `order_id` and `product_id` by `legacy_id`.
- Order item `status` should be a valid `order_status`; `ready` is not in the enum. Map order item `status = 'ready'` to order `status = 'ready'` via a CASE in seed SQL.
- Map order item `status = 'preparing'` directly to enum `'preparing'`.
- Order item modifier snapshots:
  - Resolve `modifier_id` by exact name + Arabic name + priceDelta.
  - If no match, set `modifier_id = null` and keep snapshot fields.
  - Use synthesized legacy IDs.

Synthesized payments (one per order):

- `payment_${order.legacy_id}` as `legacy_id`.
- `order_id` resolved by order `legacy_id`.
- `amount = orders.total`.
- `currency = orders.currency`.
- `status = orders.payment_status`.
- `method = 'cash'` for dine-in, otherwise `null`.
- `provider = null` for now.
- `transaction_id = null` for now.
- `paid_at = orders.completed_at` if `payment_status = 'paid'`, otherwise `null`.

## 11. KDS Seed Plan

- Seed `mockKitchenStations` into `kitchen_stations`, resolving `branch_id` and `restaurant_id`.
- For each `mockKdsOrders[].items[]`, seed one `kitchen_order_items` row.
- Resolve `order_item_id` by parent `orderId` + item name + Arabic name + quantity.
- Resolve `kitchen_station_id` by parent branch + station code.
- Use the KDS item `id` as `legacy_id`.
- `status` and `priority` come from the KDS item directly.
- `started_at` and `is_delayed` inherit from the parent KDS order where the item does not provide them.
- `estimated_prep_minutes` defaults to `10` for MVP; later it can be derived from product `preparationTimeMinutes`.
- `assigned_to_user_id` stays null.

## 12. Finance Seed Plan

- Seed `mockSuppliers` (from `inventory.ts`) into `suppliers`.
- Seed `mockInvoices` into `invoices`:
  - `type` maps directly to enum.
  - `supplier_id` resolved by exact supplier name match.
  - `supplier_name_snapshot` and `supplier_name_ar_snapshot` come from the invoice.
  - `issued_at` and `due_date` come directly.
  - `status` maps directly.
- Seed `mockTransactions` into `finance_transactions`:
  - `tenant_id` and `restaurant_id` resolve from the single MVP tenant/restaurant.
  - `branch_id` stays null.
  - `order_id`, `payment_id`, `invoice_id`, and `supplier_id` stay null unless explicitly derivable.
  - Only `txn_002` ("Meat supplier invoice payment") is allowed to map to `supplier_meat` and `inv_001` if approved later; otherwise stay null.

## 13. AI / Tasks / Notifications Seed Plan

- Seed `mockAiDailyBrief` into `ai_daily_briefs` with `branch_id = null`.
- Seed `mockTasks` into `tasks`, resolving `branch_id` and `assigned_to_user_id`.
- Seed `mockAiDailyBrief.insights` into `ai_insights`, resolving `ai_daily_brief_id`.
- `ai_insights.created_task_id` resolves by matching `tasks.source_id = insight.legacy_id` when possible.
- Other optional AI FKs (`related_order_id`, `related_product_id`, `approved_by_user_id`, `dismissed_by_user_id`) stay null.
- Seed `mockNotifications` into `notifications`:
  - `user_id` and `branch_id` stay null because mocks do not include them.
  - `action_url` comes from `href`.
  - `read_at` derived: if `status = 'read'`, set to `created_at`; otherwise null.

## 14. Inventory Seed Plan

- Seed `mockInventoryItems` into `inventory_items`:
  - Resolve `branch_id` from inventory `branchId`.
  - Resolve `supplier_id` from inventory `supplierId`.
  - `related_product_id` stays null.
  - `status` maps directly to enum.
  - `expiry_date` stays null for now.

## 15. Campaigns Seed Plan

- Seed `mockCampaigns` into `campaigns`:
  - `tenant_id` and `restaurant_id` resolve from the single MVP tenant/restaurant.
  - `owner_user_id` resolves from `ownerUserId` by `app_users.legacy_id`.
  - Status mapping (SQL CASE later):
    - `live` -> `active`
    - `scheduled` -> `scheduled`
    - `completed` -> `completed`
    - `paused` -> `paused`
    - `draft` -> `draft`
    - `failed` (future) -> `cancelled`
  - Metrics: `budget`, `spend`, `revenue`, `orders`, `roas`, `profit_roas` come from mock values.
  - `start_at` and `end_at` come from mock ISO strings.
  - `deleted_at` stays null.

## 16. Files and Audit Logs Deferral

`files`:
- No `data/mock/*` file provides file metadata.
- Storage uploads are explicitly out of scope per the backend contract.
- Defer seeding `files` until Supabase Storage flow is approved.

`audit_logs`:
- No `data/mock/*` file models audit history.
- Seed scripts should not fabricate audit history because audit rows should reflect real actor activity.
- Defer seeding `audit_logs` until write flows and auth are approved.

## 17. Mock Data Gaps

| Gap | Affected tables | Plan |
| --- | --- | --- |
| No `permissions` mock | `permissions`, `role_permissions` | Synthesize a compact MVP permission set. |
| No `user_roles` mock | `user_roles` | Synthesize per-user role rows from mock `role` + `branchId`. |
| No `payments` mock | `payments` | Synthesize one payment per order using order payment status, total, and currency. |
| No product-to-modifier mapping | `product_modifier_groups` | Defer unless later approved. |
| Order item modifiers lack explicit IDs | `order_item_modifiers` | Use synthesized legacy IDs; resolve `modifier_id` by name + Arabic name + priceDelta. |
| KDS items lack explicit orderItemId | `kitchen_order_items` | Resolve by `orderId` + item name + Arabic name + quantity. |
| Finance transactions mostly lack explicit refs | `finance_transactions` | Keep optional FKs null except tenant/restaurant; only map `txn_002` to `supplier_meat` and `inv_001` if later approved. |
| Invoices lack supplier IDs | `invoices` | Resolve `supplier_id` by exact supplier name match. |
| Customer segments lack a table | (segment definitions) | `segment_ids` array preserved; definitions deferred. |
| Dashboard, reports | not seeded | Computed later through views/RPCs. |
| Storefront, staff, files, audit logs | not seeded | Deferred, no tables. |
| Campaign `live` vs DB `active` | `campaigns.status` | SQL CASE mapping in seed. |

## 18. Risks and Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Synthesized permissions may not match future authorization model | Wrong access boundaries later | Use compact MVP set, mark as synthesized, plan to revise before RLS enablement. |
| Synthesized payments are not real history | Finance drill-down may show synthetic rows | Document clearly; keep `transaction_id` null. |
| KDS item -> order item inference by name/qty breaks on duplicates | Wrong `kitchen_order_items` mapping | Add `legacy_id` trace; verify with a post-seed count check. |
| Optional finance FKs null | Finance views show fewer joins | Acceptable for MVP; document in strategy. |
| Deferring `product_modifier_groups` | Modifiers exist but unattached to products | Acceptable; ordering still works with implicit modifier data. |
| No real `auth.users` | `current_app_user_id()` returns null | Plan auth seeding in a later pack. |
| Partial unique indexes on `user_roles` | Upsert path needs careful targeting | Use scoped `on conflict` per scope if approved. |
| Idempotency of seeded data | Re-runs could double-write some rows | Use `on conflict (legacy_id) do update` everywhere `legacy_id` exists. |
| Hard-coded UUID temptation | Loses idempotency and breaks cross-environment seeding | Always use subqueries by `legacy_id`. |
| Order item `status = 'ready'` not in enum | Insert error | Map via CASE in seed SQL. |
| Campaign `status = 'live'` not in enum | Insert error | Map via CASE in seed SQL. |
| `branches.manager_user_id` circular with `app_users` | Insert error | Defer manager backfill until after `app_users` insert. |

## 19. Final Recommendation for Pack 011

Recommended Migration Pack 011: `supabase/seed.sql`.

Scope of Pack 011:

- Implement the seed order described in section 5.
- Use subqueries by `legacy_id` for all FK resolution.
- Use `on conflict (legacy_id) do update` for idempotency.
- Apply SQL CASE mapping for `order_items.status = 'ready'` and `campaigns.status = 'live'`.
- Synthesize the compact MVP `permissions` and `role_permissions` set.
- Synthesize one `payments` row per order.
- Defer `product_modifier_groups`, `files`, and `audit_logs`.

Do not include in Pack 011:

- Supabase client code.
- APIs.
- RLS policies.
- Real `auth.users` creation.
- Edits to `feature screens`, `data/mock/*`, or `lib/data/*`.

Pack 011 will produce a deterministic, idempotent seed that supports the current `lib/data/*` contract while preserving the stabilized frontend.

After Pack 011 lands and is verified, the next logical packs are:

- Pack 012: RLS enablement and policy pass on all tenant-owned tables.
- Pack 013: Supabase client + typed database access for the first read path (`lib/data/menu.ts`).

## Approved Decisions (Captured)

- Synthesize compact MVP `permissions` and `role_permissions`.
- Synthesize one `payments` row per order using order `paymentStatus`, `total`, and `currency`.
- Defer `product_modifier_groups` unless explicit product-to-modifier mapping is later approved.
- Map campaign status `live` -> `active` in seed SQL using a clear CASE mapping later.
- Defer `files` and `audit_logs`.
- Do not create real `auth.users` yet.
- Keep `app_users.auth_user_id` null for mock users.
