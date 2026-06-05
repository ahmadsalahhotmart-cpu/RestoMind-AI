# RestoMind AI — AI Coding Workflow Pack  
## ملف تشغيل أدوات الذكاء الاصطناعي لتوليد الأكواد

---

## 0. الهدف من هذا الملف

هذا الملف هو دليل التشغيل اليومي لاستخدام أدوات الذكاء الاصطناعي في بناء **RestoMind AI**.

يستخدم مع:

```text
Claude Code
Cursor
Codex
OpenCode
Windsurf
GitHub Copilot Agent
أي AI Coding Agent
```

الغرض منه:

```text
توحيد طريقة العمل
تقليل التوكن
منع التشتت
منع الهلوسة
إجبار أدوات AI على استخدام الملفات والـ Skills الصحيحة
إخراج كود أقوى وأقرب للهوية والمعمارية
```

---

# 1. قاعدة العمل الأساسية

قبل أي مهمة كود، لا نبدأ بـ:

```text
اعمل كذا
```

بل نبدأ دائمًا بـ:

```text
اقرأ الملفات المرجعية
حدد الـ Skills المناسبة
اشرح الخطة
ثم نفذ
```

## القاعدة الذهبية

```text
Context → Plan → Implement → Review → Test → Summarize
```

---

# 2. الملفات المرجعية الأساسية

قبل أي مهمة كبيرة، يجب أن تكون هذه الملفات متاحة للأداة:

```text
RestoMind_AI_Pre_Code_Master_Pack.md
RestoMind_AI_Technical_Architecture_Pack.md
RestoMind_AI_AI_Coding_Workflow_Pack.md
RestoMind_AI_Visual_Identity_Design_Direction_COMPLETE_10_10.md
RestoMind_AI_Agent_Skills_Installation_Guide.md
```

ومجلد:

```text
.agents/skills/
```

---

# 3. كيف نبدأ أي جلسة Coding Agent؟

استخدم هذا البرومبت في بداية أي Session جديدة:

```text
You are working inside the RestoMind AI repository.

Before doing any coding:
1. Read the project reference files:
   - RestoMind_AI_Pre_Code_Master_Pack.md
   - RestoMind_AI_Technical_Architecture_Pack.md
   - RestoMind_AI_AI_Coding_Workflow_Pack.md
   - RestoMind_AI_Visual_Identity_Design_Direction_COMPLETE_10_10.md
2. Inspect .agents/skills and identify relevant skills.
3. Summarize your understanding of the current task.
4. List which files you plan to create or modify.
5. Wait for confirmation before making large architectural changes.

Always follow:
- TypeScript
- Next.js App Router
- Tailwind design tokens
- RestoMind AI design system
- Arabic RTL readiness
- Light/Dark mode readiness
- Multi-tenant SaaS rules
- MVP scope only
```

---

# 4. طريقة اختيار الـ Skills حسب المهمة

## 4.1 أي مهمة عامة في المشروع

استخدم دائمًا:

```text
restomind-product-vision
restomind-design-system
restaurant-domain-expert
ai-output-quality-review
```

---

## 4.2 مهمة تصميم أو Frontend Screen

استخدم:

```text
restomind-product-vision
restomind-design-system
premium-saas-ui
rtl-arabic-ui
responsive-ui-rules
component-library-builder
frontend-screen-builder
```

لو الشاشة Dashboard:

```text
dashboard-ui-patterns
charts-data-visualization
data-table-design
```

لو الشاشة Orders / POS:

```text
smart-order-desk
orders-domain
menu-inventory-domain
```

لو الشاشة KDS:

```text
kds-kitchen-system
orders-domain
realtime-architecture
```

لو الشاشة Finance:

```text
finance-cashflow
dark-mode-design
charts-data-visualization
```

لو الشاشة AI:

```text
ai-command-bar
ai-daily-brief
ai-insight-to-action
motion-interaction-system
```

---

## 4.3 مهمة Backend / Database

استخدم:

```text
backend-architecture
database-schema-design
multi-tenant-saas
auth-rbac-permissions
api-design-rest
audit-logs-events
backend-testing
```

لو Supabase:

```text
supabase-postgres-best-practices
```

لو Prisma:

```text
prisma-schema-review
```

---

## 4.4 مهمة مراجعة كود

استخدم:

```text
ai-output-quality-review
code-quality-review
accessibility-checker
frontend-performance
frontend-error-handling
security-review
```

---

# 5. Workflow عام لكل مهمة

## Step 1 — Define Task

اكتب المهمة بدقة:

```text
Build the MVP Dashboard screen using mock data.
```

أو:

```text
Create the database schema for MVP orders and products.
```

---

## Step 2 — Attach Context

أرفق أو اطلب من الأداة قراءة:

```text
Pre-Code Master Pack
Technical Architecture Pack
Visual Identity Design Direction
Relevant Screen MD
Relevant Skills
```

---

## Step 3 — Force Planning First

لا تسمح للأداة تبدأ كود فورًا.

استخدم:

```text
Before coding, give me:
1. Relevant skills
2. Files to create/change
3. Implementation plan
4. Risks or assumptions
5. Confirmation that the task is within MVP scope
```

---

## Step 4 — Implement in Small Chunks

لا تطلب تنفيذ كبير جدًا مرة واحدة.

قسّم:

```text
1. Create types
2. Create mock data
3. Create components
4. Create screen
5. Add states
6. Review
```

---

## Step 5 — Review Output

بعد التنفيذ اطلب:

```text
Review your own changes against:
- design system
- architecture
- RTL
- dark mode
- accessibility
- MVP scope
- code quality
```

---

## Step 6 — Test

اطلب:

```text
Tell me how to test this locally.
List commands to run.
List pages to open.
List expected results.
```

---

# 6. Prompt Library — Project Setup

## 6.1 Initialize Project

```text
You are inside the RestoMind AI repository.

Use these references:
- RestoMind_AI_Pre_Code_Master_Pack.md
- RestoMind_AI_Technical_Architecture_Pack.md
- .agents/skills/restomind-product-vision
- .agents/skills/restomind-design-system
- .agents/skills/nextjs-app-router-best-practices

Task:
Initialize the project foundation for RestoMind AI.

Requirements:
- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui-ready structure
- Lucide icons
- folder structure from the Technical Architecture Pack
- app shells placeholders
- docs folder
- .agents/skills preserved

Do not build business features yet.

Before coding:
1. Inspect current repo.
2. Explain what exists.
3. Explain what you will create.
4. Then implement.
```

---

## 6.2 Setup Design Tokens

```text
Use:
- restomind-design-system
- tailwind-design-tokens
- dark-mode-design
- rtl-arabic-ui

Task:
Implement the RestoMind AI design tokens.

Create:
- Tailwind theme tokens
- CSS variables
- light mode colors
- dark mode colors
- radius tokens
- shadow tokens
- motion duration tokens
- chart color tokens
- status color tokens

Rules:
- Do not hardcode random colors in components.
- Use semantic token names.
- Support RTL and dark mode.
- Add a small token demo component if useful.
```

---

## 6.3 Build App Shell

```text
Use:
- restomind-design-system
- premium-saas-ui
- rtl-arabic-ui
- responsive-ui-rules
- motion-interaction-system

Task:
Build the base AppShell for RestoMind AI.

Components:
- AppShell
- Sidebar
- CollapsedSidebar support
- Topbar
- Branch selector placeholder
- Search / AI prompt placeholder
- Notification icon
- User menu
- Theme toggle
- Main content area

Requirements:
- Light/Dark mode
- RTL-ready
- Desktop-first
- Tablet collapsed sidebar support
- Mobile bottom nav placeholder
- Use design tokens
```

---

# 7. Prompt Library — Frontend Screens

## 7.1 Dashboard MVP

```text
Use:
- restomind-product-vision
- restomind-design-system
- dashboard-ui-patterns
- charts-data-visualization
- ai-daily-brief
- rtl-arabic-ui

Task:
Build the Owner Dashboard MVP screen.

Include:
- KPI cards
- Sales/orders chart placeholder
- AI Daily Brief card
- Recent orders table
- Priority alerts
- Branch performance mini cards
- Loading state
- Empty state
- Dark mode
- RTL layout

Use mock data from /data/mock.
Do not connect real APIs yet.
```

---

## 7.2 Orders Page MVP

```text
Use:
- orders-domain
- data-table-design
- restomind-design-system
- rtl-arabic-ui

Task:
Build the Orders Management MVP page.

Include:
- Page header
- Search
- Status tabs
- Filters
- Orders table
- Order status badges
- Source/mode badges
- Row actions
- Loading/empty/error states
- Mock data

Do not build full backend yet.
```

---

## 7.3 Smart Order Desk MVP

```text
Use:
- smart-order-desk
- orders-domain
- menu-inventory-domain
- restomind-design-system
- responsive-ui-rules

Task:
Build the Smart Order Desk MVP.

Include:
- Category chip row
- Product grid
- Product order cards
- Inline quantity stepper
- Cart / order detail panel
- Dine-in / takeaway / delivery toggle
- Customer/table placeholder
- Coupon placeholder
- Payment summary
- Place order button

Use Zustand or local store for cart state.
Use mock products.
```

---

## 7.4 KDS MVP

```text
Use:
- kds-kitchen-system
- orders-domain
- realtime-architecture
- dark-mode-design
- restomind-design-system

Task:
Build the KDS / Kitchen Dashboard MVP.

Include:
- Branch selector
- Order queue columns
- KDS order cards
- New / preparing / ready / delayed sections
- Timers
- Status update buttons
- Dark mode optimized layout
- Mock realtime update placeholder
```

---

## 7.5 Menu Products Page

```text
Use:
- menu-inventory-domain
- data-table-design
- component-library-builder
- rtl-arabic-ui

Task:
Build the Menu Products Management page.

Include:
- Category filters
- Product table or grid toggle
- Availability toggles
- Price/cost columns
- Status badges
- Add product button
- Product image thumbnail
- Empty state
```

---

## 7.6 Finance Dashboard Basic

```text
Use:
- finance-cashflow
- dashboard-ui-patterns
- charts-data-visualization
- dark-mode-design

Task:
Build the Finance Dashboard Basic.

Include:
- Revenue summary
- Expenses summary
- Cashflow card
- Transactions list
- Payout card placeholder
- Supplier invoices placeholder
- Dark mode polished view
```

---

## 7.7 AI Daily Brief Screen

```text
Use:
- ai-daily-brief
- ai-command-bar
- ai-insight-to-action
- motion-interaction-system

Task:
Build the AI Daily Brief MVP.

Include:
- Daily summary
- Sales insight
- Operations risk
- Inventory warning
- Campaign opportunity
- Suggested actions
- Approve/create task buttons
- AI loading state
- Mock AI output
```

---

# 8. Prompt Library — Backend / Database

## 8.1 Create MVP Database Schema

```text
Use:
- database-schema-design
- multi-tenant-saas
- auth-rbac-permissions
- orders-domain
- menu-inventory-domain

Task:
Create the MVP database schema.

Include only:
- tenants
- restaurants
- branches
- users
- roles
- permissions
- categories
- products
- product_variants
- modifier_groups
- modifiers
- orders
- order_items
- order_item_modifiers
- payments
- kitchen_stations
- kitchen_order_items
- notifications
- tasks
- ai_recommendations
- audit_logs

Requirements:
- tenant isolation
- branch scope
- indexes
- timestamps
- status enums
- no post-MVP tables unless necessary
```

---

## 8.2 Create API Route Skeletons

```text
Use:
- api-design-rest
- backend-architecture
- auth-rbac-permissions
- multi-tenant-saas

Task:
Create API route skeletons for MVP modules:
- branches
- products
- orders
- kds
- dashboard
- ai/daily-brief

Each route must include:
- method
- validation placeholder
- permission placeholder
- typed response
- error handling
Do not connect complex business logic yet.
```

---

## 8.3 Implement Orders Service

```text
Use:
- orders-domain
- backend-architecture
- audit-logs-events
- auth-rbac-permissions

Task:
Implement Orders service for MVP.

Support:
- create order
- list orders
- get order details
- update order status
- cancel order

Rules:
- enforce tenant and branch scope
- log status changes
- validate status transitions
- no refunds yet unless basic placeholder
```

---

# 9. Prompt Library — Review & Refactor

## 9.1 Full Screen Review

```text
Review the current screen against:
- RestoMind AI design system
- RTL Arabic readiness
- dark mode
- accessibility
- responsive behavior
- component reuse
- MVP scope
- loading/empty/error states

Return:
1. Score out of 10
2. Issues
3. Recommended improvements
4. Files to change
5. Apply fixes only after confirmation
```

---

## 9.2 Code Quality Review

```text
Use:
- ai-output-quality-review
- frontend-performance
- accessibility-checker
- code-quality-review

Review the changed code.

Check:
- TypeScript quality
- component structure
- duplication
- naming
- props
- state management
- performance
- accessibility
- dark mode
- RTL
- design token usage
- testability

Do not rewrite everything. Suggest targeted improvements.
```

---

## 9.3 Architecture Review

```text
Use:
- backend-architecture
- database-schema-design
- multi-tenant-saas
- auth-rbac-permissions

Review the architecture changes.

Check:
- tenant isolation
- module boundaries
- API design
- database relations
- permissions
- future scalability
- MVP scope

Return risks and fixes.
```

---

# 10. Prompt Library — Bug Fixes

## 10.1 Fix Bug Safely

```text
There is a bug in [describe bug].

Before changing code:
1. Locate likely files.
2. Explain the root cause.
3. Propose the smallest safe fix.
4. Apply only targeted changes.
5. Explain how to test.

Do not refactor unrelated code.
```

---

## 10.2 Fix UI Bug

```text
Fix this UI issue:
[describe issue]

Rules:
- preserve design system
- preserve RTL
- preserve dark mode
- do not change layout globally unless needed
- test responsive behavior
```

---

## 10.3 Fix API Bug

```text
Fix this API issue:
[describe issue]

Rules:
- preserve validation
- preserve permissions
- preserve tenant scope
- handle errors predictably
- do not break response contract
```

---

# 11. Prompt Library — Adding Tests

## 11.1 Add Component Tests

```text
Add tests for [component/screen].

Cover:
- default render
- loading state
- empty state
- error state
- key interactions
- RTL if relevant
- dark mode if practical

Do not over-test implementation details.
```

---

## 11.2 Add API Tests

```text
Add tests for [API/module].

Cover:
- valid request
- invalid input
- permission denied
- tenant isolation
- not found
- success response
```

---

# 12. AI Output Review Checklist

Before accepting any AI-generated output, check:

## 12.1 Product Alignment

```text
Does it match RestoMind AI vision?
Is it restaurant-specific?
Is it within MVP scope?
Does it avoid generic SaaS assumptions?
```

## 12.2 Design Alignment

```text
Uses design system?
Supports dark mode?
Supports RTL?
Uses proper spacing and hierarchy?
Uses reusable components?
```

## 12.3 Technical Quality

```text
TypeScript clean?
No random hardcoding?
No huge files?
No duplicate components?
Good naming?
Clear state management?
```

## 12.4 Security

```text
Server-side permissions?
Tenant isolation?
Branch scope?
No exposed secrets?
Sensitive actions protected?
```

## 12.5 UX Completeness

```text
Loading state?
Empty state?
Error state?
Success state?
Disabled state?
Permission denied state?
```

---

# 13. Anti-Hallucination Rules

AI agent must not:

```text
Invent unavailable libraries.
Invent APIs that do not exist.
Claim tests passed without running them.
Claim files exist without checking.
Change architecture without confirmation.
Remove code unrelated to task.
Ignore reference files.
Ignore MVP scope.
```

If unsure, agent must say:

```text
I need to inspect the repo / file before changing this.
```

---

# 14. File Change Reporting Format

After every coding task, AI must respond with:

```text
## Summary
What was done.

## Files Changed
- path/file.tsx — what changed
- path/file.ts — what changed

## How to Test
Commands and pages to open.

## Notes
Assumptions, limitations, follow-up work.

## Scope Check
Confirm whether changes stayed within MVP scope.
```

---

# 15. Commit Message Format

Use:

```text
type(scope): short description
```

Examples:

```text
feat(dashboard): add owner dashboard MVP
feat(orders): add order status badges
fix(kds): correct delayed order timer
refactor(ui): extract reusable KPI card
docs(skills): add local agent skills
```

Allowed types:

```text
feat
fix
refactor
docs
test
chore
style
perf
security
```

---

# 16. Branching Strategy

## Recommended

```text
main
develop
feature/[feature-name]
fix/[bug-name]
docs/[doc-name]
```

## Examples

```text
feature/app-shell
feature/dashboard-mvp
feature/smart-order-desk
feature/kds-basic
docs/pre-code-pack
```

---

# 17. Daily AI Development Workflow

## Start of day

```text
1. Choose the phase.
2. Choose the task.
3. Identify relevant files.
4. Identify relevant skills.
5. Ask AI for plan.
6. Approve plan.
7. Implement small chunk.
8. Review.
9. Test.
10. Commit.
```

## End of task

```text
1. Ask AI to summarize.
2. Ask AI to review.
3. Run tests/build.
4. Fix issues.
5. Update docs if needed.
```

---

# 18. Recommended Task Size

Good task:

```text
Build KpiCard component.
```

```text
Build Orders table with mock data.
```

```text
Create products mock data.
```

Bad task:

```text
Build the whole app.
```

```text
Create all dashboards, backend, database, AI, and auth.
```

Rule:

```text
One task = one clear output.
```

---

# 19. Context Budget Rules

To reduce tokens:

## For frontend screen

Attach only:

```text
Pre-Code Master Pack
Technical Architecture Pack relevant section
Visual Identity file
Relevant Screen MD
Relevant Skills
```

## For backend

Attach only:

```text
Technical Architecture Pack
Database/API section
Relevant Skills
```

## For review

Attach only:

```text
Changed files
Relevant design/architecture section
Review checklist
```

Do not attach all files every time unless starting a new major session.

---

# 20. First 20 Tasks Roadmap for Coding

## Task 01

```text
Initialize Next.js project and folder structure.
```

## Task 02

```text
Install Tailwind, shadcn/ui, Lucide, TanStack Query, Zustand, React Hook Form, Zod, Recharts.
```

## Task 03

```text
Implement design tokens and theme provider.
```

## Task 04

```text
Implement RTL provider and layout direction support.
```

## Task 05

```text
Build AppShell, Sidebar, Topbar.
```

## Task 06

```text
Build UI primitives wrappers.
```

## Task 07

```text
Create mock data types and seed files.
```

## Task 08

```text
Build KPI Card, Chart Card, Insight Card.
```

## Task 09

```text
Build Owner Dashboard MVP.
```

## Task 10

```text
Build DataTable base component.
```

## Task 11

```text
Build Orders Management page.
```

## Task 12

```text
Build ProductOrderCard and CategoryChipRow.
```

## Task 13

```text
Build CartPanel and order desk store.
```

## Task 14

```text
Build Smart Order Desk MVP.
```

## Task 15

```text
Build KDS order card.
```

## Task 16

```text
Build KDS MVP.
```

## Task 17

```text
Build Menu Products page.
```

## Task 18

```text
Build AI Daily Brief mock.
```

## Task 19

```text
Build Finance Basic page.
```

## Task 20

```text
Run design, RTL, dark mode, and responsive review.
```

---

# 21. Prompt for Task 01

```text
You are inside the RestoMind AI repository.

Use:
- RestoMind_AI_Pre_Code_Master_Pack.md
- RestoMind_AI_Technical_Architecture_Pack.md
- RestoMind_AI_AI_Coding_Workflow_Pack.md
- .agents/skills/restomind-product-vision
- .agents/skills/nextjs-app-router-best-practices
- .agents/skills/restomind-design-system

Task 01:
Initialize the Next.js project and folder structure.

Before coding:
1. Inspect the current repo.
2. Tell me what already exists.
3. Propose the exact file/folder changes.
4. Wait for confirmation if the repo is not empty.

After coding:
1. List files created.
2. Explain how to run locally.
3. Confirm no business features were built yet.
```

---

# 22. Prompt for Task 02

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

Rules:
- Do not build screens yet.
- Configure only what is needed.
- Preserve existing project structure.
- Report install commands used.
```

---

# 23. Prompt for Task 03

```text
Task 03:
Implement RestoMind AI design tokens and theme provider.

Use:
- restomind-design-system
- tailwind-design-tokens
- dark-mode-design
- rtl-arabic-ui

Create:
- CSS variables
- Tailwind token mapping
- Theme provider
- Light/dark mode support
- Base typography
- Status colors
- Chart colors

Do not build business screens yet.
```

---

# 24. Prompt for Task 04

```text
Task 04:
Implement Arabic RTL and English LTR support.

Use:
- rtl-arabic-ui
- responsive-ui-rules

Create:
- direction provider
- locale/direction utility
- base html dir handling
- RTL-safe layout helpers
- demo page or test component if needed

Ensure:
- sidebar and topbar handle RTL
- spacing and icons are direction-aware
```

---

# 25. Prompt for Task 05

```text
Task 05:
Build the base AppShell.

Use:
- restomind-design-system
- premium-saas-ui
- motion-interaction-system
- responsive-ui-rules

Create:
- AppShell
- Sidebar
- SidebarItem
- Topbar
- MobileBottomNav placeholder
- UserMenu placeholder
- ThemeToggle
- BranchSelector placeholder
- AI/Search placeholder

No business logic yet.
Use mock nav items.
```

---

# 26. Quality Gates

## Gate 1 — Foundation Ready

Before building screens:

```text
Project runs
Tailwind works
Theme works
RTL works
AppShell works
Folder structure correct
```

## Gate 2 — Component Ready

Before building pages:

```text
UI primitives exist
KPI card exists
DataTable base exists
EmptyState exists
Skeleton exists
Badge system exists
```

## Gate 3 — MVP Screen Ready

Before backend:

```text
Dashboard mock works
Orders mock works
Smart Order Desk mock works
KDS mock works
Menu mock works
```

## Gate 4 — Backend Ready

Before real data:

```text
Database schema ready
Auth ready
Permissions ready
API contracts ready
Mock data replaced gradually
```

---

# 27. What to Do When AI Output Is Weak

If output is generic, say:

```text
This output is too generic. Rework it using:
- RestoMind AI product vision
- restaurant operational context
- design system tokens
- RTL and dark mode requirements
- MVP scope
```

If output is too big, say:

```text
Break this into smaller implementation steps. Do not implement everything at once.
```

If output ignores architecture, say:

```text
Stop. Re-read the Technical Architecture Pack and revise the implementation plan before coding.
```

If output ignores design system, say:

```text
Stop. Rebuild this using the RestoMind AI design system tokens and components.
```

---

# 28. Final Rules for AI Coding

```text
No code without context.
No feature without MVP scope.
No UI without design system.
No API without validation and permissions.
No database without tenant isolation.
No AI action without approval logic.
No final answer without changed files and test steps.
```

---

# 29. Summary

This file defines how to work with AI coding tools to build RestoMind AI safely and efficiently.

It provides:

```text
session start prompts
skill selection rules
frontend prompts
backend prompts
review prompts
bug fix prompts
test prompts
anti-hallucination rules
change reporting format
commit style
first 20 coding tasks
quality gates
```

Use this file as the daily operating manual for building RestoMind AI with AI agents.
