"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/Icons";
import { formatPrice, getCategoryLabel, productHref, products } from "@/lib/catalog";
import { useDialog } from "@/lib/use-dialog";

const normalize = (value: string) =>
  value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const dialog = useDialog(open, onClose);
  const term = normalize(query.trim());

  const results = term
    ? products.filter((product) =>
        normalize(
          `${product.name} ${getCategoryLabel(product.category)} ${product.colors.map((c) => c.name).join(" ")}`,
        ).includes(term),
      )
    : products.filter((product) => product.featured).slice(0, 5);

  return (
    <dialog
      {...dialog}
      aria-label="Buscar produtos"
      className="mx-auto mt-[10vh] w-[min(36rem,calc(100vw-2rem))] rounded-3xl p-0 text-ink shadow-2xl backdrop:bg-ink/35 backdrop:backdrop-blur-sm"
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-center gap-3 rounded-full bg-surface px-4">
          <Icon name="search" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar jalecos, camisas, garrafas..."
            aria-label="Buscar produtos"
            className="h-12 w-full bg-transparent text-base outline-none"
          />
          <button type="button" onClick={onClose} aria-label="Fechar busca">
            <Icon name="close" />
          </button>
        </div>

        <ul className="mt-3 max-h-[55vh] overflow-y-auto">
          {results.map((product) => (
            <li key={product.slug}>
              <Link
                href={productHref(product.slug)}
                onClick={onClose}
                className="flex items-center gap-4 rounded-2xl p-2 hover:bg-primary-soft"
              >
                <Image
                  src={product.colors[0].images.front}
                  alt=""
                  width={48}
                  height={64}
                  className="h-16 w-12 rounded-xl object-cover"
                />
                <span>
                  <span className="block text-sm font-bold">{product.name}</span>
                  <span className="block text-xs text-ink/60">
                    {product.price === null ? "Sob orçamento" : formatPrice(product.price)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
          {results.length === 0 ? (
            <li className="p-4 text-sm text-ink/60">Nada encontrado para “{query}”.</li>
          ) : null}
        </ul>
      </div>
    </dialog>
  );
}
