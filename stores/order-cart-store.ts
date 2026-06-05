import { create } from "zustand";

import { calculateCartSummary } from "@/lib/money/order-calculations";
import {
  createCartLineItem,
  normalizeModifiers,
  recalculateCartLineItem,
  type CartItemModifier,
  type CartLineItem,
} from "@/lib/utils/order-line-items";
import type { MenuProduct } from "@/types/menu";
import type { OrderMode } from "@/types/order";

export type AddProductOptions = {
  quantity?: number;
  modifiers?: CartItemModifier[];
};

export type OrderCartStoreState = {
  items: CartLineItem[];
  mode: OrderMode;
  tableNumber: string;
  customerNote: string;
  orderNote: string;
  discountAmount: number;
  taxAmount: number;
  deliveryFee: number;
  currency: string;
  subtotal: number;
  itemsCount: number;
  total: number;
  addProduct: (product: MenuProduct, options?: AddProductOptions) => void;
  removeItem: (lineId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  incrementItem: (lineId: string) => void;
  decrementItem: (lineId: string) => void;
  clearCart: () => void;
  setOrderMode: (mode: OrderMode) => void;
  setTableNumber: (tableNumber: string) => void;
  setCustomerNote: (note: string) => void;
  setOrderNote: (note: string) => void;
  setDiscountAmount: (amount: number) => void;
  setTaxAmount: (amount: number) => void;
  setDeliveryFee: (amount: number) => void;
};

const DEFAULT_MODE: OrderMode = "dine_in";
const DEFAULT_CURRENCY = "SAR";

function normalizeQuantity(value: number) {
  const normalizedValue = Number.isFinite(value) ? Math.floor(value) : 1;

  return normalizedValue > 0 ? normalizedValue : 1;
}

function normalizeAmount(value: number) {
  if (!Number.isFinite(value)) {
    return 0;
  }

  return Math.max(0, value);
}

function deriveSummary(
  items: CartLineItem[],
  discountAmount: number,
  taxAmount: number,
  deliveryFee: number
) {
  return calculateCartSummary({
    items,
    discountAmount,
    taxAmount,
    deliveryFee,
  });
}

const initialSummary = deriveSummary([], 0, 0, 0);

export const useOrderCartStore = create<OrderCartStoreState>((set) => ({
  items: [],
  mode: DEFAULT_MODE,
  tableNumber: "",
  customerNote: "",
  orderNote: "",
  discountAmount: initialSummary.discountAmount,
  taxAmount: initialSummary.taxAmount,
  deliveryFee: initialSummary.deliveryFee,
  currency: DEFAULT_CURRENCY,
  subtotal: initialSummary.subtotal,
  itemsCount: initialSummary.itemsCount,
  total: initialSummary.total,
  addProduct: (product, options) => {
    set((state) => {
      const quantity = normalizeQuantity(options?.quantity ?? 1);
      const modifiers = normalizeModifiers(options?.modifiers ?? []);
      const nextLineItem = createCartLineItem({
        product,
        quantity,
        modifiers,
      });

      const existingLineItem = state.items.find((item) => item.id === nextLineItem.id);
      const nextItems = existingLineItem
        ? state.items.map((item) =>
            item.id === nextLineItem.id
              ? recalculateCartLineItem(item, item.quantity + quantity)
              : item
          )
        : [...state.items, nextLineItem];

      return {
        items: nextItems,
        ...deriveSummary(
          nextItems,
          state.discountAmount,
          state.taxAmount,
          state.deliveryFee
        ),
      };
    });
  },
  removeItem: (lineId) => {
    set((state) => {
      const nextItems = state.items.filter((item) => item.id !== lineId);

      return {
        items: nextItems,
        ...deriveSummary(
          nextItems,
          state.discountAmount,
          state.taxAmount,
          state.deliveryFee
        ),
      };
    });
  },
  updateQuantity: (lineId, quantity) => {
    set((state) => {
      const nextItems = state.items.map((item) =>
        item.id === lineId ? recalculateCartLineItem(item, normalizeQuantity(quantity)) : item
      );

      return {
        items: nextItems,
        ...deriveSummary(
          nextItems,
          state.discountAmount,
          state.taxAmount,
          state.deliveryFee
        ),
      };
    });
  },
  incrementItem: (lineId) => {
    set((state) => {
      const nextItems = state.items.map((item) =>
        item.id === lineId ? recalculateCartLineItem(item, item.quantity + 1) : item
      );

      return {
        items: nextItems,
        ...deriveSummary(
          nextItems,
          state.discountAmount,
          state.taxAmount,
          state.deliveryFee
        ),
      };
    });
  },
  decrementItem: (lineId) => {
    set((state) => {
      const nextItems = state.items.map((item) =>
        item.id === lineId
          ? recalculateCartLineItem(item, Math.max(1, item.quantity - 1))
          : item
      );

      return {
        items: nextItems,
        ...deriveSummary(
          nextItems,
          state.discountAmount,
          state.taxAmount,
          state.deliveryFee
        ),
      };
    });
  },
  clearCart: () => {
    set((state) => {
      const nextItems: CartLineItem[] = [];
      const nextSummary = deriveSummary(nextItems, 0, 0, 0);

      return {
        items: nextItems,
        tableNumber: state.mode === "dine_in" ? "" : state.tableNumber,
        customerNote: "",
        orderNote: "",
        discountAmount: nextSummary.discountAmount,
        taxAmount: nextSummary.taxAmount,
        deliveryFee: nextSummary.deliveryFee,
        subtotal: nextSummary.subtotal,
        itemsCount: nextSummary.itemsCount,
        total: nextSummary.total,
      };
    });
  },
  setOrderMode: (mode) => {
    set((state) => ({
      mode,
      tableNumber: mode === "dine_in" ? state.tableNumber : "",
    }));
  },
  setTableNumber: (tableNumber) => {
    set({ tableNumber });
  },
  setCustomerNote: (customerNote) => {
    set({ customerNote });
  },
  setOrderNote: (orderNote) => {
    set({ orderNote });
  },
  setDiscountAmount: (amount) => {
    set((state) => {
      const discountAmount = normalizeAmount(amount);

      return deriveSummary(state.items, discountAmount, state.taxAmount, state.deliveryFee);
    });
  },
  setTaxAmount: (amount) => {
    set((state) => {
      const taxAmount = normalizeAmount(amount);

      return deriveSummary(state.items, state.discountAmount, taxAmount, state.deliveryFee);
    });
  },
  setDeliveryFee: (amount) => {
    set((state) => {
      const deliveryFee = normalizeAmount(amount);

      return deriveSummary(state.items, state.discountAmount, state.taxAmount, deliveryFee);
    });
  },
}));
