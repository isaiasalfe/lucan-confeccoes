import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { BenefitsMarquee } from "@/components/home/BenefitsMarquee";
import { CategoryTiles } from "@/components/home/CategoryTiles";
import { CustomCta } from "@/components/home/CustomCta";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { ProductCarousel } from "@/components/product/ProductCarousel";
import { Testimonials } from "@/components/Testimonials";
import { getSegmentProducts, segments } from "@/lib/catalog";

function Shelf({ slug }: { slug: string }) {
  const segment = segments.find((item) => item.slug === slug);
  if (!segment) return null;

  return (
    <ProductCarousel
      id={slug}
      title={segment.label}
      href={`/categoria/${slug}`}
      products={getSegmentProducts(slug)}
      loopImages={slug === "destaques"}
    />
  );
}

export default function Home() {
  return (
    <>
      <HeroCarousel />
      <BenefitsMarquee />
      <Shelf slug="destaques" />
      <CategoryTiles slugs={["jalecos", "uniformes", "esportes"]} />
      <Shelf slug="jalecos" />
      <Shelf slug="uniformes" />
      <CustomCta />
      <Shelf slug="esportes" />
      <Shelf slug="personalizados" />
      <Shelf slug="acessorios" />
      <Testimonials />
      <About />
      <Contact />
    </>
  );
}
