"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { getColor, type Product, type ProductColor } from "@/lib/catalog";

type Props = {
  product: Product;
  colorId: string;
  sizes: string;
  /** Força a foto do verso (usado nas telas de toque). */
  showBack?: boolean;
  /** No hover, percorre todas as fotos do produto em vez de mostrar só o verso. */
  loop?: boolean;
};

/**
 * Foto do card: frente/verso com fade + zoom no hover e transição ao trocar de cor.
 * A cor anterior fica por baixo até a nova carregar, para não piscar.
 */
export function ProductMedia({ product, colorId, sizes, showBack = false, loop = false }: Props) {
  const [layers, setLayers] = useState([{ id: colorId, key: 0 }]);
  const top = layers[layers.length - 1];

  if (top.id !== colorId) {
    setLayers([top, { id: colorId, key: top.key + 1 }]);
  }

  return (
    <div className="media absolute inset-0" data-back={showBack}>
      {layers.map((layer) => (
        <ColorLayer
          key={layer.key}
          animate={layer.key > 0}
          color={getColor(product, layer.id)}
          name={product.name}
          sizes={sizes}
          loop={loop}
        />
      ))}
      {loop ? <PhotoLoop product={product} colorId={colorId} sizes={sizes} /> : null}
    </div>
  );
}

type LayerProps = {
  color: ProductColor;
  name: string;
  sizes: string;
  animate: boolean;
  loop: boolean;
};

function ColorLayer({ color, name, sizes, animate, loop }: LayerProps) {
  const [loaded, setLoaded] = useState(false);
  const state = !animate ? "" : loaded ? "color-enter" : "opacity-0";

  return (
    <div className={`absolute inset-0 bg-surface ${state}`}>
      <Image
        src={color.images.front}
        alt={`${name}, ${color.name}`}
        fill
        sizes={sizes}
        loading={animate ? "eager" : "lazy"}
        onLoad={() => setLoaded(true)}
        className="media-img media-front"
      />
      {loop ? null : (
        <Image
          src={color.images.back}
          alt=""
          aria-hidden="true"
          fill
          sizes={sizes}
          className="media-img media-back"
        />
      )}
    </div>
  );
}

/** Tempo de cada foto no loop, já contando a transição. */
const SLIDE_MS = 1600;

function PhotoLoop({ product, colorId, sizes }: { product: Product; colorId: string; sizes: string }) {
  const slides = product.colors.flatMap((color) => [color.images.front, color.images.back]);
  const [index, setIndex] = useState<number | null>(null);
  const [warm, setWarm] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const colorIdRef = useRef(colorId);
  useEffect(() => {
    colorIdRef.current = colorId;
  }, [colorId]);

  // O hover é lido da foto: ela fica dentro do link e não recebe o ponteiro.
  useEffect(() => {
    const photo = root.current?.closest(".media-loop");
    if (!photo || !window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer = 0;
    const start = (event: Event) => {
      if (!(event instanceof PointerEvent) || event.pointerType !== "mouse") return;
      window.clearInterval(timer);
      setWarm(true);
      const fronts = product.colors.map((color) => color.images.front);
      const first = Math.max(0, fronts.indexOf(getColor(product, colorIdRef.current).images.front));
      // A frente da cor escolhida fica o primeiro intervalo; depois o loop segue.
      timer = window.setInterval(() => {
        setIndex((current) => (current === null ? (first * 2 + 1) % slides.length : (current + 1) % slides.length));
      }, SLIDE_MS);
    };
    const stop = () => {
      window.clearInterval(timer);
      setIndex(null);
    };

    photo.addEventListener("pointerenter", start);
    photo.addEventListener("pointerleave", stop);
    return () => {
      window.clearInterval(timer);
      photo.removeEventListener("pointerenter", start);
      photo.removeEventListener("pointerleave", stop);
    };
  }, [product, slides.length]);

  return (
    <div ref={root} className="pointer-events-none absolute inset-0" aria-hidden="true">
      {warm
        ? slides.map((src, slideIndex) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              sizes={sizes}
              loading="eager"
              className={`media-img media-loop-shot ${slideIndex === index ? "opacity-100" : "opacity-0"}`}
            />
          ))
        : null}
    </div>
  );
}
