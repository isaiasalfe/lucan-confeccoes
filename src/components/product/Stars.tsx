const STARS = "★★★★★";

export function Stars({ value, count }: { value: number; count?: number }) {
  const label = `Avaliação ${value.toLocaleString("pt-BR")} de 5${count ? `, ${count} avaliações` : ""}`;

  return (
    <span className="inline-flex items-center gap-1.5 text-sm" role="img" aria-label={label}>
      <span className="relative inline-block whitespace-nowrap tracking-[0.08em] text-ink/15" aria-hidden="true">
        {STARS}
        <span
          className="absolute inset-y-0 left-0 overflow-hidden text-[#f5a800]"
          style={{ width: `${(value / 5) * 100}%` }}
        >
          {STARS}
        </span>
      </span>
      {count ? <span className="text-xs text-ink/55">({count})</span> : null}
    </span>
  );
}
