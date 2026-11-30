import Link from "next/link";
import { siteConfig } from "@/data/site";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-ink/8 bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <p className="font-display text-2xl text-ink">{siteConfig.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/65">
            {siteConfig.description}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Navegação
          </p>
          <ul className="mt-4 space-y-2 text-sm text-ink/70">
            <li>
              <Link href="/#catalogo" className="hover:text-ink">
                Catálogo
              </Link>
            </li>
            <li>
              <Link href="/#sobre" className="hover:text-ink">
                Sobre
              </Link>
            </li>
            <li>
              <Link href="/#depoimentos" className="hover:text-ink">
                Depoimentos
              </Link>
            </li>
            <li>
              <Link href="/#contato" className="hover:text-ink">
                Contato
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Contato
          </p>
          <ul className="mt-4 space-y-2 text-sm text-ink/70">
            <li>{siteConfig.address.full}</li>
            <li>
              <a
                href={`tel:+${siteConfig.phone.number}`}
                className="hover:text-ink"
              >
                {siteConfig.phone.display}
              </a>
            </li>
            <li>
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink"
              >
                WhatsApp {siteConfig.whatsapp.display}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink"
              >
                Instagram {siteConfig.instagram.handle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink/8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-ink/50 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.name}. Todos os direitos
            reservados.
          </p>
          <p>Lavras · Minas Gerais</p>
        </div>
      </div>
    </footer>
  );
}
