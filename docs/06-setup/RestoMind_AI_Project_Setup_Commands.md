# RestoMind AI — Project Setup Commands  
## أوامر وتجهيز مشروع RestoMind AI قبل وأثناء بداية الكود

---

## 0. الهدف من هذا الملف

هذا الملف يحتوي على أوامر وتجهيزات مشروع **RestoMind AI** من الصفر، بحيث أي أداة ذكاء اصطناعي أو مطور يعرف:

```text
كيف ينشئ المشروع
ما المكتبات المطلوبة
كيف يجهز Tailwind
كيف يجهز shadcn/ui
كيف يجهز Supabase packages
كيف يجهز Skills
كيف يشغل المشروع
كيف يراجع build/lint
```

يستخدم مع:

```text
Claude Code
Cursor
Codex
OpenCode
Terminal
```

---

# 1. قبل تنفيذ أي أمر

## 1.1 اقرأ الملفات التالية

```text
RestoMind_AI_Master_Context_Index.md
RestoMind_AI_Pre_Code_Master_Pack.md
RestoMind_AI_Technical_Architecture_Pack.md
RestoMind_AI_AI_Coding_Workflow_Pack.md
RestoMind_AI_First_20_Coding_Tasks.md
```

## 1.2 لا تبدأ مباشرة

قبل تنفيذ الأوامر، افحص هل المشروع موجود بالفعل أم لا:

```bash
ls
pwd
```

لو يوجد مشروع Next.js بالفعل، لا تنشئ مشروع جديد فوقه.

---

# 2. إنشاء مشروع Next.js من الصفر

لو المجلد فارغ أو سنبدأ مشروع جديد:

```bash
npx create-next-app@latest restomind-ai \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir false \
  --import-alias "@/*"
```

ثم:

```bash
cd restomind-ai
```

---

# 3. لو المشروع موجود بالفعل

لو المشروع موجود، لا تنفذ `create-next-app`.

بدلًا من ذلك:

```bash
npm install
```

ثم افحص:

```bash
npm run dev
```

---

# 4. تثبيت المكتبات الأساسية

## 4.1 UI / Styling

```bash
npm install lucide-react clsx tailwind-merge class-variance-authority
```

## 4.2 State & Data Fetching

```bash
npm install @tanstack/react-query zustand
```

## 4.3 Forms & Validation

```bash
npm install react-hook-form zod @hookform/resolvers
```

## 4.4 Charts

```bash
npm install recharts
```

## 4.5 Dates

```bash
npm install date-fns
```

## 4.6 Tables

```bash
npm install @tanstack/react-table
```

---

# 5. إعداد shadcn/ui

## 5.1 Initialize shadcn

```bash
npx shadcn@latest init
```

اختر إعدادات قريبة من:

```text
Style: New York
Base color: Neutral
CSS variables: yes
```

## 5.2 إضافة مكونات أساسية

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add input
npx shadcn@latest add textarea
npx shadcn@latest add select
npx shadcn@latest add checkbox
npx shadcn@latest add switch
npx shadcn@latest add tabs
npx shadcn@latest add badge
npx shadcn@latest add dropdown-menu
npx shadcn@latest add popover
npx shadcn@latest add dialog
npx shadcn@latest add sheet
npx shadcn@latest add tooltip
npx shadcn@latest add skeleton
npx shadcn@latest add toast
```

> لو بعض الأوامر تغيرت حسب إصدار shadcn، استخدم أمر CLI المقترح من التيرمنال.

---

# 6. تثبيت Supabase Packages

لو سنستخدم Supabase:

```bash
npm install @supabase/supabase-js @supabase/ssr
```

لو سنستخدم Supabase CLI:

```bash
npm install -D supabase
```

أو عالميًا:

```bash
npm install -g supabase
```

---

# 7. تثبيت أدوات التطوير الاختيارية

## 7.1 Prettier

```bash
npm install -D prettier prettier-plugin-tailwindcss
```

## 7.2 Testing لاحقًا

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

## 7.3 E2E لاحقًا

```bash
npm install -D playwright
npx playwright install
```

---

# 8. إنشاء هيكل المجلدات

نفذ من جذر المشروع:

```bash
mkdir -p \
  components/ui \
  components/layout \
  components/app-shell \
  components/navigation \
  components/dashboard \
  components/orders \
  components/smart-order-desk \
  components/kds \
  components/menu \
  components/inventory \
  components/customers \
  components/campaigns \
  components/reports \
  components/finance \
  components/staff \
  components/ai \
  components/forms \
  components/tables \
  components/charts \
  components/feedback \
  components/modals \
  components/empty-states \
  lib/api \
  lib/auth \
  lib/db \
  lib/permissions \
  lib/validations \
  lib/utils \
  lib/dates \
  lib/money \
  lib/ai \
  lib/constants \
  hooks \
  types \
  data/mock \
  styles \
  docs/00-context \
  docs/01-product \
  docs/02-architecture \
  docs/03-design/references/images \
  docs/03-design/references/videos \
  docs/03-design/references/fonts \
  docs/04-screens \
  docs/05-ai-workflow \
  docs/06-setup \
  public/assets/logos \
  public/assets/images \
  public/assets/icons \
  .agents/skills
```

---

# 9. نسخ ملفات التوثيق داخل docs

ضع الملفات بهذا الشكل:

```text
docs/00-context/
  RestoMind_AI_Master_Context_Index.md

docs/01-product/
  RestoMind_AI_Pre_Code_Master_Pack.md
  RestoMind_AI_Pre_Code_Documentation_Roadmap.md

docs/02-architecture/
  RestoMind_AI_Technical_Architecture_Pack.md
  RestoMind_AI_Supabase_Database_Implementation_Plan.md

docs/03-design/
  RestoMind_AI_Visual_Identity_Design_Direction_COMPLETE.md

docs/04-screens/
  screen-01-...
  ...
  screen-42-...

docs/05-ai-workflow/
  RestoMind_AI_AI_Coding_Workflow_Pack.md
  RestoMind_AI_Agent_Skills_Installation_Guide.md
  RestoMind_AI_First_20_Coding_Tasks.md

docs/06-setup/
  RestoMind_AI_Project_Setup_Commands.md
  RestoMind_AI_Mock_Data_Specification.md
```

---

# 10. إنشاء ملف env.example

```bash
cat > .env.example <<'EOF'
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=RestoMind AI

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Database
DATABASE_URL=

# AI
OPENAI_API_KEY=
ANTHROPIC_API_KEY=

# Payments
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# WhatsApp
WHATSAPP_API_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=

# Storage
STORAGE_BUCKET=restomind-assets
EOF
```

ثم:

```bash
cp .env.example .env.local
```

---

# 11. إعداد ملف Prettier

```bash
cat > .prettierrc <<'EOF'
{
  "plugins": ["prettier-plugin-tailwindcss"],
  "semi": false,
  "singleQuote": false,
  "tabWidth": 2,
  "trailingComma": "es5"
}
EOF
```

---

# 12. إعداد أساس tokens.css

```bash
cat > styles/tokens.css <<'EOF'
:root {
  --rm-primary-deep-teal: #0f4f4a;
  --rm-primary-emerald: #10b981;
  --rm-bg-warm: #f7f3ea;
  --rm-surface: #ffffff;
  --rm-text-primary: #111827;
  --rm-text-secondary: #6b7280;
  --rm-border: #e5e7eb;

  --rm-ordering-orange: #f97316;
  --rm-urgency-coral: #ef4444;
  --rm-ai-purple: #8b5cf6;
  --rm-insight-blue: #2563eb;
  --rm-fresh-green: #22c55e;
  --rm-warning-amber: #f59e0b;
  --rm-success-green: #12b76a;
  --rm-danger-red: #d92d20;

  --rm-radius-md: 12px;
  --rm-radius-lg: 16px;
  --rm-radius-xl: 20px;
  --rm-radius-2xl: 24px;

  --rm-motion-fast: 120ms;
  --rm-motion-normal: 180ms;
  --rm-motion-panel: 280ms;
}

.dark {
  --rm-bg-warm: #0b1415;
  --rm-surface: #101c1f;
  --rm-text-primary: #f9fafb;
  --rm-text-secondary: #9ca3af;
  --rm-border: #223033;
}
EOF
```

ثم تأكد من استيراده داخل `app/globals.css`.

---

# 13. إعداد Skills

## 13.1 تثبيت public skills إن أمكن

```bash
npx skills add anthropics/skills/frontend-design -g
npx skills add vercel-labs/agent-skills/vercel-react-best-practices -g
npx skills add vercel-labs/agent-skills/web-design-guidelines -g
npx skills add supabase/agent-skills/supabase-postgres-best-practices -g
npx skills add mattpocock/skills/improve-codebase-architecture -g
npx skills add remotion-dev/skills/remotion-best-practices -g
npx skills add anthropics/skills/skill-creator -g
```

> لو فشل أي أمر، لا توقف المشروع. أكمل باستخدام الـ local skills.

## 13.2 إنشاء local skills

استخدم السكريبت الموجود في:

```text
RestoMind_AI_Agent_Skills_Installation_Guide.md
```

أو اطلب من AI Agent:

```text
Read RestoMind_AI_Agent_Skills_Installation_Guide.md and create all 50 local skills inside .agents/skills.
```

---

# 14. إعداد Supabase محليًا — اختياري

لو تريد Supabase محلي:

```bash
supabase init
supabase start
```

ثم:

```bash
supabase status
```

لإيقافه:

```bash
supabase stop
```

---

# 15. أوامر التشغيل

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Lint

```bash
npm run lint
```

## Type Check لو أضفنا سكريبت

في `package.json`:

```json
{
  "scripts": {
    "typecheck": "tsc --noEmit"
  }
}
```

ثم:

```bash
npm run typecheck
```

## Format لو أضفنا سكريبت

```json
{
  "scripts": {
    "format": "prettier --write ."
  }
}
```

ثم:

```bash
npm run format
```

---

# 16. package.json scripts المقترحة

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit",
    "format": "prettier --write ."
  }
}
```

---

# 17. أول أوامر بعد التجهيز

بعد إنشاء المشروع وتثبيت المكتبات:

```bash
npm run dev
npm run build
npm run lint
```

لو أضفت typecheck:

```bash
npm run typecheck
```

---

# 18. ترتيب التنفيذ المقترح في التيرمنال

```bash
# 1. Create or enter project
npx create-next-app@latest restomind-ai --typescript --tailwind --eslint --app --src-dir false --import-alias "@/*"
cd restomind-ai

# 2. Install deps
npm install lucide-react clsx tailwind-merge class-variance-authority
npm install @tanstack/react-query zustand
npm install react-hook-form zod @hookform/resolvers
npm install recharts date-fns @tanstack/react-table
npm install @supabase/supabase-js @supabase/ssr
npm install -D prettier prettier-plugin-tailwindcss

# 3. Setup shadcn
npx shadcn@latest init

# 4. Add UI components
npx shadcn@latest add button card input textarea select checkbox switch tabs badge dropdown-menu popover dialog sheet tooltip skeleton toast

# 5. Create folders
mkdir -p components/ui components/layout components/app-shell components/navigation components/dashboard components/orders components/smart-order-desk components/kds components/menu components/inventory components/customers components/campaigns components/reports components/finance components/staff components/ai components/forms components/tables components/charts components/feedback components/modals components/empty-states lib/api lib/auth lib/db lib/permissions lib/validations lib/utils lib/dates lib/money lib/ai lib/constants hooks types data/mock styles docs/00-context docs/01-product docs/02-architecture docs/03-design/references/images docs/03-design/references/videos docs/03-design/references/fonts docs/04-screens docs/05-ai-workflow docs/06-setup public/assets/logos public/assets/images public/assets/icons .agents/skills

# 6. Env
cp .env.example .env.local

# 7. Run
npm run dev
```

---

# 19. Prompt جاهز لتسليمه لأداة AI لتنفيذ التجهيز

```text
You are inside the RestoMind AI repository.

Read:
- RestoMind_AI_Project_Setup_Commands.md
- RestoMind_AI_Pre_Code_Master_Pack.md
- RestoMind_AI_Technical_Architecture_Pack.md
- RestoMind_AI_AI_Coding_Workflow_Pack.md

Task:
Set up the project according to RestoMind_AI_Project_Setup_Commands.md.

Before executing:
1. Inspect the repo.
2. Tell me whether this is a new or existing project.
3. List commands you will run.
4. Ask before overwriting anything.

Then:
1. Install dependencies.
2. Create folder structure.
3. Setup env.example.
4. Setup Prettier.
5. Confirm dev server command.
6. Do not build business features yet.

After finishing:
- list created files/folders
- list installed packages
- list failed commands if any
- tell me how to run locally
```

---

# 20. Troubleshooting

## 20.1 shadcn command fails

جرب:

```bash
npx shadcn@latest init
```

أو راجع أحدث أمر من docs.

## 20.2 npm conflict

استخدم:

```bash
npm install --legacy-peer-deps
```

فقط لو لازم.

## 20.3 Tailwind لا يعمل

تأكد من:

```text
app/globals.css
tailwind.config.ts content paths
```

## 20.4 Supabase CLI لا يعمل

استخدم فقط remote Supabase dashboard مؤقتًا، أو ثبت CLI عالميًا:

```bash
npm install -g supabase
```

## 20.5 Build يفشل بسبب types

شغل:

```bash
npm run typecheck
```

ثم أصلح TypeScript errors.

---

# 21. ما لا يجب فعله في مرحلة setup

لا تفعل:

```text
لا تبني Dashboard الآن
لا تبني Database الآن
لا تربط AI الآن
لا تربط Payments الآن
لا تربط WhatsApp الآن
لا تضف موديولات ضخمة
لا تغير المعمارية بدون الرجوع للملفات
```

---

# 22. Definition of Done لمرحلة setup

تعتبر مرحلة setup جاهزة عندما:

```text
المشروع يعمل محليًا
المكتبات الأساسية مثبتة
shadcn/ui جاهز
Tailwind جاهز
folders جاهزة
.env.example موجود
Prettier موجود
docs موجودة
.agents/skills موجود
npm run dev يعمل
npm run build يعمل أو معروف سبب الفشل
```

---

# 23. Summary

هذا الملف هو مرجع أوامر وتجهيز مشروع RestoMind AI.

استخدمه قبل تنفيذ Task 01 و Task 02 من:

```text
RestoMind_AI_First_20_Coding_Tasks.md
```

ولا تبدأ بناء الموديولات قبل إكمال هذا التجهيز.
