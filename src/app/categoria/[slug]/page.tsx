import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/Reveal";
import { getSegmentProducts, segments } from "@/lib/catalog";

// Catálogo todo pré-renderizado: a navegação pode aguardar a página pronta, sem esqueleto.
export const instant = false;

export function generateStaticParams() {
  return segments.map((segment) => ({ slug: segment.slug }));
}

export async function generateMetadata({ params }: PageProps<"/categoria/[slug]">) {
  const { slug } = await params;
  const segment = segments.find((item) => item.slug === slug);

  return segment
    ? { title: segment.label, description: segment.description }
    : { title: "Categoria não encontrada" };
}

export default async function CategoryPage({ params }: PageProps<"/categoria/[slug]">) {
  const { slug } = await params;
  const segment = segments.find((item) => item.slug === slug);

  if (!segment) notFound();

  const items = getSegmentProducts(segment.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <header className="text-center">
        <h1 className="font-display text-4xl font-extrabold uppercase sm:text-5xl">{segment.label}</h1>
        <span className="mx-auto mt-3 block h-1.5 w-14 rounded-full bg-primary" />
        <p className="mt-3 text-ink/65">{segment.description}</p>
      </header>

      <nav aria-label="Outros segmentos" className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-2 sm:justify-center">
        {segments.map((item) => (
          <Link
            key={item.slug}
            href={`/categoria/${item.slug}`}
            aria-current={item.slug === slug ? "page" : undefined}
            className="shrink-0 rounded-full border border-ink/12 px-4 py-2 text-sm font-bold transition hover:border-ink aria-[current=page]:border-primary aria-[current=page]:bg-primary"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-4 xl:grid-cols-4">
        {items.map((product, index) => (
          <li key={product.slug}>
            <Reveal className="h-full" delay={(index % 4) * 0.08}>
              <ProductCard product={product} loopImages={slug === "destaques"} />
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
