import { siteConfig } from "@/data/site";
import { formatPrice, productHref, type Product, type ProductColor } from "@/lib/catalog";

const BASE = `https://wa.me/${siteConfig.whatsapp.number}`;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://lucanconfeccoes.com.br"
).replace(/\/$/, "");

function toUrl(message: string) {
  return `${BASE}?text=${encodeURIComponent(message)}`;
}

export function getAbsoluteProductUrl(slug: string, colorId?: string, size?: string | null) {
  return `${SITE_URL}${productHref(slug, colorId, size)}`;
}

/** CTA geral (header, FAB, hero, contato) */
export function getGeneralWhatsAppUrl(
  message = `Olá! Vim pelo site da ${siteConfig.name} e gostaria de mais informações.`,
) {
  return toUrl(message);
}

/** Um único produto, já com a cor e o tamanho escolhidos. */
export function getProductWhatsAppUrl(product: Product, color: ProductColor, size?: string | null) {
  const details = [`Cor: ${color.name}`, size ? `Tam: ${size}` : null].filter(Boolean).join(" | ");
  return toUrl(
    `Olá! Vi o produto "${product.name}" no site da ${siteConfig.name} e tenho interesse.\n${details}\n${getAbsoluteProductUrl(product.slug, color.id, size)}`,
  );
}

type MessageLine = {
  product: Product;
  color: ProductColor;
  size: string | null;
  qty: number;
};

export function getCartWhatsAppUrl(lines: MessageLine[], intent: "compra" | "orcamento") {
  const opening =
    intent === "compra"
      ? "Olá, Lucan! Quero fechar esta compra:"
      : "Olá, Lucan! Gostaria de um orçamento para estes itens:";

  const blocks = lines.map((line, index) => {
    const details = [`Cor: ${line.color.name}`, line.size ? `Tam: ${line.size}` : null, `Qtd: ${line.qty}`]
      .filter(Boolean)
      .join(" | ");
    const price = line.product.price === null ? "Sob orçamento" : `${formatPrice(line.product.price)} cada`;
    return `${index + 1}) ${line.product.name}\n${details}\n${price}\n${getAbsoluteProductUrl(line.product.slug, line.color.id, line.size)}`;
  });

  const subtotal = lines.reduce((total, line) => total + (line.product.price ?? 0) * line.qty, 0);
  const hasQuote = lines.some((line) => line.product.price === null);
  const total =
    subtotal > 0
      ? `Subtotal: ${formatPrice(subtotal)}${hasQuote ? " (+ itens sob orçamento)" : ""}`
      : "Valores sob orçamento";

  return toUrl([opening, ...blocks, total].join("\n\n"));
}
