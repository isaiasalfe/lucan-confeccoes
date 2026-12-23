"use client";

import { useSyncExternalStore } from "react";
import { getColor, getProduct, type Product, type ProductColor } from "@/lib/catalog";

export type CartItem = {
  slug: string;
  colorId: string;
  size: string | null;
  qty: number;
};

export type CartLine = CartItem & {
  key: string;
  product: Product;
  color: ProductColor;
};

const STORAGE_KEY = "lucan-cart-v1";
const MAX_QTY = 999;
const EMPTY: CartItem[] = [];

let items: CartItem[] | null = null;
let drawerOpen = false;
const listeners = new Set<() => void>();

const itemKey = (item: Omit<CartItem, "qty">) => `${item.slug}|${item.colorId}|${item.size ?? ""}`;

function isCartItem(value: unknown): value is CartItem {
  const item = value as CartItem;
  return (
    typeof item?.slug === "string" &&
    typeof item.colorId === "string" &&
    (item.size === null || typeof item.size === "string") &&
    Number.isInteger(item.qty) &&
    item.qty > 0
  );
}

/** Lê o carrinho salvo, descartando itens que saíram do catálogo. */
function read(): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return EMPTY;
    return parsed.filter(isCartItem).filter((item) => {
      const product = getProduct(item.slug);
      return product?.colors.some((color) => color.id === item.colorId);
    });
  } catch {
    return EMPTY;
  }
}

function emit() {
  listeners.forEach((listener) => listener());
}

function write(next: CartItem[]) {
  items = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Armazenamento bloqueado (modo privado): o carrinho vale só para esta aba.
  }
  emit();
}

function getItems() {
  items ??= read();
  return items;
}

function subscribe(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    items = read();
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function addToCart(item: Omit<CartItem, "qty">, qty = 1) {
  const current = getItems();
  const key = itemKey(item);
  const exists = current.some((entry) => itemKey(entry) === key);
  write(
    exists
      ? current.map((entry) =>
          itemKey(entry) === key ? { ...entry, qty: Math.min(MAX_QTY, entry.qty + qty) } : entry,
        )
      : [...current, { ...item, qty }],
  );
}

export function setQty(key: string, qty: number) {
  const next = Math.max(1, Math.min(MAX_QTY, Math.floor(qty) || 1));
  write(getItems().map((entry) => (itemKey(entry) === key ? { ...entry, qty: next } : entry)));
}

export function removeFromCart(key: string) {
  write(getItems().filter((entry) => itemKey(entry) !== key));
}

export function clearCart() {
  write([]);
}

export function setCartOpen(open: boolean) {
  drawerOpen = open;
  emit();
}

export function useCartOpen() {
  return useSyncExternalStore(
    subscribe,
    () => drawerOpen,
    () => false,
  );
}

export function useCart() {
  const current = useSyncExternalStore(subscribe, getItems, () => EMPTY);

  const lines: CartLine[] = current.flatMap((item) => {
    const product = getProduct(item.slug);
    if (!product) return [];
    return [{ ...item, key: itemKey(item), product, color: getColor(product, item.colorId) }];
  });

  const count = lines.reduce((total, line) => total + line.qty, 0);
  const subtotal = lines.reduce((total, line) => total + (line.product.price ?? 0) * line.qty, 0);
  const hasQuoteItems = lines.some((line) => line.product.price === null);

  return { lines, count, subtotal, hasQuoteItems };
}
