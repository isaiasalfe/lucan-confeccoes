import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import {
  getCategoryLabel,
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/data/products";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  getAbsoluteProductUrl,
  getProductWhatsAppUrl,
} from "@/lib/whatsapp";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/catalogo/[slug]">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Produto não encontrado" };
  }

  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/catalogo/[slug]">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const related = getRelatedProducts(product);
  const productUrl = getAbsoluteProductUrl(product.slug);
  const whatsappUrl = getProductWhatsAppUrl(product, productUrl);

  return (
    <div className="bg-white pb-20 pt-24 sm:pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#catalogo"
          className="text-sm font-semibold text-ink/60 transition hover:text-accent"
        >
          ← Voltar ao catálogo
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-surface">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {getCategoryLabel(product.categoryId)}
            </p>
            <h1 className="mt-3 font-display text-4xl text-ink sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink/70">
              {product.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1ebe57]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Solicitar orçamento
              </a>
              <Link
                href="/#catalogo"
                className="inline-flex items-center justify-center rounded-full border border-ink/12 px-6 py-3.5 text-sm font-semibold text-ink transition hover:border-ink/30"
              >
                Ver mais produtos
              </Link>
            </div>

            <p className="mt-6 text-sm text-ink/50">
              O WhatsApp abre com uma mensagem pronta contendo o nome do produto
              e o link desta página.
            </p>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mt-20">
            <h2 className="font-display text-2xl text-ink sm:text-3xl">
              Você também pode gostar
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
