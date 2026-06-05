---
name: restomind-design
description: Use this skill to generate well-branded interfaces and assets for RestoMind AI (a premium AI-powered restaurant intelligence, operations, ordering, kitchen/KDS, finance, staff, and customer-ordering ecosystem), either for production or throwaway prototypes/mocks. Contains essential design guidelines, color + type + spacing tokens, fonts, logo assets, and UI kit components for prototyping across light/dark and Arabic RTL / English LTR.
user-invocable: true
---

Read the `README.md` file within this skill first — it covers the product, content voice, visual foundations, and iconography — then explore the other files.

Foundations:
- `colors_and_type.css` is the single source of truth for tokens (colors light+dark, context/status accents, type scale + families, spacing, radius, shadow, motion) and semantic `.rm-*` type classes. Import it on every screen; add `data-theme="dark"` for dark mode and `dir="rtl"` for Arabic.
- `fonts/` holds Inter (English/numerics), IBM Plex Sans Arabic + Tajawal (Arabic), Geist Mono (technical labels/timers).
- `assets/` holds the logo mark + light/dark lockups (a proposed placeholder — confirm with the user before treating as final).
- Icons: use **Lucide** via CDN (`<i data-lucide="name"></i>`), 2px rounded outline.

UI kits (`ui_kits/`): faithful, reusable, mostly-cosmetic recreations — open each `index.html`, read its `README.md`, and reuse the JSX components.
- `console/` — desktop admin: executive/finance/staff/campaign dashboards + AI workspace (sidebar+topbar shell, KPI cards, charts, tables).
- `order-desk-kds/` — tablet POS order desk (light) + kitchen display (dark).
- `storefront/` — customer direct-ordering page (warm, mobile-friendly).

`preview/` holds specimen cards for the foundations if you need quick visual reference.

If creating visual artifacts (slides, mocks, throwaway prototypes), copy assets out and produce static/standalone HTML for the user to view. If working on production code, copy assets and apply the rules here to design as an expert in this brand. Match the calm, clear, short, practical voice (no marketing hype, no emoji, sentence case, tabular numbers); lead with the right module accent (teal core; orange ordering; green prep; navy finance; purple AI; amber staff); favor borders + spacing over heavy shadows; honor accessibility + reduced-motion.

If the user invokes this skill without other guidance, ask what they want to build, ask a few focused questions (module, surface — desktop/tablet/mobile, light/dark, LTR/RTL, variations), then act as an expert designer who outputs HTML artifacts or production code as needed.
