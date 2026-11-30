"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { testimonials } from "@/data/testimonials";
import { Reveal } from "@/components/Reveal";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} de 5 estrelas`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <span
          key={index}
          className={index < rating ? "text-amber-500" : "text-ink/20"}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const current = testimonials[index];

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % testimonials.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <section id="depoimentos" className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Depoimentos
              </p>
              <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
                O que nossos clientes dizem
              </h2>
            </div>
            <div className="rounded-3xl border border-ink/8 bg-white px-5 py-4">
              <p className="font-display text-3xl text-ink">
                {siteConfig.rating.value}
                <span className="text-lg text-ink/50">/5</span>
              </p>
              <p className="mt-1 text-sm text-ink/60">
                {siteConfig.rating.count}+ avaliações no {siteConfig.rating.source}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 overflow-hidden rounded-[2rem] border border-ink/8 bg-white p-8 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.id}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="max-w-3xl"
              >
                <Stars rating={current.rating} />
                <p className="mt-5 font-display text-2xl leading-snug text-ink sm:text-3xl">
                  “{current.text}”
                </p>
                <footer className="mt-6 text-sm text-ink/55">
                  {current.name} · Google
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            <div className="mt-8 flex flex-wrap items-center gap-2">
              {testimonials.map((item, itemIndex) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Ver depoimento ${itemIndex + 1}`}
                  onClick={() => setIndex(itemIndex)}
                  className={`h-2.5 rounded-full transition-all ${
                    itemIndex === index
                      ? "w-8 bg-accent"
                      : "w-2.5 bg-ink/15 hover:bg-ink/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
