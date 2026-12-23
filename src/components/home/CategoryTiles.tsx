import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { categories } from "@/lib/catalog";

export function CategoryTiles({ slugs }: { slugs: string[] }) {
  const tiles = categories.filter((category) => slugs.includes(category.slug));

  return (
    <section aria-label="Segmentos" className="py-6">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
        {tiles.map((tile, index) => (
          <Reveal key={tile.slug} delay={index * 0.08}>
            <Link
              href={`/categoria/${tile.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-surface transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgb(20_20_20/0.14)]"
            >
              <Image
                src={tile.image}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover object-top transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-center text-white">
                <h2 className="font-display text-3xl font-extrabold uppercase">{tile.label}</h2>
                <p className="mt-1 text-sm text-white/85">{tile.description}</p>
                <span className="btn-primary mt-4 h-10 px-6 text-sm">Saiba mais</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
