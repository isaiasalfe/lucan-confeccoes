"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icons";
import { ColorSwatches } from "@/components/product/ColorSwatches";
import { Price } from "@/components/product/Price";
import { ProductMedia } from "@/components/product/ProductMedia";
import { SizeSelector } from "@/components/product/SizeSelector";
import { Stars } from "@/components/product/Stars";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { addToCart } from "@/lib/cart";
import { getColor, productHref, type Product } from "@/lib/catalog";
import { flyToCart } from "@/lib/fly-to-cart";
import { getProductWhatsAppUrl } from "@/lib/whatsapp";

const SIZES = "(max-width: 767px) 46vw, (max-width: 1279px) 30vw, 300px";

export function ProductCard({ product }: { product: Product }) {
  const [colorId, setColorId] = useState(product.colors[0].id);
  const [size, setSize] = useState<string | null>(
    product.sizes.length === 1 ? product.sizes[0] : null,
  );
  const [showBack, setShowBack] = useState(false);
  const [missingSize, setMissingSize] = useState(0);
  const [added, setAdded] = useState(false);
  const mediaRef = useRef<HTMLDivElement>(null);

  const color = getColor(product, colorId);
  const selectedSize = size && !color.unavailableSizes?.includes(size) ? size : null;
  const needsSize = product.sizes.length > 0 && !selectedSize;

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(() => setAdded(false), 1800);
    return () => window.clearTimeout(timer);
  }, [added]);

  const handleAdd = () => {
    if (needsSize) {
      setMissingSize((attempt) => attempt + 1);
      return;
    }
    addToCart({ slug: product.slug, colorId: color.id, size: selectedSize });
    flyToCart(mediaRef.current);
    setMissingSize(0);
    setAdded(true);
  };

  return (
    <article className="group/card flex h-full flex-col text-center">
      <div
        ref={mediaRef}
        className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-surface transition duration-300 group-hover/card:-translate-y-1 group-hover/card:shadow-[0_18px_40px_rgb(20_20_20/0.12)]"
      >
        <Link
          href={productHref(product.slug, color.id, selectedSize)}
          aria-label={`Ver ${product.name}`}
          className="absolute inset-0"
        >
          <ProductMedia product={product} colorId={color.id} sizes={SIZES} showBack={showBack} />
        </Link>

        {product.badge ? (
          <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-primary px-2.5 py-1 text-[0.6rem] font-extrabold uppercase tracking-wider sm:left-3 sm:top-3">
            {product.badge}
          </span>
        ) : null}

        {/* Telas de toque não têm hover: botão para ver o verso. */}
        <button
          type="button"
          onClick={() => setShowBack((value) => !value)}
          aria-pressed={showBack}
          className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1.5 text-[0.65rem] font-bold backdrop-blur [@media(hover:hover)]:hidden"
        >
          <Icon name="flip" className="h-3.5 w-3.5" />
          {showBack ? "Frente" : "Verso"}
        </button>
      </div>

      <div className="flex flex-1 flex-col items-center gap-2 px-1 pt-4">
        <h3 className="line-clamp-2 min-h-[2.5em] text-xs font-extrabold uppercase leading-tight tracking-wide sm:text-sm">
          <Link href={productHref(product.slug, color.id, selectedSize)}>{product.name}</Link>
        </h3>
        <div className="h-5">
          {product.rating ? <Stars {...product.rating} /> : null}
        </div>
        <Price price={product.price} />

        <ColorSwatches colors={product.colors} selected={color.id} onSelect={setColorId} />
        <p className="text-[0.7rem] text-ink/55">{color.name}</p>

        {product.sizes.length > 0 ? (
          <div key={missingSize} className={missingSize && needsSize ? "shake" : undefined}>
            <SizeSelector
              sizes={product.sizes}
              unavailable={color.unavailableSizes}
              selected={selectedSize}
              onSelect={(value) => {
                setSize(value);
                setMissingSize(0);
              }}
            />
          </div>
        ) : null}
        <p role="status" className="min-h-4 text-[0.7rem] font-bold text-red-600">
          {missingSize && needsSize ? "Escolha o tamanho" : ""}
        </p>

        <div className="mt-auto flex w-full items-center gap-1.5 sm:gap-2">
          <button type="button" onClick={handleAdd} className="btn-primary h-10 flex-1 px-2 text-xs sm:text-sm">
            <Icon name={added ? "plus" : "bag"} className="hidden h-4 w-4 sm:block" />
            {added ? "Adicionado!" : "Adicionar"}
          </button>
          <a
            href={getProductWhatsAppUrl(product, color, selectedSize)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Pedir ${product.name} pelo WhatsApp`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white transition hover:bg-[#1ebe57]"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </article>
  );
}
