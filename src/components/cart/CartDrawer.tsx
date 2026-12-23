"use client";

import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { clearCart, removeFromCart, setCartOpen, setQty, useCart, useCartOpen } from "@/lib/cart";
import { formatPrice, productHref } from "@/lib/catalog";
import { useDialog } from "@/lib/use-dialog";
import { getCartWhatsAppUrl } from "@/lib/whatsapp";

export function CartDrawer() {
  const open = useCartOpen();
  const { lines, count, subtotal, hasQuoteItems } = useCart();
  const close = () => setCartOpen(false);
  const dialog = useDialog(open, close);

  return (
    <dialog {...dialog} aria-labelledby="cart-title" className="drawer">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-ink/8 px-5 py-4">
          <h2 id="cart-title" className="font-display text-xl font-extrabold">
            Seu carrinho {count > 0 ? <span className="text-ink/50">({count})</span> : null}
          </h2>
          <button type="button" onClick={close} aria-label="Fechar carrinho" className="p-2">
            <Icon name="close" className="h-6 w-6" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-soft">
              <Icon name="bag" className="h-9 w-9" />
            </span>
            <p className="text-ink/65">Seu carrinho está vazio.</p>
            <Link href="/categoria/destaques" onClick={close} className="btn-primary h-11 px-6 text-sm">
              Ver destaques
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-ink/8 overflow-y-auto px-5">
              {lines.map((line) => (
                <li key={line.key} className="flex gap-4 py-4">
                  <Link
                    href={productHref(line.slug, line.colorId, line.size)}
                    onClick={close}
                    className="relative h-28 w-21 shrink-0 overflow-hidden rounded-2xl bg-surface"
                  >
                    <Image src={line.color.images.front} alt="" fill sizes="84px" className="object-cover" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={productHref(line.slug, line.colorId, line.size)}
                      onClick={close}
                      className="block text-sm font-bold leading-snug"
                    >
                      {line.product.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-ink/60">
                      {line.color.name}
                      {line.size ? ` · Tam. ${line.size}` : ""}
                    </p>
                    <p className="mt-1 text-sm font-extrabold">
                      {line.product.price === null ? "Sob orçamento" : formatPrice(line.product.price)}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-ink/12">
                        <button
                          type="button"
                          aria-label="Diminuir quantidade"
                          disabled={line.qty <= 1}
                          onClick={() => setQty(line.key, line.qty - 1)}
                          className="p-2 disabled:opacity-25"
                        >
                          <Icon name="minus" className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-8 text-center text-sm font-bold">{line.qty}</span>
                        <button
                          type="button"
                          aria-label="Aumentar quantidade"
                          onClick={() => setQty(line.key, line.qty + 1)}
                          className="p-2"
                        >
                          <Icon name="plus" className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remover ${line.product.name}`}
                        onClick={() => removeFromCart(line.key)}
                        className="p-2 text-ink/50 hover:text-red-600"
                      >
                        <Icon name="trash" className="h-4.5 w-4.5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="space-y-2.5 border-t border-ink/8 px-5 py-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-ink/65">Subtotal</span>
                <span className="font-display text-2xl font-extrabold">
                  {subtotal > 0 ? formatPrice(subtotal) : "Sob orçamento"}
                </span>
              </div>
              {hasQuoteItems && subtotal > 0 ? (
                <p className="text-xs text-ink/55">+ itens sob orçamento</p>
              ) : null}
              <a
                href={getCartWhatsAppUrl(lines, "compra")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3.5 text-sm font-bold text-white transition hover:bg-[#1ebe57]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Fechar compra no WhatsApp
              </a>
              <a
                href={getCartWhatsAppUrl(lines, "orcamento")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex py-3 text-sm"
              >
                Solicitar orçamento
              </a>
              <button type="button" onClick={clearCart} className="w-full py-1 text-xs text-ink/50 underline">
                Limpar carrinho
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
