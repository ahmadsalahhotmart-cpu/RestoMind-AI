# RestoMind AI — Design System

> **Calm intelligence for high-pressure restaurant operations.**
> A premium, production-ready design system for RestoMind AI — an AI-powered restaurant intelligence, operations, ordering, kitchen, finance, staff, inventory, and growth ecosystem. This system is meant to be attached to every screen, product module, Claude Design task, and Claude Code implementation so the whole ecosystem reads as one product family.

---

## 1. What RestoMind AI is

RestoMind AI connects restaurant operations, ordering, kitchen execution, finance, staff, inventory, campaigns, and AI insights into **one premium command center**. It is not a single dashboard — it is a connected operating ecosystem with ten primary product modes:

1. **Executive Intelligence** — owner-level business health, forecasts, AI daily brief
2. **Operational Management** — branch operations, orders management, alerts
3. **Smart Order Desk / POS** — POS-inspired ordering with a persistent cart
4. **Kitchen / KDS Execution** — dark, time-aware kitchen display screens
5. **Prep & Inventory Planning** — demand forecast, prep tasks, stock readiness
6. **Finance / Cashflow / Invoices** — cash balance, payouts, settlements, supplier invoices
7. **Staff Scheduling** — shift calendar, profiles, attendance, payroll logic
8. **AI Workspaces** — prompt-driven analysis, generation, recommendations
9. **Campaign Growth** — channel analytics, ROAS, AI campaign builder
10. **Customer Ordering / Direct Ordering Pages** — warm, appetizing storefront

### Product personality
Calm · Premium · Intelligent · Operational · Trustworthy · Fast · Restaurant-native · AI-assisted (not AI-chaotic). Elegant enough for executives, simple enough for cashiers and kitchen teams, credible enough for investors.

### Surfaces & contexts it must serve
Desktop dashboards (admin/control) · Tablet POS & KDS (large targets, persistent panels) · Mobile monitoring (stacked cards, simplified charts) · Light **and** dark mode · Arabic RTL **and** English LTR.

---

## 2. Sources

This system was synthesized from materials the user provided. The reader is **not** assumed to have access; they are recorded here in case they do.

- **`uploads/RestoMind_AI_Visual_Identity_Design_Direction_COMPLETE.md`** — the master design-direction document (11,000+ lines). It is the authoritative source for tokens, components, screen patterns, motion, accessibility, microcopy, and the product definition. Everything in this system traces back to it.
- **`uploads/*.webp` and `uploads/*.jpg` (65 images)** — Pinterest-style **inspiration references** (premium SaaS dashboards, POS, KDS, finance, staff, calendars, customer ordering storefronts, brand mockups). These are *mood/direction*, not the actual product — there is no existing RestoMind codebase or Figma file. This is a **greenfield** system built to the written direction.
- **Fonts** — provided as `.ttf`: Inter, IBM Plex Sans Arabic, Geist / Geist Mono, Cairo, Tajawal, Manrope. Selected families are copied into `fonts/` (see Typography below).

> ⚠️ **No production code or Figma was attached.** UI kits in this system are faithful realizations of the *written* direction + reference imagery, not recreations of existing screens. When real product screens or a component library exist, treat them as the new source of truth and reconcile.

---

## 3. Content fundamentals (voice & copy)

RestoMind's voice is **calm, clear, short, and practical** — it reduces chaos rather than adding noise. It is operational confidence, not marketing hype.

- **Tone:** reassuring and direct. "Surface priorities, guide action." No exclamation marks inside the product, no growth-hacky superlatives. Marketing exaggeration stays out of the app (the Arabic guidance literally says *بدون مبالغة تسويقية داخل التطبيق* — "no marketing exaggeration inside the app").
- **Person:** speak *to* the operator. Imperative for actions ("Place order", "Mark ready", "Connect POS"), neutral nouns for state ("Today's summary", "Items that need your attention").
- **Casing:** Sentence case for everything — headings, buttons, menu items. Reserve UPPERCASE only for tiny eyebrow labels/tokens (e.g. `LAST UPDATED 2 MIN AGO`). Never Title Case full sentences.
- **Length:** ruthless brevity. Card titles ≤ 4 words. Empty-state descriptions one sentence. Button labels 1–3 words (a commerce CTA may carry the amount: "Place order · SAR 84.00").
- **Numbers:** always tabular figures. Currency renders *smaller* than the amount. Deltas carry direction + sign ("↑ +12.5% from yesterday").
- **AI copy:** transparent and humble — show what data was used, offer "Explain", keep suggestions editable, always end on a next action. Example: *"Dinner rush is outpacing kitchen capacity… consider prepping bases ahead of service."* Loading text is meaningful, not a spinner ("Analyzing your branch data…").
- **Errors:** human language, no blame, always a recovery action. ("This code has expired." not "Error 422.")
- **Emoji:** **not used** in product UI. No decorative emoji.
- **Bilingual:** copy is authored to work in both English (LTR) and Arabic (RTL). Arabic microcopy examples live in §20 of the direction file (e.g. `ملخص اليوم`, `طلبات قيد التحضير`, `جاهز للتسليم`).

---

## 4. Visual foundations

The look is **premium modern SaaS with restaurant-native warmth**: soft surfaces, rounded cards, precise spacing, clean typography, context-aware accents, subtle shadows, high readability.

- **Color:** one core identity (Deep Teal `#0F5B4C` / Emerald `#16A672`) plus **contextual accents per module** — warm Orange for ordering/POS, Fresh Green for prep/inventory, Navy for finance, Purple for AI, Amber for staff. Warm neutral backgrounds (`#F6F7F4`, never pure white) with clean white surfaces. Dark mode is a *command-center* palette built on deep teal-charcoal (`#070B0A` / `#111716`), **not** an inversion and **not** pure black. Accents brighten in dark mode (teal → `#33D3A0`). Status is never communicated by color alone.
- **Type:** Inter for English/numeric UI, IBM Plex Sans Arabic for Arabic, Geist Mono for technical labels/timers/codes. Headings 600–700 with tight tracking; body 400–500; KPI numbers 600–700 tabular. Display optical size (Inter 24pt) for large headings/hero numbers. Full scale in `colors_and_type.css`.
- **Spacing & layout:** base-4 scale (4→64). 12-col desktop grid, 8-col tablet, 4-col mobile. Card gap 16–24px, content padding 24–32px. App shell = sidebar (240–280 / collapsed 72–88) + topbar + content. Settings use wide row-based panels, not crowded forms.
- **Corner radii:** generous and consistent — buttons 10–14px, cards 16–24px, modals 24–32px, large app containers 28–36px, pills 999px. KDS cards tighten to 14–18px for density.
- **Cards:** soft 1px border first, *then* a subtle shadow (`--shadow-soft` at rest, `--shadow-card` on hover). Premium feel comes from spacing and hierarchy, **not** heavy shadows. Operational screens use fewer shadows for speed. No "rounded card with a single colored left border" cliché.
- **Backgrounds:** flat warm neutrals and white surfaces. **No** all-over gradients, **no** glassmorphism, **no** startup-purple. Food imagery is the one place rich color is welcome (storefront, menu cards) — clean, appetizing, consistent crop.
- **Shadows:** five-step elevation ramp (`soft / card / popover / modal / glow-ai`). AI surfaces get a soft purple glow (`--shadow-glow-ai`), used sparingly.
- **Transparency / blur:** only for overlays (modal scrims, collapsed-sidebar flyouts) and for placing the logo over busy food images (solid/blurred container). Not decorative.
- **Borders:** `--border-subtle` for dividers and resting cards, `--border-strong` for inputs and emphasis, a 3px teal focus ring (`box-shadow: 0 0 0 3px soft`) for accessibility.
- **Imagery vibe:** food photography is warm, real, appetizing, top-down or 3/4, clean background, consistent ratio. Back-office imagery is minimal/abstract. AI illustration is subtle glow + soft nodes — **never** cliché robots or neon.
- **Motion (see §8 of this README / §14 of direction):** calm, subtle, fast, *useful* — motion clarifies state changes, it is not decoration. Enter `ease-out`, exit `ease-in`, transforms `ease-in-out`. Gentle spring only on small playful controls; **no bounce** on finance/KDS. Timing tokens 120ms (fast) → 900ms (AI generation). Honor `prefers-reduced-motion`.
- **Hover / press:** hover lifts elevation a step and/or shifts to the `-hover` brand token (darker in light, lighter in dark); buttons darken, secondary surfaces tint. Press settles with a subtle scale-down (~0.98) at `--motion-fast`. Never opacity-only.

---

## 5. Iconography

- **System:** [**Lucide**](https://lucide.dev) — its rounded outline style, **2px stroke**, consistent corner radius, and minimal detail match the direction's icon spec exactly. Loaded from CDN (`https://unpkg.com/lucide@latest/dist/umd/lucide.min.js`) in every preview card and UI kit, used as `<i data-lucide="name"></i>`.
  - This is a **substitution** chosen to fit the written spec (no proprietary icon set was provided). If RestoMind adopts a custom set, swap the CDN reference and keep the sizing/color rules.
- **Style rules:** outline only; switch to filled only for an active/selected state when needed. Stroke stays 2px across sizes.
- **Sizes:** sidebar 20–22px · button 16–18px · card 20–24px · KDS status 16px · empty-state hero 40–64px.
- **Color:** default `--text-muted`; active `--brand-primary`; and the module/status accent for contextual icons (danger, warning, success, AI `--accent-ai`, ordering `--accent-order`).
- **Emoji / unicode:** not used as iconography. Arrows/deltas (↑ ↓ ▲) appear only inline with numeric deltas, never as standalone UI icons.
- **Logo assets:** `assets/logo-mark.svg` (icon), `assets/logo-full.svg` (light lockup), `assets/logo-full-dark.svg` (dark lockup). These are a **proposed placeholder** mark (geometric "command mark": rounded squircle, ghosted plate/orbit ring, R glyph, orange AI pulse) — see caveats.

---

## 6. File index (manifest)

Root:
- **`README.md`** — this file: context, sources, content + visual foundations, iconography, index.
- **`colors_and_type.css`** — the single source of truth for all tokens: `@font-face`, color tokens (light + dark), context/status accents, radius, spacing, shadow, motion tokens, and semantic typography helper classes (`.rm-h1`, `.rm-kpi`, `.rm-mono`, …). Import on every screen.
- **`SKILL.md`** — Agent-Skill manifest so this system can be used directly in Claude Code.
- **`fonts/`** — Inter (4 weights + 2 display), IBM Plex Sans Arabic (4), Geist Mono (3).
- **`assets/`** — logo mark + full lockups (light/dark).
- **`preview/`** — 21 design-system specimen cards shown in the Design System tab (Brand, Colors, Type, Spacing, Components).

UI kits (`ui_kits/<product>/`): each has its own `README.md`, an interactive `index.html`, and small JSX components.
- **`ui_kits/console/`** — desktop admin: Executive Dashboard, Finance, Campaigns, Staff, AI Workspace (sidebar + topbar shell, KPI strips, charts, tables, AI brief).
- **`ui_kits/order-desk-kds/`** — tablet operations: Smart Order Desk (POS) with persistent cart, and the dark KDS / kitchen queue.
- **`ui_kits/storefront/`** — customer direct-ordering storefront (light, warm, mobile-friendly).

---

## 7. How to use

1. Link `colors_and_type.css` and add `data-theme="dark"` / `dir="rtl"` as needed.
2. Pull tokens via CSS vars; use the `.rm-*` type classes.
3. Reuse the UI-kit JSX components as cosmetic building blocks; compose screens from them.
4. Match the voice in §3 and the motion/accessibility rules in the direction file (§14, §19).
5. Score any new screen against the direction file's §24 quality checklist.

See the direction file for the full Claude Design / Claude Code master prompts (§22–23) and prompt-ready guidance for generating future screens.
