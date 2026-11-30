import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { getCategoryLabel } from "@/data/products";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  getAbsoluteProductUrl,
  getProductWhatsAppUrl,
} from "@/lib/whatsapp";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const productPath = `/catalogo/${product.slug}`;
  const whatsappUrl = getProductWhatsAppUrl(
    product,
    getAbsoluteProductUrl(product.slug),
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/8 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(26,26,26,0.08)]">
      <Link href={productPath} className="relative block aspect-[4/5] overflow-hidden bg-surface">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-accent">
          {getCategoryLabel(product.categoryId)}
        </p>
        <Link href={productPath}>
          <h3 className="mt-2 font-display text-xl text-ink transition group-hover:text-accent">
            {product.name}
          </h3>
        </Link>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/65">
          {product.shortDescription}
        </p>

        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Link
            href={productPath}
            className="inline-flex flex-1 items-center justify-center rounded-full border border-ink/12 px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-ink/30"
          >
            Ver detalhes
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1ebe57]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Orçamento
          </a>
        </div>
      </div>
    </article>
  );
}
