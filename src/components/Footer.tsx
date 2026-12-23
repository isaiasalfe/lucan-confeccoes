import Link from "next/link";
import { Logo } from "@/components/Logo";
import { siteConfig } from "@/data/site";
import { segments } from "@/lib/catalog";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t-4 border-primary bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/65">
            {siteConfig.description}
          </p>
        </div>

        <div>
          <p className="eyebrow">Produtos</p>
          <ul className="mt-4 space-y-2 text-sm text-ink/70">
            {segments.map((segment) => (
              <li key={segment.slug}>
                <Link href={`/categoria/${segment.slug}`} className="hover:text-ink">
                  {segment.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">A loja</p>
          <ul className="mt-4 space-y-2 text-sm text-ink/70">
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
          <p className="eyebrow">Contato</p>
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
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 pb-24 pt-5 text-xs text-ink/50 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 lg:pb-5">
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
