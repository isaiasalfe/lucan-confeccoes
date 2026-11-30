import { siteConfig } from "@/data/site";
import type { Product } from "@/data/products";

const BASE = `https://wa.me/${siteConfig.whatsapp.number}`;

function encodeMessage(message: string) {
  return encodeURIComponent(message);
}

/** CTA geral (header, FAB, hero, contato) */
export function getGeneralWhatsAppUrl(
  message = `Olá! Vim pelo site da ${siteConfig.name} e gostaria de mais informações.`,
) {
  return `${BASE}?text=${encodeMessage(message)}`;
}

/** Orçamento de um produto, com link da página no catálogo */
export function getProductWhatsAppUrl(product: Product, productUrl: string) {
  const message = `Olá! Vi o produto "${product.name}" no site da ${siteConfig.name} e gostaria de solicitar um orçamento.\n\nLink: ${productUrl}`;
  return `${BASE}?text=${encodeMessage(message)}`;
}

export function getAbsoluteProductUrl(slug: string, origin?: string) {
  const base =
    origin ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://lucanconfeccoes.com.br";
  return `${base.replace(/\/$/, "")}/catalogo/${slug}`;
}
