"use client";

import { Icon } from "@/components/Icons";
import { setCartOpen, useCart } from "@/lib/cart";

export function CartButton() {
  const { count } = useCart();

  return (
    <button
      type="button"
      data-cart-target
      onClick={() => setCartOpen(true)}
      aria-label={`Abrir carrinho, ${count} ${count === 1 ? "item" : "itens"}`}
      className="relative rounded-full p-2 transition hover:bg-primary"
    >
      <Icon name="bag" className="h-6 w-6" />
      {count > 0 ? (
        // key={count} reinicia a animação a cada mudança
        <span
          key={count}
          className="bump absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[0.65rem] font-extrabold text-primary"
        >
          {count}
        </span>
      ) : null}
    </button>
  );
}
