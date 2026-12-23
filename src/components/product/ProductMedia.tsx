"use client";

import Image from "next/image";
import { useState } from "react";
import { getColor, type Product, type ProductColor } from "@/lib/catalog";

type Props = {
  product: Product;
  colorId: string;
  sizes: string;
  /** Força a foto do verso (usado nas telas de toque). */
  showBack?: boolean;
};

/**
 * Foto do card: frente/verso com fade + zoom no hover e transição ao trocar de cor.
 * A cor anterior fica por baixo até a nova carregar, para não piscar.
 */
export function ProductMedia({ product, colorId, sizes, showBack = false }: Props) {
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
        />
      ))}
    </div>
  );
}

type LayerProps = {
  color: ProductColor;
  name: string;
  sizes: string;
  animate: boolean;
};

function ColorLayer({ color, name, sizes, animate }: LayerProps) {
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
      <Image
        src={color.images.back}
        alt=""
        aria-hidden="true"
        fill
        sizes={sizes}
        className="media-img media-back"
      />
    </div>
  );
}
