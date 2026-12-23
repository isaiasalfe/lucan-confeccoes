import data from "@/data/catalog.json";

export type ProductColor = {
  id: string;
  name: string;
  hex: string;
  images: { front: string; back: string };
  unavailableSizes?: string[];
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  featured?: boolean;
  badge?: string;
  description: string;
  /** null = sob orçamento */
  price: number | null;
  rating?: { value: number; count: number };
  /** vazio = produto sem tamanho */
  sizes: string[];
  colors: ProductColor[];
};

export type Category = {
  slug: string;
  label: string;
  description: string;
  image: string;
};

type Catalog = {
  settings: { maxInstallments: number; minInstallmentValue: number };
  categories: Category[];
  products: Product[];
};

const catalog = data as Catalog;

export const products = catalog.products;
export const categories = catalog.categories;

export const FEATURED_SLUG = "destaques";

/** Itens do menu: "Destaques" + categorias do catálogo. */
export const segments = [
  { slug: FEATURED_SLUG, label: "Destaques", description: "Os favoritos dos nossos clientes." },
  ...categories.map(({ slug, label, description }) => ({ slug, label, description })),
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getSegmentProducts(slug: string) {
  return slug === FEATURED_SLUG
    ? products.filter((product) => product.featured)
    : products.filter((product) => product.category === slug);
}

export function getCategoryLabel(slug: string) {
  return categories.find((category) => category.slug === slug)?.label ?? "";
}

export function getColor(product: Product, colorId?: string | null) {
  return product.colors.find((color) => color.id === colorId) ?? product.colors[0];
}

export function getRelatedProducts(product: Product, limit = 8) {
  const others = products.filter((item) => item.slug !== product.slug);
  return [
    ...others.filter((item) => item.category === product.category),
    ...others.filter((item) => item.category !== product.category && item.featured),
  ].slice(0, limit);
}

const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatPrice(value: number) {
  return currency.format(value);
}

/** Maior parcelamento que respeita o valor mínimo da parcela, ou null. */
export function getInstallments(price: number) {
  const { maxInstallments, minInstallmentValue } = catalog.settings;
  const count = Math.min(maxInstallments, Math.floor(price / minInstallmentValue));
  if (count < 2) return null;
  return { count, value: Math.ceil((price * 100) / count) / 100 };
}

export function productHref(slug: string, colorId?: string, size?: string | null) {
  const query = new URLSearchParams();
  if (colorId) query.set("cor", colorId);
  if (size) query.set("tam", size);
  const suffix = query.toString();
  return `/catalogo/${slug}${suffix ? `?${suffix}` : ""}`;
}
