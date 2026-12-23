type Props = {
  sizes: string[];
  unavailable?: string[];
  selected: string | null;
  onSelect: (size: string) => void;
  large?: boolean;
};

export function SizeSelector({ sizes, unavailable = [], selected, onSelect, large = false }: Props) {
  return (
    <div
      role="group"
      aria-label="Tamanho"
      className={`flex flex-wrap ${large ? "gap-2" : "justify-center gap-1"}`}
    >
      {sizes.map((size) => {
        const soldOut = unavailable.includes(size);
        return (
          <button
            key={size}
            type="button"
            disabled={soldOut}
            aria-label={soldOut ? `${size} (indisponível)` : size}
            aria-pressed={size === selected}
            onClick={() => onSelect(size)}
            className={`rounded-full border border-ink/12 font-bold transition hover:border-ink aria-pressed:border-primary aria-pressed:bg-primary disabled:cursor-not-allowed disabled:border-transparent disabled:text-ink/30 disabled:line-through ${
              large ? "h-11 min-w-11 px-3 text-sm" : "h-7 min-w-7 px-1.5 text-[0.65rem]"
            }`}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}
