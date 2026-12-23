import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductCarousel } from "@/components/product/ProductCarousel";
import { ProductDetail, ProductDetailFromUrl } from "@/components/product/ProductDetail";
import { getProduct, getRelatedProducts, products } from "@/lib/catalog";

// Catálogo todo pré-renderizado: a navegação pode aguardar a página pronta, sem esqueleto.
export const instant = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/catalogo/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return { title: "Produto não encontrado" };
  }

  return {
    title: product.name,
    description: product.description,
    // Miniatura mostrada no WhatsApp quando o link é enviado.
    openGraph: { title: product.name, images: [product.colors[0].images.front] },
  };
}

export default async function ProductPage({ params }: PageProps<"/catalogo/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) notFound();

  return (
    <div className="pb-24 pt-4 lg:pb-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<ProductDetail product={product} />}>
          <ProductDetailFromUrl product={product} />
        </Suspense>
      </div>
      <ProductCarousel title="Você também pode gostar" products={getRelatedProducts(product)} />
    </div>
  );
}
