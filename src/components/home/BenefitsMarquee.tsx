import { Icon } from "@/components/Icons";
import { siteConfig } from "@/data/site";

export function BenefitsMarquee() {
  // Duas cópias idênticas: a animação anda 50% e recomeça sem emenda.
  return (
    <section aria-label="Vantagens" className="marquee-area overflow-hidden border-b border-ink/8 bg-white py-5">
      <div className="marquee flex w-max">
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy} className="flex shrink-0">
            {siteConfig.benefits.map((benefit) => (
              <li key={benefit.title} className="flex w-60 items-center gap-3 px-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary">
                  <Icon name={benefit.icon} className="h-6 w-6" />
                </span>
                <span className="leading-tight">
                  <span className="block text-xs font-extrabold uppercase tracking-wide">{benefit.title}</span>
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
