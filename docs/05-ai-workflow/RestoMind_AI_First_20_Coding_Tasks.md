# RestoMind AI — First 20 Coding Tasks  
## أول 20 مهمة كود قبل بناء موديولات المشروع الكبيرة

---

## 0. الهدف من هذا الملف

هذا الملف هو خطة التنفيذ العملية لأول 20 مهمة كود في مشروع **RestoMind AI**.

يستخدم مع:

```text
Claude Code
Cursor
Codex
OpenCode
GitHub Copilot Agent
أي AI Coding Agent
```

الغرض:

```text
تحويل التخطيط النظري إلى خطوات تنفيذية صغيرة وواضحة.
منع التشتت.
منع بناء المشروع كله مرة واحدة.
جعل كل مهمة لها هدف ومخرجات واضحة.
تقليل التوكن.
تسهيل المراجعة والاختبار.
```

---

## 1. القاعدة الذهبية

لا تطلب من أداة الذكاء الاصطناعي:

```text
ابني التطبيق كامل.
```

بل استخدم هذا الملف ونفّذ مهمة واحدة فقط في كل مرة.

```text
One task = one clear output.
```

---

## 2. الملفات التي يجب قراءتها قبل تنفيذ هذه المهام

قبل تنفيذ أي مهمة من هذا الملف، يجب أن تكون هذه الملفات متاحة داخل المشروع أو مرفقة للأداة:

```text
RestoMind_AI_Master_Context_Index.md
RestoMind_AI_Pre_Code_Master_Pack.md
RestoMind_AI_Technical_Architecture_Pack.md
RestoMind_AI_AI_Coding_Workflow_Pack.md
RestoMind_AI_Visual_Identity_Design_Direction_COMPLETE.md
RestoMind_AI_Agent_Skills_Installation_Guide.md
```

لاحقًا عند توفره:

```text
RestoMind_AI_Mock_Data_Specification.md
RestoMind_AI_Project_Setup_Commands.md
RestoMind_AI_Supabase_Database_Implementation_Plan.md
```

---

## 3. المهارات العامة المطلوبة دائمًا

في كل مهمة تقريبًا، استخدم هذه الـ Skills:

```text
restomind-product-vision
restomind-design-system
restaurant-domain-expert
ai-output-quality-review
```

وللمهام الخاصة، أضف Skills إضافية كما هو موضح داخل كل مهمة.

---

# Phase 0 — Project Foundation

---

# Task 01 — Initialize Project Foundation

## الهدف

إنشاء أساس مشروع RestoMind AI باستخدام Next.js App Router و TypeScript، وتجهيز هيكل أولي بدون بناء أي موديولات Business.

## المرحلة

```text
Phase 0 — Project Foundation
```

## الملفات المرجعية

```text
RestoMind_AI_Master_Context_Index.md
RestoMind_AI_Pre_Code_Master_Pack.md
RestoMind_AI_Technical_Architecture_Pack.md
RestoMind_AI_AI_Coding_Workflow_Pack.md
```

## Skills المطلوبة

```text
restomind-product-vision
nextjs-app-router-best-practices
backend-architecture
react-component-architecture
```

## الملفات المتوقع إنشاؤها

```text
package.json
next.config.ts أو next.config.mjs
tsconfig.json
app/
components/
lib/
hooks/
types/
data/
styles/
docs/
.agents/skills/
public/
```

## Prompt جاهز

```text
You are inside the RestoMind AI repository.

Use:
- RestoMind_AI_Master_Context_Index.md
- RestoMind_AI_Pre_Code_Master_Pack.md
- RestoMind_AI_Technical_Architecture_Pack.md
- RestoMind_AI_AI_Coding_Workflow_Pack.md
- .agents/skills/restomind-product-vision
- .agents/skills/nextjs-app-router-best-practices

Task 01:
Initialize the project foundation.

Requirements:
- Next.js App Router
- TypeScript
- Basic folder structure from the Technical Architecture Pack
- No business features yet
- Preserve docs and .agents/skills
- Create clean placeholder app route only if needed

Before coding:
1. Inspect the current repo.
2. Tell me what already exists.
3. Propose exact file/folder changes.
4. If repo is not empty, ask before overwriting.

After coding:
1. List files created.
2. Explain how to run locally.
3. Confirm no business modules were built yet.
```

## Expected Output

```text
مشروع Next.js جاهز
هيكل فولدرات منظم
لا توجد موديولات Business بعد
```

## Definition of Done

```text
Project runs locally
TypeScript configured
App Router exists
Folder structure matches architecture
No random features added
```

## Test

```bash
npm install
npm run dev
```

---

# Task 02 — Install Core Dependencies

## الهدف

تثبيت مكتبات المشروع الأساسية.

## المرحلة

```text
Phase 0 — Project Foundation
```

## Skills المطلوبة

```text
nextjs-app-router-best-practices
react-component-architecture
tailwind-design-tokens
frontend-state-management
forms-validation
charts-data-visualization
```

## Dependencies

```text
tailwindcss
shadcn/ui
lucide-react
@tanstack/react-query
zustand
react-hook-form
zod
recharts
clsx
tailwind-merge
class-variance-authority
```

## Prompt جاهز

```text
Task 02:
Install and configure core dependencies for RestoMind AI.

Dependencies:
- Tailwind CSS
- shadcn/ui
- lucide-react
- @tanstack/react-query
- zustand
- react-hook-form
- zod
- recharts
- clsx
- tailwind-merge
- class-variance-authority

Rules:
- Do not build screens yet.
- Configure only what is needed.
- Preserve existing project structure.
- Report install commands used.
- If a package is already installed, do not duplicate it.
```

## Expected Output

```text
Dependencies installed
Tailwind ready
shadcn-ready setup
```

## Definition of Done

```text
npm install succeeds
npm run dev works
No conflicting packages
```

## Test

```bash
npm run dev
npm run build
```

---

# Task 03 — Setup Design Tokens

## الهدف

تحويل الهوية البصرية إلى Tokens قابلة للاستخدام داخل الكود.

## المرحلة

```text
Phase 0 — Project Foundation
```

## الملفات المرجعية

```text
RestoMind_AI_Visual_Identity_Design_Direction_COMPLETE.md
RestoMind_AI_Technical_Architecture_Pack.md
```

## Skills المطلوبة

```text
restomind-design-system
tailwind-design-tokens
dark-mode-design
rtl-arabic-ui
premium-saas-ui
```

## الملفات المتوقع تعديلها/إنشاؤها

```text
tailwind.config.ts
styles/globals.css
styles/tokens.css
lib/utils.ts
```

## Prompt جاهز

```text
Task 03:
Implement RestoMind AI design tokens.

Use:
- RestoMind_AI_Visual_Identity_Design_Direction_COMPLETE.md
- restomind-design-system
- tailwind-design-tokens
- dark-mode-design
- rtl-arabic-ui

Create:
- CSS variables
- Tailwind theme tokens
- light mode colors
- dark mode colors
- radius tokens
- shadow tokens
- motion duration tokens
- status colors
- chart colors

Rules:
- Do not hardcode random colors.
- Use semantic token names.
- Keep tokens scalable.
- Do not build screens yet.
```

## Expected Output

```text
Design tokens جاهزة
Light/Dark tokens جاهزة
Status colors جاهزة
```

## Definition of Done

```text
Tokens usable in components
Dark mode variables exist
No random hex usage in components
```

## Test

```text
Run app and confirm no styling errors.
```

---

# Task 04 — Setup Theme, Dark Mode & RTL Providers

## الهدف

تجهيز النظام لدعم Light/Dark Mode و Arabic RTL / English LTR من البداية.

## المرحلة

```text
Phase 0 — Project Foundation
```

## Skills المطلوبة

```text
rtl-arabic-ui
dark-mode-design
responsive-ui-rules
react-component-architecture
```

## الملفات المتوقع إنشاؤها

```text
components/providers/theme-provider.tsx
components/providers/direction-provider.tsx
lib/i18n/direction.ts
hooks/use-direction.ts
hooks/use-theme.ts
```

## Prompt جاهز

```text
Task 04:
Implement theme, dark mode, and RTL/LTR support.

Create:
- ThemeProvider
- DirectionProvider
- locale/direction utility
- hook for direction
- hook for theme if needed
- html dir/lang handling pattern

Requirements:
- Arabic RTL ready
- English LTR ready
- Dark mode ready
- AppShell can consume direction and theme later

Do not build business screens yet.
```

## Expected Output

```text
Theme provider جاهز
Direction provider جاهز
RTL/LTR infrastructure جاهزة
```

## Definition of Done

```text
Can switch dark/light
Can set dir=rtl/ltr
No layout break in placeholder app
```

## Test

```text
Manually check html dir.
Toggle dark class if implemented.
```

---

# Task 05 — Build Base App Shell

## الهدف

بناء الهيكل العام للتطبيق.

## المرحلة

```text
Phase 0 — Project Foundation
```

## Skills المطلوبة

```text
restomind-design-system
premium-saas-ui
rtl-arabic-ui
responsive-ui-rules
motion-interaction-system
```

## الملفات المتوقع إنشاؤها

```text
components/app-shell/app-shell.tsx
components/app-shell/sidebar.tsx
components/app-shell/sidebar-item.tsx
components/app-shell/topbar.tsx
components/app-shell/mobile-bottom-nav.tsx
components/app-shell/user-menu.tsx
components/app-shell/branch-selector.tsx
components/app-shell/theme-toggle.tsx
```

## Prompt جاهز

```text
Task 05:
Build the base AppShell for RestoMind AI.

Use:
- RestoMind AI design system
- RTL rules
- dark mode rules
- responsive UI rules

Create:
- AppShell
- Sidebar
- SidebarItem
- Topbar
- MobileBottomNav placeholder
- UserMenu placeholder
- ThemeToggle
- BranchSelector placeholder
- Search / AI prompt placeholder

Requirements:
- Desktop expanded sidebar
- Collapsed sidebar support
- Mobile bottom nav placeholder
- Light/Dark ready
- RTL-ready
- No real business data yet
- Use mock nav items
```

## Expected Output

```text
AppShell يعمل
Sidebar وTopbar جاهزين
```

## Definition of Done

```text
Layout renders
Sidebar responsive
Topbar exists
Dark mode compatible
RTL-compatible
```

## Test

```bash
npm run dev
```

Open:

```text
/app/dashboard placeholder
```

---

# Task 06 — Build Base UI Primitives

## الهدف

تجهيز مكونات UI الأساسية التي سيعتمد عليها كل التطبيق.

## المرحلة

```text
Phase 0 — Component Foundation
```

## Skills المطلوبة

```text
component-library-builder
restomind-design-system
premium-saas-ui
accessibility-checker
rtl-arabic-ui
```

## المكونات المطلوبة

```text
Button
IconButton
Input
Textarea
Select
Checkbox
Switch
Tabs
Badge
Card
Dropdown
Popover
Modal
Drawer
Tooltip
Skeleton
EmptyState
Toast
```

## Prompt جاهز

```text
Task 06:
Create base UI primitives for RestoMind AI.

Use:
- component-library-builder
- restomind-design-system
- accessibility-checker

Create reusable components:
- Button
- IconButton
- Input
- Textarea
- Select
- Checkbox
- Switch
- Tabs
- Badge
- Card
- Dropdown
- Popover
- Modal
- Drawer
- Tooltip
- Skeleton
- EmptyState
- Toast

Rules:
- Use TypeScript
- Use variants
- Use design tokens
- Support dark mode
- Support RTL
- Add accessibility basics
- Do not create business-specific logic
```

## Expected Output

```text
Reusable UI primitives جاهزة
```

## Definition of Done

```text
Components typed
Variants exist
Dark/RTL considered
No business logic
```

---

# Task 07 — Create Types & Mock Data Foundation

## الهدف

إنشاء أنواع TypeScript وملفات mock data أساسية قبل بناء الشاشات.

## المرحلة

```text
Phase 0 — Data Foundation
```

## الملفات المرجعية

```text
RestoMind_AI_Technical_Architecture_Pack.md
RestoMind_AI_Mock_Data_Specification.md if available
```

## Skills المطلوبة

```text
database-schema-design
restaurant-domain-expert
orders-domain
menu-inventory-domain
finance-cashflow
```

## الملفات المتوقع إنشاؤها

```text
types/restaurant.ts
types/branch.ts
types/user.ts
types/menu.ts
types/order.ts
types/kds.ts
types/dashboard.ts
types/finance.ts
types/campaign.ts
types/ai.ts

data/mock/restaurants.ts
data/mock/branches.ts
data/mock/users.ts
data/mock/products.ts
data/mock/orders.ts
data/mock/dashboard.ts
data/mock/finance.ts
data/mock/campaigns.ts
data/mock/ai.ts
```

## Prompt جاهز

```text
Task 07:
Create TypeScript domain types and mock data foundation.

Use:
- Technical Architecture Pack
- restaurant-domain-expert
- orders-domain
- menu-inventory-domain

Create types for:
- restaurant
- branch
- user
- menu/product
- order
- kds
- dashboard
- finance
- campaign
- ai

Create mock data for:
- demo restaurant
- 3 branches
- users/roles
- products/categories
- orders
- dashboard metrics
- finance summary
- campaigns
- AI recommendations

Rules:
- Keep data realistic for a Saudi/GCC restaurant.
- Do not connect to API yet.
- Do not overbuild post-MVP fields.
```

## Expected Output

```text
Types جاهزة
Mock data واقعية
```

## Definition of Done

```text
Types compile
Mock data imports correctly
No API dependency
```

---

# Phase 1 — Dashboard & Core Components

---

# Task 08 — Build Dashboard Core Components

## الهدف

بناء مكونات الداشبورد الأساسية قبل إنشاء صفحة الداشبورد.

## Skills المطلوبة

```text
dashboard-ui-patterns
charts-data-visualization
restomind-design-system
component-library-builder
```

## المكونات

```text
KpiCard
MetricTrendBadge
ChartCard
InsightCard
AlertCard
ActivityFeed
WidgetCard
```

## Prompt جاهز

```text
Task 08:
Build dashboard core components.

Create:
- KpiCard
- MetricTrendBadge
- ChartCard
- InsightCard
- AlertCard
- ActivityFeed
- WidgetCard

Requirements:
- Use design tokens
- Support loading skeleton
- Support empty state where relevant
- Support dark mode
- Support RTL
- Use mock data only
- Keep components reusable
```

## Definition of Done

```text
Components render independently
No page-specific hardcoding
Can be reused in multiple dashboards
```

---

# Task 09 — Build Owner Dashboard MVP

## الهدف

بناء أول شاشة رئيسية في التطبيق باستخدام mock data.

## Skills المطلوبة

```text
dashboard-ui-patterns
reports-insights
ai-daily-brief
charts-data-visualization
rtl-arabic-ui
```

## الملفات المتوقع إنشاؤها/تعديلها

```text
app/(app)/app/dashboard/page.tsx
components/dashboard/owner-dashboard.tsx
components/dashboard/dashboard-kpi-grid.tsx
components/dashboard/recent-orders-card.tsx
components/dashboard/priority-alerts-card.tsx
components/ai/ai-daily-brief-card.tsx
```

## Prompt جاهز

```text
Task 09:
Build the Owner Dashboard MVP screen.

Use:
- Dashboard components from Task 08
- Mock data from /data/mock
- RestoMind AI design system

Include:
- KPI cards
- Sales/orders chart placeholder
- AI Daily Brief card
- Recent orders table/card
- Priority alerts
- Branch performance mini cards
- Loading state
- Empty state
- Dark mode
- RTL layout

Do not connect real APIs yet.
```

## Definition of Done

```text
Dashboard page works
Uses AppShell
Uses mock data
Looks premium
Supports RTL/dark mode
```

---

# Task 10 — Build DataTable Base Component

## الهدف

إنشاء مكون DataTable قابل لإعادة الاستخدام.

## Skills المطلوبة

```text
data-table-design
component-library-builder
accessibility-checker
frontend-performance
```

## الملفات المتوقع إنشاؤها

```text
components/tables/data-table.tsx
components/tables/table-toolbar.tsx
components/tables/filter-bar.tsx
components/tables/pagination-bar.tsx
components/tables/row-actions-menu.tsx
```

## Prompt جاهز

```text
Task 10:
Build the base DataTable system.

Create:
- DataTable
- TableToolbar
- FilterBar
- PaginationBar
- RowActionsMenu
- StatusBadge support

Requirements:
- TypeScript generic table support
- Search placeholder
- Filters placeholder
- Pagination support
- Empty state
- Loading state
- RTL
- Dark mode
- Accessible table structure

Use mock data only.
```

## Definition of Done

```text
DataTable reusable
Supports loading/empty
Can be used in Orders page
```

---

# Phase 2 — Orders / Menu / KDS MVP

---

# Task 11 — Build Orders Management Page

## الهدف

بناء صفحة إدارة الطلبات باستخدام DataTable وmock data.

## Skills المطلوبة

```text
orders-domain
data-table-design
restomind-design-system
rtl-arabic-ui
```

## الملفات المتوقع إنشاؤها/تعديلها

```text
app/(app)/app/orders/page.tsx
components/orders/orders-page.tsx
components/orders/order-status-badge.tsx
components/orders/order-source-badge.tsx
components/orders/order-mode-badge.tsx
```

## Prompt جاهز

```text
Task 11:
Build the Orders Management MVP page.

Include:
- Page header
- Search
- Status tabs
- Filters
- Orders DataTable
- Order status badges
- Source badges
- Mode badges
- Row actions
- Loading/empty/error states
- Mock data

Rules:
- Use DataTable from Task 10.
- Do not build API yet.
- Support RTL and dark mode.
```

## Definition of Done

```text
Orders list renders
Filters/tabs are present
Mock data realistic
Status badges clear
```

---

# Task 12 — Build Order Details Page

## الهدف

بناء صفحة تفاصيل الطلب.

## Skills المطلوبة

```text
orders-domain
smart-order-desk
restaurant-domain-expert
restomind-design-system
```

## الملفات المتوقع إنشاؤها

```text
app/(app)/app/orders/[id]/page.tsx
components/orders/order-details-page.tsx
components/orders/order-details-panel.tsx
components/orders/order-items-list.tsx
components/orders/order-timeline.tsx
components/orders/payment-summary-card.tsx
```

## Prompt جاهز

```text
Task 12:
Build the Order Details MVP page.

Include:
- Breadcrumb/back button
- Order header
- Status badge
- Customer info
- Order items
- Payment summary
- Fulfillment/mode info
- Order timeline
- Actions placeholder
- Loading/empty/error states

Use mock data.
Do not build real API yet.
```

## Definition of Done

```text
Order details page works with mock id
Clear operational layout
Reusable components
```

---

# Task 13 — Build Product Menu Components

## الهدف

بناء مكونات المنيو والمنتجات التي ستستخدم في Smart Order Desk وMenu page.

## Skills المطلوبة

```text
menu-inventory-domain
smart-order-desk
component-library-builder
restomind-design-system
```

## المكونات

```text
CategoryChipRow
ProductOrderCard
ProductGrid
QuantityStepper
AvailabilityLabel
ModifierTrigger
```

## Prompt جاهز

```text
Task 13:
Build reusable menu/product components.

Create:
- CategoryChipRow
- ProductOrderCard
- ProductGrid
- QuantityStepper
- AvailabilityLabel
- ModifierTrigger

Requirements:
- Used later by Smart Order Desk
- Supports product image, name, price, availability
- Supports inline quantity stepper
- Supports RTL/dark mode
- Use mock product data
```

## Definition of Done

```text
Product cards render
Quantity stepper works locally
Reusable for order desk
```

---

# Task 14 — Build Cart / Order Desk Store

## الهدف

إنشاء state store لإدارة السلة/الطلب الحالي.

## Skills المطلوبة

```text
frontend-state-management
smart-order-desk
orders-domain
forms-validation
```

## الملفات المتوقع إنشاؤها

```text
hooks/use-order-cart.ts أو stores/order-cart-store.ts
types/cart.ts
lib/order/cart-calculations.ts
```

## Prompt جاهز

```text
Task 14:
Build the Smart Order Desk cart state.

Use Zustand or a simple store.

Support:
- add item
- remove item
- update quantity
- add modifiers placeholder
- apply discount/coupon placeholder
- set order mode
- set table/customer placeholder
- calculate subtotal
- calculate total

Rules:
- Keep calculations separated.
- Do not connect API yet.
- Write clear TypeScript types.
```

## Definition of Done

```text
Cart state works
Totals calculate
Functions typed
No UI dependency inside calculations
```

---

# Task 15 — Build Smart Order Desk MVP

## الهدف

بناء شاشة Smart Order Desk الأساسية.

## Skills المطلوبة

```text
smart-order-desk
orders-domain
menu-inventory-domain
responsive-ui-rules
restomind-design-system
```

## الملفات المتوقع إنشاؤها

```text
app/(app)/app/smart-order-desk/page.tsx
components/smart-order-desk/smart-order-desk.tsx
components/smart-order-desk/cart-panel.tsx
components/smart-order-desk/cart-item-row.tsx
components/smart-order-desk/order-mode-toggle.tsx
components/smart-order-desk/payment-summary.tsx
```

## Prompt جاهز

```text
Task 15:
Build the Smart Order Desk MVP.

Include:
- Category chip row
- Product grid
- Product order cards
- Cart / order detail panel
- Dine-in / takeaway / delivery toggle
- Customer/table placeholder
- Coupon placeholder
- Payment summary
- Place order button placeholder

Use:
- Product components from Task 13
- Cart store from Task 14
- Mock products

Do not connect real API.
```

## Definition of Done

```text
Can add/remove/update items
Cart panel updates
Layout works on desktop/tablet
RTL/dark ready
```

---

# Task 16 — Build KDS Core Components

## الهدف

بناء مكونات KDS قبل الشاشة.

## Skills المطلوبة

```text
kds-kitchen-system
orders-domain
dark-mode-design
motion-interaction-system
```

## المكونات

```text
KdsOrderCard
KitchenStationColumn
KitchenTimer
OrderUrgencyBadge
DelayedOrderAlert
ReadyOrderList
```

## Prompt جاهز

```text
Task 16:
Build KDS core components.

Create:
- KdsOrderCard
- KitchenStationColumn
- KitchenTimer
- OrderUrgencyBadge
- DelayedOrderAlert
- ReadyOrderList

Requirements:
- Optimized for kitchen readability
- Strong status visibility
- Dark mode support
- Large tap targets
- Mock data only
```

## Definition of Done

```text
KDS components render
Statuses clear
Dark mode strong
```

---

# Task 17 — Build KDS MVP Page

## الهدف

بناء شاشة المطبخ الأساسية.

## Skills المطلوبة

```text
kds-kitchen-system
orders-domain
realtime-architecture
restaurant-domain-expert
```

## الملفات المتوقع إنشاؤها

```text
app/(app)/app/kds/page.tsx
components/kds/kds-page.tsx
components/kds/kds-board.tsx
```

## Prompt جاهز

```text
Task 17:
Build the KDS / Kitchen Dashboard MVP page.

Include:
- Branch selector placeholder
- New orders
- Preparing orders
- Ready orders
- Delayed orders
- KDS order cards
- Status update buttons
- Mock realtime update placeholder

Do not implement actual realtime yet.
```

## Definition of Done

```text
KDS page usable with mock data
Can visually update status locally or placeholder
Kitchen-friendly UI
```

---

# Phase 3 — Menu / AI / Finance Basic

---

# Task 18 — Build Menu Products Management Page

## الهدف

بناء صفحة إدارة المنتجات والمنيو.

## Skills المطلوبة

```text
menu-inventory-domain
data-table-design
component-library-builder
rtl-arabic-ui
```

## الملفات المتوقع إنشاؤها

```text
app/(app)/app/menu/products/page.tsx
components/menu/products-page.tsx
components/menu/product-status-badge.tsx
components/menu/product-availability-toggle.tsx
```

## Prompt جاهز

```text
Task 18:
Build the Menu Products Management MVP page.

Include:
- Product list/table
- Category filters
- Search
- Availability toggle
- Price column
- Cost placeholder
- Product image thumbnail
- Add product button placeholder
- Empty/loading/error states

Use mock data.
Do not build product form yet unless simple placeholder.
```

## Definition of Done

```text
Products page renders
Availability UI present
Search/filter UI present
```

---

# Task 19 — Build AI Daily Brief MVP

## الهدف

بناء شاشة أو كارت AI Daily Brief باستخدام mock AI data.

## Skills المطلوبة

```text
ai-daily-brief
ai-command-bar
ai-insight-to-action
motion-interaction-system
```

## الملفات المتوقع إنشاؤها

```text
app/(app)/app/ai/page.tsx
components/ai/ai-daily-brief.tsx
components/ai/ai-recommendation-card.tsx
components/ai/ai-command-bar.tsx
components/ai/ai-action-button.tsx
```

## Prompt جاهز

```text
Task 19:
Build the AI Daily Brief MVP.

Include:
- Daily summary
- Sales insight
- Operations risk
- Inventory warning
- Campaign opportunity
- Suggested actions
- Approve / create task buttons
- AI command bar placeholder
- AI generating loading state
- Mock AI output

Rules:
- AI suggestions only.
- No automatic execution.
- Human approval required.
```

## Definition of Done

```text
AI Daily Brief renders
Recommendations clear
Action buttons are placeholders
No real AI integration yet
```

---

# Task 20 — Build Finance Basic Page

## الهدف

بناء أول صفحة Finance بسيطة.

## Skills المطلوبة

```text
finance-cashflow
dashboard-ui-patterns
charts-data-visualization
dark-mode-design
```

## الملفات المتوقع إنشاؤها

```text
app/(app)/app/finance/page.tsx
components/finance/finance-page.tsx
components/finance/finance-summary-card.tsx
components/finance/transaction-list.tsx
components/finance/invoice-summary-card.tsx
components/finance/payout-card.tsx
```

## Prompt جاهز

```text
Task 20:
Build the Finance Basic MVP page.

Include:
- Revenue summary
- Expense summary
- Cashflow card
- Transactions list
- Payout placeholder
- Supplier invoice placeholder
- Basic chart placeholder
- Dark mode polished styling
- Empty/loading/error states

Use mock data only.
Do not implement real payments.
```

## Definition of Done

```text
Finance page renders
Mock financial data appears
Dark mode feels premium
No real payment actions
```

---

# 4. Quality Gate بعد أول 20 مهمة

بعد تنفيذ أول 20 مهمة، يجب أن يكون لدينا:

```text
Next.js project
Design tokens
Theme/dark mode
RTL support
AppShell
Base UI primitives
Mock data
Dashboard MVP
Orders page
Order details
Menu product components
Cart store
Smart Order Desk
KDS components
KDS page
Menu products page
AI Daily Brief
Finance basic page
```

---

# 5. مراجعة إجبارية بعد أول 20 مهمة

استخدم هذا البرومبت:

```text
Review the current RestoMind AI implementation after the first 20 coding tasks.

Check:
1. Product vision alignment
2. MVP scope
3. Design system compliance
4. Component reuse
5. Folder structure
6. RTL support
7. Dark mode support
8. Mock data quality
9. TypeScript quality
10. UI states
11. Accessibility basics
12. Performance risks
13. Technical debt
14. What should be fixed before backend

Return:
- Score out of 10
- Critical issues
- Medium issues
- Quick wins
- Recommended next 10 tasks
```

---

# 6. ما لا يجب فعله خلال أول 20 مهمة

لا تبني:

```text
Real payment integration
Real WhatsApp integration
Full POS system
Full accounting
Full staff payroll
Full inventory procurement
Native mobile app
Advanced AI automation
Advanced forecasting
Full customer storefront
```

---

# 7. ما يجب تأجيله بعد أول 20 مهمة

```text
Supabase real schema
Auth integration
Real API routes
Realtime KDS
Customer ordering storefront
Advanced reports
Campaign automation
Advanced finance
Staff scheduling
```

> يمكن البدء في بعضها بعد انتهاء أول UI/MVP foundation ومراجعتها.

---

# 8. أفضل طريقة تنفيذ

نفذ بالترتيب:

```text
Task 01
Task 02
Task 03
...
Task 20
```

ولا تنتقل لمهمة إلا بعد:

```text
تشغيل المشروع
مراجعة الملفات
اختبار الصفحة أو المكون
تسجيل الملاحظات
```

---

# 9. Prompt عام لتنفيذ أي مهمة من هذا الملف

```text
You are working inside the RestoMind AI repository.

Read:
- RestoMind_AI_Master_Context_Index.md
- RestoMind_AI_Pre_Code_Master_Pack.md
- RestoMind_AI_Technical_Architecture_Pack.md
- RestoMind_AI_AI_Coding_Workflow_Pack.md
- RestoMind_AI_First_20_Coding_Tasks.md
- Relevant skills from .agents/skills/

Now execute:
[Task number and name]

Before coding:
1. Identify relevant skills.
2. Identify files to create/change.
3. Confirm the task is within MVP scope.
4. Explain your plan.

Then implement only this task.

After coding:
1. List files changed.
2. Explain how to test.
3. Mention assumptions.
4. Confirm no unrelated features were added.
```

---

# 10. Summary

هذا الملف يحوّل مرحلة الكود الأولى من عملية عشوائية إلى خطة واضحة.

بعد تنفيذ هذه المهام، سيكون لدينا أساس قوي لبناء:

```text
Backend
Database
Auth
Realtime
Real AI
Integrations
Advanced modules
```

لكن البداية يجب أن تكون:

```text
UI foundation
Design system implementation
Mock data
Core app shell
Main MVP screens
```

وهذا ما تغطيه أول 20 مهمة.
