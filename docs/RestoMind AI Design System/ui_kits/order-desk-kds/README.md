# Order Desk & KDS UI Kit — RestoMind AI

Tablet **operations** surfaces. One file, two modes (switch from the top toggle):

- **Smart Order Desk** (light) — POS-style ordering: search, category chips, menu grid with food-tone tiles + quantity steppers, and a **persistent cart panel** (order #, dine-in/takeaway/delivery toggle, line items, voucher slot, subtotal/VAT/total, "Send to kitchen"). Tapping dishes updates the cart live.
- **Kitchen Display** (dark) — three status columns **New → Cooking → Ready**. Each order card shows table/mode, a **live ticking timer** (mono), modifiers in order-orange, and a single advance action. Orders that exceed target auto-flip to **Delayed** (red). Header shows queued/cooking/delayed counts.

## Run
Open `index.html`. Use the top toggle to switch modes. In the Order Desk, tap `+`/dishes to build the cart. In KDS, press the action button to advance an order; timers tick and escalate on their own.

## Files
- `index.html` — React 18 + Babel + Lucide loader.
- `Shared.jsx` — `Icon`, `Thumb` (food-tone placeholder tile), the `MENU`/`CATS` data, `money()`.
- `OrderDesk.jsx` — `OrderDesk` POS screen with cart state.
- `KDS.jsx` — `KDS` kitchen board with timer interval + status machine.
- `App.jsx` — mode switcher, mounts `#root`.

## Notes
- **Food imagery:** no stock food photos were provided, so dishes use tasteful food-tone gradient tiles with a utensils glyph. **Swap these for real photography** (or drop in `image-slot` placeholders) for production — see root `README.md` caveats.
- Built for tablet widths (~1024–1280). Targets are ≥44px per the accessibility spec.
- Icons: **Lucide** via CDN. Cosmetic recreation, not production order logic.
