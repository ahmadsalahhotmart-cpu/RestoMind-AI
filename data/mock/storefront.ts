import type { StorefrontHero, StorefrontOffer } from "@/types/storefront";

import { mockRestaurant } from "@/data/mock/restaurant";

export const mockStorefrontHero: StorefrontHero = {
  restaurantId: mockRestaurant.id,
  title: "Order Smoke House Direct",
  titleAr: "اطلب من سموك هاوس مباشرة",
  subtitle: "Exclusive combos, faster checkout, and better offers.",
  subtitleAr: "كومبوهات حصرية، طلب أسرع، وعروض أفضل.",
  heroImageUrl: "/assets/mock/storefront/hero-smoke-combo.png",
  ctaLabel: "Order Now",
  ctaLabelAr: "اطلب الآن",
};

export const mockStorefrontOffers: StorefrontOffer[] = [
  {
    id: "offer_smoke_combo",
    title: "Smoke Combo Tonight",
    titleAr: "كومبو سموك الليلة",
    description: "Save 12 SAR on direct ordering.",
    descriptionAr: "وفر ١٢ ريال عند الطلب المباشر.",
    discountType: "fixed",
    discountValue: 12,
    productId: "prod_smoke_combo",
    startsAt: "2026-06-01T18:00:00.000Z",
    endsAt: "2026-06-01T23:59:00.000Z",
  },
];
