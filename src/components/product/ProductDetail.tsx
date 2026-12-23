"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState, type PointerEvent } from "react";
import { Icon } from "@/components/Icons";
import { ColorSwatches } from "@/components/product/ColorSwatches";
import { Price } from "@/components/product/Price";
import { SizeSelector } from "@/components/product/SizeSelector";
import { Stars } from "@/components/product/Stars";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { addToCart, setCartOpen } from "@/lib/cart";
import { formatPrice, getCategoryLabel, getColor, type Product } from "@/lib/catalog";
import { flyToCart } from "@/lib/fly-to-cart";
import { getProductWhatsAppUrl } from "@/lib/whatsapp";

/** Abre o produto já na cor e tamanho do link (?cor=…&tam=…). */
export function ProductDetailFromUrl({ product }: { product: Product }) {
  const params = useSearchParams();
  const color = params.get("cor");
  const size = params.get("tam");

  return <ProductDetail key={`${color}|${size}`} product={product} initialColor={color} initialSize={size} />;
}

type Props = {
  product: Product;
  initialColor?: string | null;
  initialSize?: string | null;
};

const VIEWS = [
  { id: "front", label: "Frente" },
  { id: "back", label: "Verso" },
] as const;

export function ProductDetail({ product, initialColor, initialSize }: Props) {
  const [colorId, setColorId] = useState(getColor(product, initialColor).id);
  const [size, setSize] = useState<string | null>(
    initialSize && product.sizes.includes(initialSize)
      ? initialSize
      : product.sizes.length === 1
        ? product.sizes[0]
        : null,
  );
  const [view, setView] = useState<"front" | "back">("front");
  const [qty, setQty] = useState(1);
  const [missingSize, setMissingSize] = useState(0);
  const galleryRef = useRef<HTMLDivElement>(null);

  const color = getColor(product, colorId);
  const selectedSize = size && !color.unavailableSizes?.includes(size) ? size : null;
  const needsSize = product.sizes.length > 0 && !selectedSize;

  const handleAdd = () => {
    if (needsSize) {
      setMissingSize((attempt) => attempt + 1);
      document.getElementById("tamanhos")?.scrollIntoView({ block: "center" });
      return;
    }
    addToCart({ slug: product.slug, colorId: color.id, size: selectedSize }, qty);
    flyToCart(galleryRef.current);
    window.setTimeout(() => setCartOpen(true), 700);
  };

  // Lupa: o zoom acompanha o mouse.
  const handleZoom = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 100;
    const y = ((event.clientY - box.top) / box.height) * 100;
    event.currentTarget.style.setProperty("--zoom-origin", `${x}% ${y}%`);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
      <div className="flex flex-col-reverse gap-3 sm:flex-row lg:sticky lg:top-24 lg:self-start">
        <div className="flex gap-3 sm:flex-col">
          {VIEWS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              aria-pressed={view === item.id}
              aria-label={`Ver ${item.label.toLowerCase()}`}
              className="relative h-24 w-18 overflow-hidden rounded-2xl bg-surface ring-offset-2 aria-pressed:ring-2 aria-pressed:ring-ink"
            >
              <Image src={color.images[item.id]} alt="" fill sizes="72px" className="object-cover" />
            </button>
          ))}
        </div>

        <div
          ref={galleryRef}
          onPointerMove={handleZoom}
          className="group relative aspect-[3/4] flex-1 cursor-zoom-in overflow-hidden rounded-3xl bg-surface"
        >
          <div key={`${color.id}-${view}`} className="color-enter absolute inset-0">
            <Image
              src={color.images[view]}
              alt={`${product.name}, ${color.name}, ${view === "front" ? "frente" : "verso"}`}
              fill
              loading="eager"
              fetchPriority="high"
              quality={85}
              sizes="(max-width: 1023px) 100vw, 640px"
              className="media-front object-cover transition-transform duration-500 [transform-origin:var(--zoom-origin,50%_50%)] [@media(hover:hover)]:group-hover:scale-[1.9]"
            />
          </div>
        </div>
      </div>

      <div>
        <Link href={`/categoria/${product.category}`} className="eyebrow">
          {getCategoryLabel(product.category)}
        </Link>
        <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">{product.name}</h1>
        {product.rating ? (
          <div className="mt-2">
            <Stars {...product.rating} />
          </div>
        ) : null}
        <div className="mt-4">
          <Price price={product.price} large />
        </div>
        <p className="mt-5 leading-relaxed text-ink/70">{product.description}</p>

        <div className="mt-7">
          <p className="mb-3 text-sm">
            Cor: <strong>{color.name}</strong>
          </p>
          <ColorSwatches colors={product.colors} selected={color.id} onSelect={setColorId} large />
        </div>

        {product.sizes.length > 0 ? (
          <div id="tamanhos" className="mt-7">
            <p className="mb-3 text-sm">
              Tamanho: <strong>{selectedSize ?? "escolha"}</strong>
            </p>
            <div key={missingSize} className={missingSize && needsSize ? "shake" : undefined}>
              <SizeSelector
                sizes={product.sizes}
                unavailable={color.unavailableSizes}
                selected={selectedSize}
                onSelect={(value) => {
                  setSize(value);
                  setMissingSize(0);
                }}
                large
              />
            </div>
            <p role="status" className="mt-2 min-h-5 text-sm font-bold text-red-600">
              {missingSize && needsSize ? "Escolha o tamanho" : ""}
            </p>
          </div>
        ) : null}

        <div className="mt-6 flex gap-3">
          <div className="flex h-13 items-center rounded-full border border-ink/15">
            <button type="button" aria-label="Diminuir quantidade" disabled={qty <= 1} onClick={() => setQty(qty - 1)} className="p-3 disabled:opacity-25">
              <Icon name="minus" className="h-4 w-4" />
            </button>
            <span className="min-w-8 text-center font-bold">{qty}</span>
            <button type="button" aria-label="Aumentar quantidade" onClick={() => setQty(qty + 1)} className="p-3">
              <Icon name="plus" className="h-4 w-4" />
            </button>
          </div>
          <button type="button" onClick={handleAdd} className="btn-primary h-13 flex-1 text-sm">
            <Icon name="bag" />
            Adicionar ao carrinho
          </button>
        </div>
        <a
          href={getProductWhatsAppUrl(product, color, selectedSize)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex h-13 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-bold text-white transition hover:bg-[#1ebe57]"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Comprar pelo WhatsApp
        </a>
        <p className="mt-4 text-xs text-ink/50">
          A compra é finalizada pelo WhatsApp, com o produto, a cor e o tamanho já na mensagem.
        </p>
      </div>

      {/* Barra de compra fixa no celular (o padding à direita abre espaço para o botão flutuante). */}
      <div
        data-buy-bar
        className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-ink/8 bg-white/95 pb-6 pl-4 pr-24 pt-3 backdrop-blur lg:hidden"
      >
        <p className="shrink-0 font-display text-lg font-extrabold">
          {product.price === null ? "Orçamento" : formatPrice(product.price)}
        </p>
        <button type="button" onClick={handleAdd} className="btn-primary h-12 flex-1 text-sm">
          Adicionar
        </button>
      </div>
    </div>
  );
}
