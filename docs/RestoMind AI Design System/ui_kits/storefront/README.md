# Storefront UI Kit — RestoMind AI

The **customer direct-ordering** surface — warm, appetizing, conversion-oriented, mobile-friendly. This is the one place rich food-commerce warmth lives (orange CTAs, food imagery), while staying in the RestoMind family (teal brand, same tokens).

## Run
Open `index.html`. Browse categories, add dishes (inline quantity steppers), and open the **cart drawer** from the bag button (top-right) to see line items, subtotal, free-delivery line, and checkout. Resize narrow to see the responsive mobile layout (hero stacks, secondary panels hide).

## Sections
- Sticky translucent **nav** (brand, location, search, cart with count).
- **Hero**: brand offer (teal gradient) + "30% off weekend bundle" promo card.
- **Category chips** (Popular / Mains / Salads / Drinks / Desserts / Offers).
- **Menu grid**: food cards with tag badges, description, price, add / stepper.
- **Cart drawer**: slide-in panel with line items + checkout CTA.

## Files
- `index.html` — React 18 + Babel + Lucide loader.
- `Shared.jsx` — `Icon`, `Thumb`, `DISHES`/`CATS` data, `money()`.
- `App.jsx` — the full storefront + cart drawer, mounts `#root`.

## Notes
- **Food imagery:** placeholder food-tone gradient tiles (no stock photos were provided). Replace with real, appetizing photography for production — the direction calls for clean top-down / ¾ shots, consistent crop. See root `README.md`.
- Orange (`--accent-order`) drives all commerce CTAs; teal stays the brand anchor.
- Icons: **Lucide** via CDN. Cosmetic recreation, not production checkout logic.
