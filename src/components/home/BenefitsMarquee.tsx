"use client";

import { useEffect, useRef } from "react";
import { Icon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

/** Mesma velocidade da animação anterior: metade da faixa em 32 s. */
const SPEED = 45;

export function BenefitsMarquee() {
  const track = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLUListElement>(null);
  const offset = useRef(0);
  const hovering = useRef(false);
  const drag = useRef<{ id: number; x: number; origin: number; moved: boolean } | null>(null);

  useEffect(() => {
    const node = track.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = performance.now();

    const loopWidth = () => first.current?.offsetWidth ?? 0;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const loop = loopWidth();
      const paused = drag.current !== null || hovering.current || reduced.matches;
      if (!paused && loop > 0) offset.current += SPEED * dt;
      if (loop > 0) {
        offset.current = ((offset.current % loop) + loop) % loop;
        node.style.transform = `translate3d(${-offset.current}px, 0, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const endDrag = (event: React.PointerEvent<HTMLElement>) => {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    drag.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <section
      aria-label="Vantagens"
      className="marquee-area cursor-grab touch-pan-y overflow-hidden border-b border-ink/8 bg-white py-5 select-none active:cursor-grabbing"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") hovering.current = true;
      }}
      onPointerLeave={() => {
        hovering.current = false;
      }}
      onPointerDown={(event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        drag.current = { id: event.pointerId, x: event.clientX, origin: offset.current, moved: false };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        const current = drag.current;
        if (!current || current.id !== event.pointerId) return;
        const distance = event.clientX - current.x;
        if (Math.abs(distance) > 3) current.moved = true;
        offset.current = current.origin - distance;
      }}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {/* Duas cópias idênticas: ao chegar no fim da primeira, a faixa volta sem emenda. */}
      <div ref={track} className="flex w-max will-change-transform">
        {[false, true].map((copy) => (
          <ul
            key={String(copy)}
            ref={copy ? undefined : first}
            aria-hidden={copy}
            className="flex shrink-0"
          >
            {siteConfig.benefits.map((benefit) => (
              <li
                key={`${benefit.title}-${benefit.text}`}
                className="flex w-60 items-center gap-3 px-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary">
                  <Icon name={benefit.icon} className="h-6 w-6" />
                </span>
                <span className="leading-tight">
                  <span className="block text-xs font-extrabold uppercase tracking-wide">
                    {benefit.title}
                  </span>
                  <span className="block text-xs text-ink/60">{benefit.text}</span>
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
