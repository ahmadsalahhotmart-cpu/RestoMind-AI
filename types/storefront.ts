export type StorefrontHero = {
  restaurantId: string;
  title: string;
  titleAr: string;
  subtitle: string;
  subtitleAr: string;
  heroImageUrl: string;
  ctaLabel: string;
  ctaLabelAr: string;
};

export type StorefrontOffer = {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  discountType: "fixed" | "percentage";
  discountValue: number;
  productId: string;
  startsAt: string;
  endsAt: string;
};
