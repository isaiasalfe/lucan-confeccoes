"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { heroSlides } from "@/data/hero";
import { siteConfig } from "@/data/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

const SLIDE_MS = 5000;

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion || heroSlides.length <= 1) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroSlides.length);
    }, SLIDE_MS);

    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const current = heroSlides[index];

  return (
    <section
      id="inicio"
      className="relative isolate min-h-[100svh] overflow-hidden bg-white"
    >
      <div className="absolute inset-0 -z-10">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={current.src}
            className="absolute inset-0"
            initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              priority={index === 0}
              className="object-cover object-[center_20%] sm:object-center"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/88 to-white/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/25" />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-xl"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-display text-5xl leading-none tracking-tight text-ink sm:text-6xl lg:text-7xl">
            {siteConfig.shortName}
          </p>
          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.22em] text-accent">
            Confecções
          </p>
          <h1 className="mt-8 max-w-lg font-display text-3xl leading-tight text-ink sm:text-4xl">
            {siteConfig.tagline}
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink/70 sm:text-lg">
            Personalizamos produtos para sua vida e seu negócio — uniformes,
            jalecos e itens sob medida com qualidade de Lavras.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/#catalogo"
              className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-ink/90"
            >
              Ver catálogo
            </Link>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/80 px-6 py-3 text-sm font-semibold text-ink backdrop-blur transition hover:border-accent/40 hover:text-accent"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              Falar no WhatsApp
            </a>
          </div>
        </motion.div>

        <motion.div
          className="mt-14 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
        >
          {siteConfig.values.map((value) => (
            <div
              key={value}
              className="rounded-2xl border border-ink/8 bg-white/75 px-3 py-3 text-center backdrop-blur"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/75">
                {value}
              </p>
            </div>
          ))}
        </motion.div>

        <div className="mt-10 flex items-center gap-2">
          {heroSlides.map((slide, slideIndex) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Ir para imagem ${slideIndex + 1}`}
              aria-current={slideIndex === index ? "true" : undefined}
              onClick={() => setIndex(slideIndex)}
              className={`h-2 rounded-full transition-all ${
                slideIndex === index
                  ? "w-8 bg-accent"
                  : "w-2 bg-ink/20 hover:bg-ink/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
