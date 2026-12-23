import { formatPrice, getInstallments } from "@/lib/catalog";

export function Price({ price, large = false }: { price: number | null; large?: boolean }) {
  const installments = price === null ? null : getInstallments(price);

  return (
    <div>
      <p className={`font-display font-extrabold text-ink ${large ? "text-4xl" : "text-lg sm:text-xl"}`}>
        {price === null ? "Sob orçamento" : formatPrice(price)}
      </p>
      <p className={`text-ink/60 ${large ? "mt-1 text-sm" : "text-[0.7rem] sm:text-xs"}`}>
        {price === null ? (
          "Consulte pelo WhatsApp"
        ) : installments ? (
          <>
            até <strong className="text-ink">{installments.count}x</strong> de{" "}
            <strong className="text-ink">{formatPrice(installments.value)}</strong> sem juros
          </>
        ) : (
          "à vista"
        )}
      </p>
    </div>
  );
}
