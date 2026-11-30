"use client";

import { useMemo, useState } from "react";
import { categories, products, type CategoryId } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

type FilterId = "all" | "featured" | CategoryId;

export function Catalog() {
  const [filter, setFilter] = useState<FilterId>("all");

  const filters: { id: FilterId; label: string }[] = [
    { id: "all", label: "Todos" },
    { id: "featured", label: "Destaques" },
    ...categories.map((category) => ({
      id: category.id as FilterId,
      label: category.label,
    })),
  ];

  const visibleProducts = useMemo(() => {
    if (filter === "all") return products;
    if (filter === "featured") return products.filter((item) => item.featured);
    return products.filter((item) => item.categoryId === filter);
  }, [filter]);

  return (
    <section id="catalogo" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Catálogo
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl text-ink sm:text-4xl">
            Peças e personalizações para o seu dia a dia
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/65">
            Explore o catálogo e solicite orçamento pelo WhatsApp com o link do
            produto. Novos itens podem ser adicionados facilmente no arquivo de
            dados do site.
          </p>
        </Reveal>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-ink text-white"
                    : "border border-ink/10 bg-white text-ink/70 hover:border-ink/25 hover:text-ink"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product, index) => (
            <Reveal key={product.id} delay={Math.min(index * 0.04, 0.24)}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
