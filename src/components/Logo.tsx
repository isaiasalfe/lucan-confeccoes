/** Logotipo em texto (nítido em qualquer resolução). Troque por um SVG oficial quando houver. */
export function Logo() {
  return (
    <span className="inline-flex flex-col items-center leading-none">
      <span className="font-display text-2xl font-extrabold tracking-[0.14em] text-ink">
        LUCAN
      </span>
      <span className="mt-0.5 bg-primary px-1.5 py-0.5 text-[0.5rem] font-extrabold uppercase tracking-[0.34em] text-ink">
        Confecções
      </span>
    </span>
  );
}
