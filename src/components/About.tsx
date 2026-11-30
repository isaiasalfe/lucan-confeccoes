import Image from "next/image";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section id="sobre" className="bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-surface">
            <Image
              src="/images/products/post-nov17.jpg"
              alt="Equipe Lucan Confecções com uniformes personalizados"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            A empresa
          </p>
          <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
            Confecção local com presença em toda Lavras
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink/70">
            Desde {siteConfig.foundedYear}, a {siteConfig.name} transforma
            ideias em produtos que representam pessoas, marcas e empresas.
            Trabalhamos com uniformes escolares e profissionais, jalecos,
            camisetas personalizadas e acessórios com gravação sob medida.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink/70">
            Nosso diferencial está no atendimento próximo, na qualidade das
            peças e na flexibilidade para atender desde poucas unidades até
            pedidos maiores — com opções de pronta entrega e personalização.
          </p>

          <ul className="mt-8 grid grid-cols-2 gap-3">
            {siteConfig.values.map((value) => (
              <li
                key={value}
                className="rounded-2xl border border-ink/8 bg-surface px-4 py-3 text-sm font-semibold text-ink"
              >
                {value}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
