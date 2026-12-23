import type { ProductColor } from "@/lib/catalog";

type Props = {
  colors: ProductColor[];
  selected: string;
  onSelect: (colorId: string) => void;
  large?: boolean;
};

export function ColorSwatches({ colors, selected, onSelect, large = false }: Props) {
  return (
    <div
      role="group"
      aria-label="Cor"
      className={`flex flex-wrap ${large ? "gap-3" : "justify-center gap-2"}`}
    >
      {colors.map((color) => (
        <button
          key={color.id}
          type="button"
          title={color.name}
          aria-label={color.name}
          aria-pressed={color.id === selected}
          onClick={() => onSelect(color.id)}
          style={{ backgroundColor: color.hex }}
          className={`rounded-full border border-ink/15 ring-offset-2 transition hover:scale-110 aria-pressed:ring-2 aria-pressed:ring-ink ${
            large ? "h-9 w-9" : "h-5 w-5"
          }`}
        />
      ))}
    </div>
  );
}
