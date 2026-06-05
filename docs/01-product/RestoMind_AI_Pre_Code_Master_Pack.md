# RestoMind AI — Pre-Code Master Pack  
## ملف القرار الرئيسي قبل توليد الأكواد

---

## 0. الغرض من هذا الملف

هذا الملف هو **المرجع الرئيسي قبل بداية الكود** لمشروع **RestoMind AI**.

يستخدم هذا الملف مع:

```text
Claude Code
Cursor
Codex
OpenCode
GitHub Copilot Agent
أي AI Coding Agent
```

الهدف منه:

```text
توحيد فهم المشروع قبل كتابة أي كود
منع التشتت
تقليل التوكن
منع قرارات عشوائية
تحديد الـ MVP
تحديد الهيكل العام
تحديد قواعد الكود
تحديد طريقة تعامل أدوات AI مع المشروع
```

---

# 1. Product Definition

## 1.1 اسم المنتج

```text
RestoMind AI
```

## 1.2 تعريف المنتج

```text
RestoMind AI هو نظام تشغيل وذكاء ونمو للمطاعم مدعوم بالذكاء الاصطناعي، يربط بين الإدارة، الطلبات، المطبخ، المنيو، المخزون، العملاء، الحملات، التقارير، المالية، والفريق في منصة واحدة.
```

## 1.3 التصنيف

```text
AI-powered Restaurant Operations, Intelligence, Ordering & Growth SaaS
```

## 1.4 وصف مختصر

```text
RestoMind AI helps restaurants manage operations, orders, kitchen workflows, direct ordering, inventory, finance, staff, customer growth, campaigns, and AI insights from one premium SaaS platform.
```

## 1.5 الوعد الأساسي

```text
اجعل المطعم يرى كل شيء بوضوح:
الطلبات، الفروع، المطبخ، المخزون، المبيعات، الربح، الحملات، والعملاء — مع توصيات AI قابلة للتنفيذ.
```

---

# 2. Product Positioning

## 2.1 RestoMind AI ليس

```text
ليس POS فقط
ليس Dashboard فقط
ليس CRM فقط
ليس نظام طلبات فقط
ليس أداة AI عامة
ليس موقع طلب مباشر فقط
```

## 2.2 RestoMind AI هو

```text
Restaurant Intelligence + Operations + Ordering + Growth Ecosystem
```

أي منظومة متكاملة تشمل:

```text
Executive Intelligence
Operational Management
Smart Ordering
Kitchen / KDS Execution
Menu & Inventory
Finance & Cashflow
Staff Scheduling
Campaign Growth
Customer Ordering
AI Insights
```

---

# 3. Product Layers

يجب فهم RestoMind AI على أنه 7 طبقات مترابطة:

---

## Layer 1 — Executive Intelligence

```text
Dashboards
Reports
Forecasting
AI Daily Brief
Scenario Planning
Business Health
Branch Health
```

الغرض:

```text
تمكين المالك والمدير من رؤية الأداء واتخاذ قرارات أسرع.
```

---

## Layer 2 — Operational Management

```text
Orders
Branches
Menu
Products
Inventory
Tasks
Notifications
Customers
Campaigns
```

الغرض:

```text
إدارة التشغيل اليومي للمطعم من مكان واحد.
```

---

## Layer 3 — Smart Ordering / POS-inspired Layer

```text
Smart Order Desk
Product Grid
Cart / Order Detail Panel
Dine-in / Takeaway / Delivery
Modifiers
Voucher
Payment Summary
```

الغرض:

```text
تسجيل وإدارة الطلبات بسرعة ووضوح، خاصة في الكاشير أو الطلبات اليدوية أو طلبات واتساب.
```

---

## Layer 4 — Kitchen / KDS Execution

```text
Kitchen Dashboard
Order Queue
KDS Cards
Stations
Delayed Orders
Ready Orders
Prep Status
```

الغرض:

```text
تحويل الطلبات إلى تنفيذ واضح داخل المطبخ.
```

---

## Layer 5 — Finance & Cashflow

```text
Revenue
Expenses
Payouts
Supplier invoices
Delivery app fees
Ad spend
Cashflow
Refunds
Settlements
```

الغرض:

```text
فهم المال والربح والتكاليف وليس المبيعات فقط.
```

---

## Layer 6 — Growth & Customer Commerce

```text
Campaigns
Offers
Coupons
Direct ordering pages
Customer segments
Reactivation
Upsells
Popular items
```

الغرض:

```text
زيادة الطلبات المباشرة وتحسين الاحتفاظ بالعملاء.
```

---

## Layer 7 — AI Operating Layer

```text
AI Daily Brief
AI Command Bar
AI Campaign Builder
AI Menu Optimizer
AI Report Explainer
AI Insight-to-Action
```

الغرض:

```text
تحويل البيانات إلى قرارات وإجراءات قابلة للتنفيذ.
```

---

# 4. Primary Users

## 4.1 Owner

يريد:

```text
رؤية المبيعات
معرفة الربح
متابعة الفروع
فهم المشاكل
معرفة ماذا يفعل اليوم
```

## 4.2 Admin

يريد:

```text
إدارة الإعدادات
إدارة المستخدمين
إدارة الفروع
إدارة الصلاحيات
```

## 4.3 Branch Manager

يريد:

```text
متابعة طلبات الفرع
متابعة المطبخ
حل التأخير
متابعة المخزون
```

## 4.4 Cashier / Order Agent

يريد:

```text
تسجيل الطلب بسرعة
إضافة منتجات
تعديل الكميات
إرسال الطلب للمطبخ
```

## 4.5 Kitchen Staff

يريد:

```text
رؤية الطلبات الجديدة
معرفة الطلبات المتأخرة
تحديث الحالة
إنهاء الطلبات
```

## 4.6 Marketing Manager

يريد:

```text
إنشاء حملات
معرفة نتائج العروض
استخدام AI للكريتف والرسائل
```

## 4.7 Accountant

يريد:

```text
متابعة الإيرادات
المصروفات
الفواتير
المدفوعات
التقارير المالية
```

## 4.8 Inventory Manager

يريد:

```text
متابعة المخزون
المواد الخام
الهالك
الموردين
الشراء
```

## 4.9 Super Admin

يريد:

```text
إدارة Tenants
الاشتراكات
الاستخدام
الدعم
الفواتير
صحة النظام
```

---

# 5. MVP Scope

## 5.1 هدف الـ MVP

الهدف من النسخة الأولى:

```text
بناء نسخة SaaS قابلة للتجربة والعرض والتطوير، تسمح لمطعم بإعداد حسابه، إدارة الفروع والمنيو، تسجيل الطلبات، رؤية لوحة تحكم، واستخدام AI Brief بسيط.
```

## 5.2 MVP Must-Have

هذه الأشياء يجب أن تكون في النسخة الأولى:

```text
Authentication
Tenant / Restaurant setup
Branches
Users & roles basic
Menu categories
Products
Product modifiers basic
Orders
Order details
Smart Order Desk basic
Basic KDS / kitchen queue
Dashboard basic
Basic reports
AI Daily Brief basic
Notifications basic
Settings basic
Light / dark mode shell
RTL Arabic support
Seed/mock data
```

## 5.3 MVP Should-Have

هذه مهمة، لكنها يمكن أن تأتي بعد أول نسخة قابلة للتشغيل:

```text
Inventory basic
Customers basic
Campaigns basic
Coupons basic
Finance basic
Simple invoice list
AI campaign copy
Data import basic
Widget customization basic
```

## 5.4 Post-MVP

```text
Advanced KDS
Advanced inventory
Supplier management
Purchase orders
Advanced finance
Payout reconciliation
Advanced campaign analytics
Customer segmentation
Loyalty
Staff scheduling
Customer ordering storefront
Advanced AI workspaces
Advanced integrations
```

## 5.5 Not Now

لا تبني هذه الآن في أول مرحلة:

```text
Full POS replacement
Full payroll
Complex accounting
Delivery app deep integrations
White label enterprise
Advanced forecasting
Full mobile app native
AI automation without approval
Marketplace multi-restaurant app
```

---

# 6. Build Phases

---

## Phase 0 — Project Foundation

### الهدف

تجهيز المشروع والكود الأساسي.

### يشمل

```text
Initialize Next.js project
TypeScript
Tailwind
shadcn/ui
Theme provider
RTL setup
Base layout
Design tokens
Folder structure
Basic routing
```

### Done When

```text
المشروع يعمل محليًا
الـ layout الأساسي موجود
الألوان والخطوط الأساسية مفعلة
Light/Dark mode يعمل
RTL مهيأ
```

---

## Phase 1 — SaaS Foundation

### يشمل

```text
Auth
Tenant model
Restaurant model
User model
Basic roles
Settings shell
Onboarding shell
```

### Done When

```text
المستخدم يستطيع إنشاء حساب
إعداد مطعم
الدخول إلى dashboard shell
```

---

## Phase 2 — Restaurant Setup

### يشمل

```text
Branches
Operating hours
Restaurant profile
Basic settings
Team invitation basic
```

### Done When

```text
يمكن إنشاء فرع وإدارته وربطه بالمطعم.
```

---

## Phase 3 — Menu Foundation

### يشمل

```text
Categories
Products
Prices
Images
Availability
Modifiers basic
```

### Done When

```text
يمكن إنشاء منيو بسيط واستخدامه في الطلبات.
```

---

## Phase 4 — Orders Foundation

### يشمل

```text
Orders list
Order details
Create order
Smart Order Desk basic
Cart panel
Order status lifecycle
```

### Done When

```text
يمكن إنشاء طلب ومتابعة حالته.
```

---

## Phase 5 — KDS Basic

### يشمل

```text
Kitchen queue
Order cards
Preparing / Ready states
Delayed indicator
Branch filter
```

### Done When

```text
المطبخ يستطيع رؤية الطلبات وتحديث حالتها.
```

---

## Phase 6 — Dashboard & Reports Basic

### يشمل

```text
Main dashboard
Sales KPI
Orders KPI
Branch status
Recent orders
Basic charts
Basic report pages
```

### Done When

```text
المالك يرى ملخص الأداء الأساسي.
```

---

## Phase 7 — AI Daily Brief Basic

### يشمل

```text
AI Brief card
Sales summary
Operational risks
Suggested actions
Mock AI output first
Later real AI integration
```

### Done When

```text
تظهر توصيات يومية مفيدة حتى لو ببيانات mock في البداية.
```

---

## Phase 8 — Finance Basic

### يشمل

```text
Revenue summary
Expenses placeholder
Payment methods
Basic transactions
Supplier invoice placeholder
```

### Done When

```text
يوجد تصور أولي للمالية والربح.
```

---

## Phase 9 — Campaign Basic

### يشمل

```text
Campaign list
Campaign details
Create campaign basic
Offer/coupon basic
AI copy suggestion basic
```

### Done When

```text
يمكن إنشاء حملة بسيطة ومتابعة حالتها.
```

---

## Phase 10 — Polish & QA

### يشمل

```text
Empty states
Loading states
Error states
Responsive checks
RTL checks
Dark mode checks
Basic tests
Performance pass
```

### Done When

```text
النسخة الأولى قابلة للعرض للمستثمر أو المطور أو العميل التجريبي.
```

---

# 7. Recommended Tech Stack

## 7.1 Frontend

```text
Next.js App Router
React
TypeScript
Tailwind CSS
shadcn/ui
Lucide Icons
```

## 7.2 Styling

```text
Tailwind CSS
CSS variables
Design tokens
Light/Dark mode
RTL support
```

## 7.3 Forms

```text
React Hook Form
Zod
```

## 7.4 Tables

```text
TanStack Table
```

## 7.5 Charts

```text
Recharts initially
ECharts later if needed for advanced heatmaps/radar
```

## 7.6 State Management

```text
React Query / TanStack Query for server state
Zustand for UI state and cart/order state
React Hook Form for form state
```

## 7.7 Backend

Preferred options:

```text
Option A:
Next.js API routes / Route Handlers + Supabase

Option B:
Next.js + Prisma + PostgreSQL

Option C:
Separate backend later if needed
```

## 7.8 Database

```text
PostgreSQL
Supabase recommended for MVP speed
```

## 7.9 Auth

```text
Supabase Auth recommended
```

## 7.10 Realtime

```text
Supabase Realtime for MVP
WebSockets/SSE later if needed
```

## 7.11 Storage

```text
Supabase Storage
or S3-compatible storage
```

## 7.12 AI

```text
Start with mocked AI outputs
Then integrate OpenAI / Claude through an AI service layer
Never call AI directly from random UI components
```

## 7.13 Deployment

```text
Vercel
Supabase
```

---

# 8. Suggested Project Folder Structure

```text
restomind-ai/
  app/
    (public)/
      page.tsx
      pricing/
      demo/
    (auth)/
      login/
      register/
      forgot-password/
    (app)/
      app/
        dashboard/
        orders/
        orders/[id]/
        smart-order-desk/
        kds/
        menu/
        menu/products/[id]/
        inventory/
        customers/
        campaigns/
        reports/
        finance/
        staff/
        ai/
        notifications/
        settings/
    (admin)/
      admin/
        tenants/
        billing/
        support/

  components/
    ui/
    layout/
    app-shell/
    navigation/
    dashboard/
    orders/
    smart-order-desk/
    kds/
    menu/
    inventory/
    customers/
    campaigns/
    reports/
    finance/
    staff/
    ai/
    forms/
    tables/
    charts/
    feedback/
    modals/
    empty-states/

  lib/
    api/
    auth/
    db/
    permissions/
    validations/
    utils/
    dates/
    money/
    ai/
    constants/

  hooks/
    use-theme.ts
    use-rtl.ts
    use-cart.ts
    use-filters.ts
    use-permissions.ts

  types/
    auth.ts
    restaurant.ts
    branch.ts
    menu.ts
    order.ts
    kds.ts
    finance.ts
    campaign.ts
    ai.ts

  data/
    mock/
      restaurants.ts
      branches.ts
      users.ts
      products.ts
      orders.ts
      dashboard.ts
      campaigns.ts
      finance.ts

  styles/
    globals.css
    tokens.css

  docs/
    product/
    architecture/
    design-system/
    api/
    prompts/

  .agents/
    skills/

  public/
    assets/
      logos/
      images/
      icons/
```

---

# 9. Naming Rules

## 9.1 Files

```text
kebab-case
```

Examples:

```text
order-details-panel.tsx
smart-order-desk.tsx
kds-order-card.tsx
finance-summary-card.tsx
```

## 9.2 Components

```text
PascalCase
```

Examples:

```text
OrderDetailsPanel
SmartOrderDesk
KdsOrderCard
FinanceSummaryCard
```

## 9.3 Hooks

```text
useSomething
```

Examples:

```text
useOrderCart
useBranchFilter
useUserPermissions
```

## 9.4 Types

```text
PascalCase
```

Examples:

```text
Order
OrderStatus
RestaurantBranch
CampaignMetric
```

## 9.5 Constants

```text
UPPER_SNAKE_CASE
```

Examples:

```text
ORDER_STATUSES
DEFAULT_BRANCH_ID
SUPPORTED_LOCALES
```

---

# 10. Design System Rules

## 10.1 Always use the design system

لا تستخدم ألوان عشوائية.

```text
Do not hardcode random hex colors in components.
Use tokens and Tailwind theme values.
```

## 10.2 Required UI Modes

كل UI يجب أن يدعم:

```text
Light mode
Dark mode
Arabic RTL
English LTR
Desktop
Tablet
Mobile where relevant
```

## 10.3 Visual Personality

```text
Premium
Calm
Operational
Trustworthy
AI-powered
Restaurant-focused
Investor-grade
```

## 10.4 Contextual Accent Rules

```text
Deep Teal / Emerald:
Core identity, primary actions, growth, trust.

Orange / Coral:
Ordering, urgency, promotions, food-commerce actions.

Dark Navy / Graphite:
Finance, invoices, executive views, KDS dark mode.

Fresh Green:
Prep, inventory freshness, sustainability, healthy states.

Purple / Blue:
AI, analytics, advanced insights.
```

---

# 11. Coding Rules

## 11.1 General Rules

```text
Always use TypeScript.
Always create reusable components.
Do not create duplicate components.
Do not build huge files.
Do not hardcode data where mock data files should be used.
Do not ignore loading, empty, and error states.
Do not skip accessibility.
Do not ignore RTL.
Do not ignore dark mode.
Do not mix backend logic inside UI components.
```

---

## 11.2 Component Rules

Each component should define:

```text
purpose
props
variants
states
responsive behavior
dark mode behavior
RTL notes
```

Avoid:

```text
one-off components
inline repeated markup
random spacing
random colors
deeply nested unreadable JSX
```

---

## 11.3 API Rules

```text
Validate inputs.
Return predictable errors.
Use pagination for lists.
Use filtering and sorting where needed.
Enforce permissions.
Scope by tenant and branch.
Never trust client-side permissions only.
```

---

## 11.4 Database Rules

```text
Every tenant-owned entity must include tenant_id or restaurant_id.
Branch-specific data should include branch_id.
Use indexes on common filters.
Use enums for key statuses.
Use created_at and updated_at.
Use audit logs for sensitive actions.
```

---

## 11.5 AI Rules

```text
AI can suggest.
Human approves.
System executes.
Decision is logged.
```

AI must not automatically:

```text
send mass WhatsApp messages
launch campaigns
change prices
delete data
refund payments
change permissions
export sensitive data
```

without explicit approval.

---

# 12. AI Agent Operating Rules

أي AI Coding Agent يعمل على المشروع يجب أن يلتزم بالآتي:

## 12.1 Before Coding

```text
Read this Pre-Code Master Pack.
Identify relevant skills.
Identify affected files.
Explain the implementation plan.
Do not code before understanding scope.
```

## 12.2 During Coding

```text
Keep changes minimal.
Use existing components when available.
Create reusable components.
Follow folder structure.
Do not invent architecture.
Do not remove unrelated code.
```

## 12.3 After Coding

Must report:

```text
Files changed
Components created
APIs created
Assumptions made
How to test
What remains
```

---

# 13. Required Skills to Use

For every major task, use relevant Skills from:

```text
.agents/skills/
```

## Recommended default skills

```text
restomind-product-vision
restomind-design-system
restaurant-domain-expert
rtl-arabic-ui
component-library-builder
frontend-screen-builder
backend-architecture
database-schema-design
auth-rbac-permissions
ai-output-quality-review
```

## Example usage

```text
Use these skills:
- restomind-product-vision
- restomind-design-system
- rtl-arabic-ui
- dashboard-ui-patterns

Now build the Owner Dashboard MVP.
```

---

# 14. Required Reference Files

Before major implementation, attach or reference:

```text
RestoMind_AI_Visual_Identity_Design_Direction_COMPLETE_10_10.md
RestoMind_AI_Agent_Skills_Installation_Guide.md
RestoMind_AI_Pre_Code_Master_Pack.md
RestoMind_AI_Technical_Architecture_Pack.md
RestoMind_AI_AI_Coding_Workflow_Pack.md
```

Once available.

---

# 15. What to Build First

The first implementation sequence should be:

```text
1. Initialize project
2. Install dependencies
3. Configure Tailwind and design tokens
4. Configure RTL and theme provider
5. Build base AppShell
6. Build Sidebar and Topbar
7. Build UI primitives
8. Build mock data
9. Build Dashboard MVP
10. Build Menu MVP
11. Build Orders MVP
12. Build Smart Order Desk basic
13. Build KDS basic
14. Build AI Daily Brief mock
```

---

# 16. First Code Generation Plan

## Task 1 — Initialize Project

```text
Create Next.js App Router TypeScript project
Tailwind
shadcn/ui
Lucide icons
Basic folder structure
```

## Task 2 — Design Tokens

```text
Implement colors, radius, spacing, shadows, typography variables.
```

## Task 3 — App Shell

```text
Sidebar
Topbar
Theme toggle
RTL support
Main content area
```

## Task 4 — UI Primitives

```text
Button
Card
Badge
Input
Select
Tabs
Dropdown
Modal
Drawer
Skeleton
EmptyState
```

## Task 5 — Mock Data

```text
Demo restaurant
Branches
Products
Orders
Users
Dashboard metrics
```

## Task 6 — Dashboard MVP

```text
KPI cards
Chart placeholder
Recent orders
AI insight card
Alerts
```

---

# 17. Definition of Done for MVP UI

A screen is not done unless it has:

```text
desktop layout
tablet consideration if relevant
mobile consideration if relevant
RTL support
dark mode
loading state
empty state
error state
accessibility basics
reusable components
mock data separation
clean TypeScript types
```

---

# 18. Definition of Done for Backend/API

An API/module is not done unless it has:

```text
validated input
typed response
permissions check
tenant/branch scope
error handling
pagination/filtering if list
audit log if sensitive
tests or test notes
```

---

# 19. MVP Demo Data

Use a demo restaurant:

```text
Restaurant: Smoke House
Market: Saudi Arabia
Branches:
- Riyadh
- Jeddah
- Dammam
```

Product categories:

```text
Burgers
Grilled Meals
Drinks
Desserts
Combos
```

Order channels:

```text
Dine-in
Takeaway
Delivery
WhatsApp
Direct Ordering
Delivery Apps
```

Campaigns:

```text
Weekend Combo
Direct Ordering Push
Inactive Customer Reactivation
New Branch Launch
```

AI Insights examples:

```text
فرع جدة لديه ارتفاع في الطلبات المتأخرة بنسبة 18%.
منتج Smoke Combo أعلى منتج ربحًا هذا الأسبوع.
طلبات واتساب ارتفعت، لكن التحويل أقل من صفحة الطلب المباشر.
المخزون الحالي من البطاطس يكفي 6 ساعات فقط.
```

---

# 20. Important Product Boundaries

## 20.1 Do not overbuild POS now

Smart Order Desk is enough for MVP.

## 20.2 Do not build full accounting now

Finance summary is enough for MVP.

## 20.3 Do not build full AI automation now

AI suggestions and mock brief are enough first.

## 20.4 Do not build native mobile app now

Responsive web is enough.

## 20.5 Do not build all integrations now

Use integration placeholders and connection states.

---

# 21. AI Prompt to Start Coding Later

When ready to code, use:

```text
You are inside the RestoMind AI repository.

Read these files first:
1. RestoMind_AI_Pre_Code_Master_Pack.md
2. RestoMind_AI_Technical_Architecture_Pack.md
3. RestoMind_AI_AI_Coding_Workflow_Pack.md
4. RestoMind_AI_Visual_Identity_Design_Direction_COMPLETE_10_10.md
5. .agents/skills/

Before coding:
- identify relevant skills
- identify the target phase
- explain your implementation plan
- list files to create/change

Start with Phase 0:
Initialize the project foundation, folder structure, design tokens, theme provider, RTL support, and base AppShell.

Do not build business features yet.
```

---

# 22. Final Pre-Code Rule

```text
No random code.
No random design.
No random architecture.
No random scope.
```

Every implementation must connect to:

```text
Product vision
MVP phase
Design system
Technical architecture
Skills
```

---

# 23. Summary

This file defines the master build rules for RestoMind AI before code generation.

It should be used as the first reference for any AI coding agent.

Next files required:

```text
RestoMind_AI_Technical_Architecture_Pack.md
RestoMind_AI_AI_Coding_Workflow_Pack.md
```
