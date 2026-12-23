import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function CustomCta() {
  return (
    <section className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-center gap-6 rounded-[2rem] bg-primary px-6 py-12 text-center md:flex-row md:justify-between md:px-12 md:text-left">
            <div>
              <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Personalize o seu</h2>
              <p className="mt-2 max-w-xl text-ink/80">
                Envie a arte, o logo ou só a ideia. Fazemos bordado, estampa e gravação a laser para
                equipes, turmas e empresas.
              </p>
            </div>
            <a
              href={getGeneralWhatsAppUrl(
                "Olá! Quero um orçamento de personalização. Vou enviar a minha ideia:",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-bold text-white transition hover:scale-105"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Enviar minha arte
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
