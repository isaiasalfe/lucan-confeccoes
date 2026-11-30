import { Reveal } from "@/components/Reveal";

const features = [
  {
    title: "Pronta entrega",
    text: "Variedade de peças disponíveis para você experimentar e levar com praticidade.",
  },
  {
    title: "Personalização",
    text: "Bordado, estampa e gravação a laser para marcas, escolas e uso pessoal.",
  },
  {
    title: "Qualidade",
    text: "Tecidos selecionados e acabamento cuidadoso — o uniforme precisa durar.",
  },
  {
    title: "Atendimento próximo",
    text: "Orientação de tamanhos, ajustes e orçamentos com atenção de verdade.",
  },
];

export function Features() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Por que a Lucan
          </p>
          <h2 className="mt-3 max-w-xl font-display text-3xl text-ink sm:text-4xl">
            Confecção com cuidado em cada detalhe
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 0.06}>
              <article className="h-full border-t border-accent/30 pt-5">
                <h3 className="font-display text-xl text-ink">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">
                  {feature.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
