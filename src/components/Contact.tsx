import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function Contact() {
  return (
    <section id="contato" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Contato
          </p>
          <h2 className="mt-3 max-w-xl font-display text-3xl text-ink sm:text-4xl">
            Visite a loja ou fale conosco agora
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="space-y-6 rounded-[2rem] border border-ink/8 bg-surface p-7 sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Endereço
                </p>
                <p className="mt-2 text-base text-ink">{siteConfig.address.full}</p>
                <a
                  href={siteConfig.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-sm font-semibold text-accent hover:underline"
                >
                  Abrir no Google Maps
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Horários
                </p>
                <ul className="mt-2 space-y-1 text-sm text-ink/75">
                  {siteConfig.hours.map((item) => (
                    <li key={item.days} className="flex justify-between gap-4">
                      <span>{item.days}</span>
                      <span className="font-medium text-ink">{item.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2 text-sm text-ink/75">
                <p>
                  Telefone:{" "}
                  <a
                    href={`tel:+${siteConfig.phone.number}`}
                    className="font-semibold text-ink hover:text-accent"
                  >
                    {siteConfig.phone.display}
                  </a>
                </p>
                <p>
                  E-mail:{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-semibold text-ink hover:text-accent"
                  >
                    {siteConfig.email}
                  </a>
                </p>
                <p>
                  Instagram:{" "}
                  <a
                    href={siteConfig.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-ink hover:text-accent"
                  >
                    {siteConfig.instagram.handle}
                  </a>
                </p>
              </div>

              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1ebe57]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Solicitar orçamento no WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="overflow-hidden rounded-[2rem] border border-ink/8 bg-surface">
              <iframe
                title={`Mapa da ${siteConfig.name}`}
                src={siteConfig.address.mapsEmbed}
                className="h-[360px] w-full border-0 sm:h-full sm:min-h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
