"use client";

import Link from "next/link";
import { getImageProps } from "next/image";
import { useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { heroSlides, type HeroSlide } from "@/data/hero";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const swipeStart = useRef<number | null>(null);
  const total = heroSlides.length;

  const go = (next: number) => setIndex((next + total) % total);

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Destaques da loja"
      className={`touch-pan-y ${paused ? "hero-paused" : ""}`}
      onPointerDown={(event) => {
        swipeStart.current = event.clientX;
      }}
      onPointerUp={(event) => {
        if (swipeStart.current === null) return;
        const distance = event.clientX - swipeStart.current;
        swipeStart.current = null;
        if (Math.abs(distance) > 50) go(index + (distance < 0 ? 1 : -1));
      }}
    >
      <h1 className="sr-only">Lucan Confecções — uniformes, jalecos e personalizados em Lavras</h1>

      {/* proporção dos arquivos; em telas baixas limita a altura para o texto não sumir da dobra */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface md:aspect-[2/1] md:max-h-[calc(100svh-7.25rem)]">
        {heroSlides.map((slide, slideIndex) => (
          <SlideImage
            key={slide.image}
            slide={slide}
            active={slideIndex === index}
            first={slideIndex === 0}
          />
        ))}

        {/* gradiente só embaixo, para o texto: o restante da foto fica com as cores originais */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-[linear-gradient(to_top,var(--primary),rgb(255_209_0/0.85)_25%,rgb(255_209_0/0.5)_60%,rgb(255_209_0/0))] md:h-[36%]"
        />

        {/* os textos ocupam a mesma célula e se alinham pela base */}
        <div className="absolute inset-x-0 bottom-8 grid items-end">
          {heroSlides.map((slide, slideIndex) => (
            <SlideCaption
              key={slide.image}
              slide={slide}
              active={slideIndex === index}
              onHoverChange={setPaused}
            />
          ))}
        </div>

        <div className="absolute inset-x-0 bottom-1 flex justify-center gap-2">
          {heroSlides.map((slide, slideIndex) => (
            <button
              key={slide.image}
              type="button"
              aria-label={`Ir para o slide ${slideIndex + 1} de ${total}`}
              aria-current={slideIndex === index}
              onClick={() => go(slideIndex)}
              className="py-2"
            >
              <span className="block h-1.5 w-10 overflow-hidden rounded-full bg-ink/25">
                {slideIndex === index ? (
                  <span
                    className="hero-progress block h-full rounded-full bg-ink"
                    onAnimationEnd={() => go(index + 1)}
                  />
                ) : null}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

type SlideImageProps = {
  slide: HeroSlide;
  active: boolean;
  first: boolean;
};

function SlideImage({ slide, active, first }: SlideImageProps) {
  const common = { alt: slide.alt, sizes: "100vw", quality: 85 };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: slide.image, width: 2400, height: 1200 });
  const { props: mobile } = getImageProps({
    ...common,
    src: slide.mobileImage,
    width: 1080,
    height: 1440,
  });

  return (
    <div
      className={`hero-slide absolute inset-0 transition-opacity duration-1000 ${
        active ? "opacity-100" : "opacity-0"
      }`}
      data-active={active}
      aria-hidden={!active}
    >
      <picture>
        <source media="(min-width: 768px)" srcSet={desktop} sizes="100vw" />
        <img
          {...mobile}
          alt={slide.alt}
          loading={first ? "eager" : "lazy"}
          fetchPriority={first ? "high" : "auto"}
          draggable={false}
          className="hero-media absolute inset-0 h-full w-full object-cover object-top"
        />
      </picture>
    </div>
  );
}

type SlideCaptionProps = {
  slide: HeroSlide;
  active: boolean;
  onHoverChange: (hovering: boolean) => void;
};

function SlideCaption({ slide, active, onHoverChange }: SlideCaptionProps) {
  return (
    <div
      // o texto que sai some rápido, para não se sobrepor ao que entra
      className={`hero-slide mx-auto flex w-full max-w-7xl flex-col items-center gap-3 px-4 text-center transition-opacity [grid-area:1/1] sm:px-6 md:flex-row md:items-end md:justify-between md:gap-5 md:pl-8 md:pr-24 md:text-left min-[1440px]:pr-8 ${
        active ? "duration-300" : "pointer-events-none opacity-0 duration-200"
      }`}
      data-active={active}
      inert={!active}
      onPointerEnter={(event) => event.pointerType === "mouse" && onHoverChange(true)}
      onPointerLeave={() => onHoverChange(false)}
    >
      <div>
        <p className="rise hidden text-xs font-extrabold uppercase tracking-[0.18em] [animation-delay:0.25s]! md:block">
          {slide.eyebrow}
        </p>
        <p className="rise mt-1 font-display text-2xl font-extrabold leading-tight [animation-delay:0.35s]! md:text-4xl lg:text-5xl">
          {slide.title}
        </p>
        {/* no celular o parágrafo some, para o gradiente não cobrir as pessoas */}
        <p className="rise mt-2 hidden max-w-xl text-base font-medium leading-relaxed [animation-delay:0.45s]! md:block">
          {slide.text}
        </p>
      </div>
      <div className="rise flex shrink-0 flex-wrap justify-center gap-3 [animation-delay:0.55s]!">
        <Link
          href={slide.cta.href}
          className="inline-flex h-11 items-center rounded-full bg-ink px-6 text-sm font-bold text-white transition hover:bg-ink/85 md:h-12 md:px-7"
        >
          {slide.cta.label}
        </Link>
        <a
          href={getGeneralWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-bold shadow-sm transition hover:shadow-md md:h-12"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
