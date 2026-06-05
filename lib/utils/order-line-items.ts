import type { MenuProduct, Modifier } from "@/types/menu";

export type CartItemModifier = Pick<Modifier, "id" | "groupId" | "name" | "nameAr" | "priceDelta">;

export type CartLineItem = {
  id: string;
  productId: string;
  categoryId: string;
  name: string;
  nameAr: string;
  imageUrl: string;
  quantity: number;
  unitBasePrice: number;
  modifiers: CartItemModifier[];
  modifiersTotal: number;
  lineSubtotal: number;
  stockStatus: MenuProduct["stockStatus"];
  isAvailable: boolean;
};

type CreateCartLineItemInput = {
  product: MenuProduct;
  quantity?: number;
  modifiers?: CartItemModifier[];
};

function normalizeNumber(value: number) {
  return Number.isFinite(value) ? value : 0;
}

function normalizeQuantity(value: number) {
  const normalizedValue = Math.floor(normalizeNumber(value));

  return normalizedValue > 0 ? normalizedValue : 1;
}

function normalizePriceDelta(value: number) {
  return Math.max(0, normalizeNumber(value));
}

export function normalizeModifiers(modifiers: CartItemModifier[] = []) {
  return [...modifiers]
    .map((modifier) => ({
      ...modifier,
      priceDelta: normalizePriceDelta(modifier.priceDelta),
    }))
    .sort((left, right) => {
      if (left.groupId !== right.groupId) {
        return left.groupId.localeCompare(right.groupId);
      }

      if (left.id !== right.id) {
        return left.id.localeCompare(right.id);
      }

      if (left.priceDelta !== right.priceDelta) {
        return left.priceDelta - right.priceDelta;
      }

      if (left.name !== right.name) {
        return left.name.localeCompare(right.name);
      }

      return left.nameAr.localeCompare(right.nameAr);
    });
}

export function buildModifiersSignature(modifiers: CartItemModifier[] = []) {
  const normalizedModifiers = normalizeModifiers(modifiers);

  if (normalizedModifiers.length === 0) {
    return "base";
  }

  return normalizedModifiers
    .map(
      (modifier) =>
        `${modifier.groupId}:${modifier.id}:${modifier.priceDelta}:${modifier.name}:${modifier.nameAr}`
    )
    .join("|");
}

export function buildCartLineId(productId: string, modifiers: CartItemModifier[] = []) {
  return `${productId}__${buildModifiersSignature(modifiers)}`;
}

export function calculateModifierUnitTotal(modifiers: CartItemModifier[] = []) {
  return normalizeModifiers(modifiers).reduce(
    (total, modifier) => total + normalizePriceDelta(modifier.priceDelta),
    0
  );
}

export function calculateLineSubtotal(
  unitBasePrice: number,
  modifiersTotal: number,
  quantity: number
) {
  const safeBasePrice = Math.max(0, normalizeNumber(unitBasePrice));
  const safeModifiersTotal = Math.max(0, normalizeNumber(modifiersTotal));
  const safeQuantity = normalizeQuantity(quantity);

  return (safeBasePrice + safeModifiersTotal) * safeQuantity;
}

export function createCartLineItem({
  product,
  quantity = 1,
  modifiers = [],
}: CreateCartLineItemInput): CartLineItem {
  const normalizedModifiers = normalizeModifiers(modifiers);
  const safeQuantity = normalizeQuantity(quantity);
  const modifiersTotal = calculateModifierUnitTotal(normalizedModifiers);

  return {
    id: buildCartLineId(product.id, normalizedModifiers),
    productId: product.id,
    categoryId: product.categoryId,
    name: product.name,
    nameAr: product.nameAr,
    imageUrl: product.imageUrl,
    quantity: safeQuantity,
    unitBasePrice: Math.max(0, normalizeNumber(product.basePrice)),
    modifiers: normalizedModifiers,
    modifiersTotal,
    lineSubtotal: calculateLineSubtotal(product.basePrice, modifiersTotal, safeQuantity),
    stockStatus: product.stockStatus,
    isAvailable: product.isAvailable,
  };
}

export function recalculateCartLineItem(lineItem: CartLineItem, quantity: number): CartLineItem {
  const normalizedModifiers = normalizeModifiers(lineItem.modifiers);
  const safeQuantity = normalizeQuantity(quantity);
  const modifiersTotal = calculateModifierUnitTotal(normalizedModifiers);

  return {
    ...lineItem,
    id: buildCartLineId(lineItem.productId, normalizedModifiers),
    quantity: safeQuantity,
    modifiers: normalizedModifiers,
    modifiersTotal,
    lineSubtotal: calculateLineSubtotal(lineItem.unitBasePrice, modifiersTotal, safeQuantity),
  };
}
