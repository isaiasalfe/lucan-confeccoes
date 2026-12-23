"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CartButton } from "@/components/cart/CartButton";
import { Icon } from "@/components/Icons";
import { SearchDialog } from "@/components/layout/SearchDialog";
import { Logo } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { categories, getSegmentProducts, productHref, segments } from "@/lib/catalog";
import { useDialog } from "@/lib/use-dialog";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

const segmentImage = (slug: string) =>
  categories.find((category) => category.slug === slug)?.image ??
  getSegmentProducts(slug)[0]?.colors[0].images.front;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openSegment, setOpenSegment] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const menu = useDialog(menuOpen, closeMenu);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || openSegment !== null;

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition duration-300 ${
          solid ? "bg-white/85 shadow-sm backdrop-blur-lg" : "bg-transparent"
        }`}
      >
        <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6 lg:h-20 lg:grid-cols-[auto_1fr_auto] lg:px-8">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menu"
            className="justify-self-start p-2 lg:hidden"
          >
            <Icon name="menu" className="h-6 w-6" />
          </button>

          <Link href="/" aria-label="Lucan Confecções — página inicial">
            <Logo />
          </Link>

          <nav aria-label="Segmentos" className="hidden justify-center lg:flex">
            <ul className="flex items-center">
              {segments.map((segment) => {
                const open = openSegment === segment.slug;
                const close = () => setOpenSegment(null);
                return (
                  <li
                    key={segment.slug}
                    className="relative"
                    onPointerEnter={(event) => event.pointerType === "mouse" && setOpenSegment(segment.slug)}
                    onPointerLeave={close}
                    onFocus={() => setOpenSegment(segment.slug)}
                    onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && close()}
                    onKeyDown={(event) => event.key === "Escape" && close()}
                  >
                    <Link
                      href={`/categoria/${segment.slug}`}
                      onClick={close}
                      className="relative block px-2.5 py-3 text-xs font-extrabold uppercase tracking-wide xl:px-4"
                    >
                      {segment.label}
                      <span
                        className={`absolute inset-x-2.5 bottom-1 h-1 origin-left rounded-full bg-primary transition-transform duration-300 xl:inset-x-4 ${
                          open ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </Link>

                    <div
                      className={`absolute left-1/2 top-full w-[30rem] -translate-x-1/2 pt-2 transition duration-200 ${
                        open ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"
                      }`}
                    >
                      <div className="grid grid-cols-[1fr_10rem] gap-4 rounded-3xl bg-white p-4 shadow-[0_20px_50px_rgb(20_20_20/0.14)]">
                        <div>
                          <p className="px-2 text-xs text-ink/60">{segment.description}</p>
                          <ul className="mt-2">
                            {getSegmentProducts(segment.slug)
                              .slice(0, 5)
                              .map((product) => (
                                <li key={product.slug}>
                                  <Link
                                    href={productHref(product.slug)}
                                    onClick={close}
                                    className="block rounded-xl px-2 py-1.5 text-sm hover:bg-primary-soft"
                                  >
                                    {product.name}
                                  </Link>
                                </li>
                              ))}
                          </ul>
                          <Link
                            href={`/categoria/${segment.slug}`}
                            onClick={close}
                            className="mt-2 inline-flex items-center gap-1 px-2 text-sm font-extrabold"
                          >
                            Ver todos <Icon name="right" className="h-4 w-4" />
                          </Link>
                        </div>
                        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-surface">
                          <Image
                            src={segmentImage(segment.slug)}
                            alt=""
                            fill
                            sizes="160px"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1 justify-self-end">
            <button type="button" onClick={() => setSearchOpen(true)} aria-label="Buscar" className="rounded-full p-2 transition hover:bg-primary">
              <Icon name="search" className="h-6 w-6" />
            </button>
            <CartButton />
          </div>
        </div>
      </header>

      <dialog {...menu} aria-label="Menu" className="drawer drawer-left">
        <div className="flex h-full flex-col overflow-y-auto p-5">
          <div className="flex items-center justify-between">
            <Logo />
            <button type="button" onClick={closeMenu} aria-label="Fechar menu" className="p-2">
              <Icon name="close" className="h-6 w-6" />
            </button>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3">
            {segments.map((segment) => (
              <li key={segment.slug}>
                <Link href={`/categoria/${segment.slug}`} onClick={closeMenu} className="block">
                  <span className="relative block aspect-square overflow-hidden rounded-2xl bg-surface">
                    <Image src={segmentImage(segment.slug)} alt="" fill sizes="180px" className="object-cover object-top" />
                  </span>
                  <span className="mt-1.5 block text-center text-xs font-extrabold uppercase tracking-wide">
                    {segment.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <nav className="mt-6 flex flex-col gap-3 border-t border-ink/10 pt-5 text-sm font-semibold">
            <Link href="/#sobre" onClick={closeMenu}>Sobre</Link>
            <Link href="/#depoimentos" onClick={closeMenu}>Depoimentos</Link>
            <Link href="/#contato" onClick={closeMenu}>Contato</Link>
          </nav>
          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-sm font-bold text-white"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Falar no WhatsApp
          </a>
        </div>
      </dialog>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
