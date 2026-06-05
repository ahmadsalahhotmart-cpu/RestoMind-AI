# Console UI Kit — RestoMind AI

Desktop **admin & intelligence** surface: the app shell that owners, managers, and analysts live in. Light + dark, LTR + RTL, all driven by `colors_and_type.css` tokens.

## Run
Open `index.html`. Toggle **theme** (moon/sun) and **RTL** (languages icon) from the topbar. Click sidebar items to switch modules.

## Views
- **Executive overview** (`exec`) — AI daily brief, KPI strip with featured sparkline tile, revenue-vs-target bars, channel-mix donut, branch-health gauge, attention/alerts list.
- **AI Workspace** (`ai`) — conversational analysis: user/AI bubbles, AI insight cards with action chips, thinking state, suggested prompts, connected data sources. Type + Enter to send (a canned reply returns after a beat).
- **Campaign analytics** (`campaigns`) — spend/ROAS KPIs, AI budget recommendation card, channel performance table.
- **Staff scheduling** (`staff`) — staffing KPIs + weekly shift-calendar grid (filled vs open shifts).
- **Finance** (`finance`) — cash/payout KPIs, revenue-vs-expense bars, expense donut, supplier-invoice table with pay actions.

## Files
- `index.html` — loads React 18 + Babel + Lucide + the JSX below.
- `Primitives.jsx` — `Icon, Btn, Badge, Card, Avatar, Segmented` + lightweight charts `Sparkline, Bars, Donut, Gauge`. Exported to `window`.
- `Dashboards.jsx` — `ExecutiveDashboard, FinanceDashboard` + shared `KpiTile, AIBrief, SectionTitle, Legend, Eyebrow`.
- `Views2.jsx` — `CampaignDashboard, StaffSchedule, AIWorkspace`.
- `App.jsx` — `Sidebar` (collapsible), `Topbar` (AI search, theme/RTL toggles), router, mounts `#root`.

## Notes
- Icons are **Lucide** via CDN (`<Icon name="…" />`). Charts are hand-built SVG/flex primitives — swap for a real chart lib in production.
- Components are intentionally cosmetic/reusable, not production logic. Compose screens from `Primitives` + view sections.
- This kit realizes the *written* direction (no source code/Figma existed). Reconcile with real product components when available.
