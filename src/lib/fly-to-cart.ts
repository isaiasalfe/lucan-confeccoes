/** Anima uma miniatura "voando" da foto do produto até o ícone do carrinho. */
export function flyToCart(from: HTMLElement | null) {
  if (!from || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const target = document.querySelector<HTMLElement>("[data-cart-target]");
  const photo = [...from.querySelectorAll<HTMLImageElement>("img.media-front")].at(-1);
  if (!target || !photo) return;

  const start = from.getBoundingClientRect();
  const end = target.getBoundingClientRect();
  const width = Math.min(start.width, 140);
  const height = width * (4 / 3);

  const ghost = document.createElement("img");
  ghost.src = photo.currentSrc || photo.src;
  ghost.alt = "";
  Object.assign(ghost.style, {
    position: "fixed",
    left: `${start.left + (start.width - width) / 2}px`,
    top: `${start.top + (start.height - height) / 2}px`,
    width: `${width}px`,
    height: `${height}px`,
    objectFit: "cover",
    borderRadius: "1rem",
    pointerEvents: "none",
    zIndex: "60",
    boxShadow: "0 12px 30px rgb(0 0 0 / .2)",
  });
  document.body.append(ghost);

  const dx = end.left + end.width / 2 - (start.left + start.width / 2);
  const dy = end.top + end.height / 2 - (start.top + start.height / 2);

  ghost
    .animate(
      [
        { transform: "translate(0, 0) scale(1)", opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) scale(.12)`, opacity: 0.4 },
      ],
      { duration: 750, easing: "cubic-bezier(.5, -0.1, .3, 1)" },
    )
    .finished.finally(() => ghost.remove());
}
