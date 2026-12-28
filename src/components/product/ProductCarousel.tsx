"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icons";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/Reveal";
import type { Product } from "@/lib/catalog";

type Props = {
  title: string;
  products: Product[];
  href?: string;
  id?: string;
  /** Percorre todas as fotos do produto no hover. */
  loopImages?: boolean;
};

export function ProductCarousel({ title, products, href, id, loopImages = false }: Props) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [scroll, setScroll] = useState({ start: true, end: true, offset: 0, ratio: 1 });

  const update = () => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setScroll({
      start: track.scrollLeft <= 4,
      end: track.scrollLeft >= max - 4,
      offset: track.scrollLeft / track.scrollWidth,
      ratio: track.clientWidth / track.scrollWidth,
    });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    track?.scrollBy({ left: direction * track.clientWidth, behavior: "smooth" });
  };

  const arrow =
    "absolute top-[32%] z-10 hidden h-11 w-11 items-center justify-center rounded-full border border-ink/8 bg-white shadow-lg transition hover:bg-primary disabled:pointer-events-none disabled:opacity-0 md:flex";

  return (
    <section id={id} aria-label={title} className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-6 flex flex-col items-center gap-2 text-center">
            <h2 className="font-display text-2xl font-extrabold uppercase tracking-wide sm:text-3xl">
              {title}
            </h2>
            <span className="h-1.5 w-14 rounded-full bg-primary" />
            {href ? (
              <Link href={href} className="text-sm font-bold underline-offset-4 hover:underline">
                Ver todos
              </Link>
            ) : null}
          </div>
        </Reveal>

        <div className="relative">
          <ul
            ref={trackRef}
            onScroll={update}
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 py-3 md:mx-0 md:scroll-px-0 md:gap-4 md:px-0"
          >
            {products.map((product, index) => (
              <li
                key={product.slug}
                className="shrink-0 basis-[47%] snap-start md:basis-[calc((100%-2rem)/3)] xl:basis-[calc((100%-3rem)/4)]"
              >
                <Reveal className="h-full" delay={Math.min(index, 3) * 0.08}>
                  <ProductCard product={product} loopImages={loopImages} />
                </Reveal>
              </li>
            ))}
          </ul>
          <button type="button" aria-label="Anterior" disabled={scroll.start} onClick={() => move(-1)} className={`${arrow} -left-3`}>
            <Icon name="left" />
          </button>
          <button type="button" aria-label="Próximo" disabled={scroll.end} onClick={() => move(1)} className={`${arrow} -right-3`}>
            <Icon name="right" />
          </button>
        </div>

        {scroll.ratio < 0.999 ? (
          <div className="mx-auto mt-4 h-1 w-40 overflow-hidden rounded-full bg-ink/10" aria-hidden="true">
            <div
              className="h-full rounded-full bg-ink"
              style={{ width: `${scroll.ratio * 100}%`, marginLeft: `${scroll.offset * 100}%` }}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
