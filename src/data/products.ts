/**
 * ============================================================================
 * CATÁLOGO — como incluir ou alterar produtos
 * ============================================================================
 * 1. Coloque a imagem em: public/images/products/seu-arquivo.jpg
 * 2. Adicione (ou edite) um objeto neste array `products`
 * 3. Use um `slug` único em kebab-case (vira a URL /catalogo/slug)
 * 4. Escolha uma `categoryId` existente em `categories` (ou crie uma nova)
 * 5. Salve o arquivo — o site atualiza sozinho
 *
 * Campos:
 * - id: string única
 * - slug: URL do produto
 * - name: nome exibido
 * - categoryId: id da categoria
 * - shortDescription: texto do card
 * - description: texto da página do produto
 * - image: caminho público (/images/products/...)
 * - featured: aparece em destaque no filtro "Destaques"
 * - tags: opcional, busca/filtros futuros
 */

export type CategoryId =
  | "jalecos"
  | "uniformes"
  | "personalizados"
  | "acessorios";

export type Category = {
  id: CategoryId;
  label: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  categoryId: CategoryId;
  shortDescription: string;
  description: string;
  image: string;
  featured?: boolean;
  tags?: string[];
};

export const categories: Category[] = [
  { id: "jalecos", label: "Jalecos" },
  { id: "uniformes", label: "Uniformes" },
  { id: "personalizados", label: "Personalizados" },
  { id: "acessorios", label: "Acessórios" },
];

export const products: Product[] = [
  {
    id: "jaleco-gabardine-acinturado",
    slug: "jaleco-gabardine-acinturado",
    name: "Jaleco Gabardine Acinturado",
    categoryId: "jalecos",
    shortDescription:
      "Modelagem acinturada em gabardine — elegância e caimento profissional.",
    description:
      "Jaleco em gabardine com modelagem acinturada, ideal para quem busca um visual mais marcado e sofisticado. Disponível para personalização com bordado ou estampa. Solicite orçamento pelo WhatsApp e informe tamanho e detalhes desejados.",
    image: "/images/products/jaleco-gabardine-acinturado.jpg",
    featured: true,
    tags: ["saúde", "gabardine", "acinturado"],
  },
  {
    id: "jaleco-oxford-acinturado",
    slug: "jaleco-oxford-acinturado",
    name: "Jaleco Oxford Acinturado",
    categoryId: "jalecos",
    shortDescription:
      "Oxford leve e acinturado — conforto no dia a dia profissional.",
    description:
      "Jaleco em tecido oxford com corte acinturado. Combina leveza, respirabilidade e visual moderno. Perfeito para clínicas, laboratórios e atendimento. Personalizamos com o logo da sua instituição.",
    image: "/images/products/jaleco-oxford-acinturado.jpg",
    featured: true,
    tags: ["saúde", "oxford", "acinturado"],
  },
  {
    id: "jaleco-gabardine",
    slug: "jaleco-gabardine",
    name: "Jaleco Gabardine",
    categoryId: "jalecos",
    shortDescription:
      "Clássico em gabardine — durabilidade e acabamento impecável.",
    description:
      "Jaleco tradicional em gabardine, resistente e com ótimo caimento. Opção versátil para profissionais da saúde e áreas técnicas. Pronta entrega conforme disponibilidade de tamanhos e cores.",
    image: "/images/products/jaleco-gabardine.jpg",
    featured: true,
    tags: ["saúde", "gabardine"],
  },
  {
    id: "jaleco-oxford",
    slug: "jaleco-oxford",
    name: "Jaleco Oxford",
    categoryId: "jalecos",
    shortDescription: "Oxford clássico — leveza e praticidade no trabalho.",
    description:
      "Jaleco em oxford de modelagem tradicional. Ideal para uso contínuo, com toque suave e fácil manutenção. Peça orçamento com personalização sob medida.",
    image: "/images/products/jaleco-oxford.jpg",
    tags: ["saúde", "oxford"],
  },
  {
    id: "jalecos-variados",
    slug: "jalecos",
    name: "Linha de Jalecos",
    categoryId: "jalecos",
    shortDescription:
      "Variedade de modelos e tecidos — encontre o jaleco ideal.",
    description:
      "Linha completa de jalecos com diferentes modelagens e tecidos. Atendemos pronta entrega e encomendas personalizadas. Fale conosco no WhatsApp para indicar o modelo, tamanho e tipo de personalização.",
    image: "/images/products/jalecos.jpg",
    tags: ["saúde"],
  },
  {
    id: "uniforme-escolar",
    slug: "uniforme-escolar",
    name: "Uniforme Escolar",
    categoryId: "uniformes",
    shortDescription:
      "Uniformes escolares com qualidade e cuidado no acabamento.",
    description:
      "Uniformes escolares confeccionados com atenção ao caimento e à durabilidade. Atendemos escolas e famílias em Lavras e região. Solicite orçamento informando escola, peças e tamanhos.",
    image: "/images/products/post-oct12.jpg",
    featured: true,
    tags: ["escolar"],
  },
  {
    id: "terceirao",
    slug: "terceirao",
    name: "Linha Terceirão",
    categoryId: "uniformes",
    shortDescription:
      "Peças especiais para o terceiro ano — marque esse momento.",
    description:
      "Linha Terceirão com peças personalizadas para celebrar a conclusão do ensino médio. Camisetas, moletons e kits sob medida para turmas. Envie a arte ou ideia pelo WhatsApp.",
    image: "/images/products/terceirao.jpg",
    featured: true,
    tags: ["escolar", "terceirão"],
  },
  {
    id: "linha-ufla",
    slug: "linha-ufla",
    name: "Linha UFLA",
    categoryId: "personalizados",
    shortDescription:
      "Peças personalizadas para a comunidade universitária da UFLA.",
    description:
      "Linha inspirada e personalizada para a comunidade da UFLA. Camisetas e itens com identidade visual sob demanda. Ideal para cursos, atleticas e eventos acadêmicos.",
    image: "/images/products/linha-ufla.jpg",
    featured: true,
    tags: ["ufla", "universitário"],
  },
  {
    id: "camiseta-algodao-egipcio",
    slug: "camiseta-algodao-egipcio",
    name: "Camiseta Algodão Egípcio",
    categoryId: "personalizados",
    shortDescription:
      "Algodão egípcio, modelagem slim e costura reforçada.",
    description:
      "Camiseta em algodão egípcio com toque suave, modelagem slim, alta durabilidade e costura reforçada de ombro a ombro. Excelente para personalização de marcas e empresas.",
    image: "/images/products/post-oct07.jpg",
    featured: true,
    tags: ["camiseta", "algodão"],
  },
  {
    id: "oversized-suedine",
    slug: "oversized-suedine",
    name: "Oversized Suedine",
    categoryId: "personalizados",
    shortDescription: "Caimento oversized em suedine — estilo e conforto.",
    description:
      "Camiseta oversized em suedine, com visual contemporâneo e conforto no dia a dia. Personalizamos com estampas e logos conforme o seu projeto.",
    image: "/images/products/post-sep26.jpg",
    tags: ["camiseta", "oversized", "suedine"],
  },
  {
    id: "uniforme-corporativo",
    slug: "uniforme-corporativo",
    name: "Uniforme Corporativo",
    categoryId: "uniformes",
    shortDescription:
      "Polos e uniformes para empresas, eventos e equipes.",
    description:
      "Uniformes corporativos personalizados para empresas, feiras e equipes. Do polo ao conjunto completo, com bordado ou estampa da sua marca. Conte-nos a quantidade e o prazo desejado.",
    image: "/images/products/post-nov17.jpg",
    featured: true,
    tags: ["empresa", "polo"],
  },
  {
    id: "garrafa-termica",
    slug: "garrafa-termica",
    name: "Garrafa Térmica Personalizada",
    categoryId: "acessorios",
    shortDescription:
      "Garrafa térmica com gravação a laser personalizada.",
    description:
      "Garrafa térmica de alta performance com personalização a laser — logo, nome ou arte sob medida. Ideal para brindes, times e uso diário. Solicite orçamento com a arte desejada.",
    image: "/images/products/hero-garrafa.jpg",
    featured: true,
    tags: ["garrafa", "laser", "brinde"],
  },
  {
    id: "garrafa-dtf-uv",
    slug: "garrafa-dtf-uv",
    name: "Garrafa DTF UV",
    categoryId: "acessorios",
    shortDescription:
      "Personalização DTF UV com cores vibrantes e alta definição.",
    description:
      "Garrafas com impressão DTF UV — cores intensas e detalhes nítidos. Ótima opção para artes coloridas e identidades visuais marcantes. Fale conosco para tirar dúvidas sobre arte e prazo.",
    image: "/images/products/post-garrafa-2.jpg",
    tags: ["garrafa", "dtf", "uv"],
  },
  {
    id: "copo-termico",
    slug: "copo-termico",
    name: "Copo Térmico Personalizado",
    categoryId: "acessorios",
    shortDescription:
      "Copo térmico com gravação personalizada para o dia a dia.",
    description:
      "Copo térmico selecionado com foco em performance e acabamento, personalizado a laser ou conforme a técnica ideal para a sua arte. Perfeito para presente, brinde corporativo ou uso pessoal.",
    image: "/images/products/hero-garrafa.jpg",
    featured: true,
    tags: ["copo", "laser", "brinde"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getCategoryLabel(categoryId: CategoryId): string {
  return categories.find((category) => category.id === categoryId)?.label ?? "";
}

export function getRelatedProducts(
  product: Product,
  limit = 3,
): Product[] {
  return products
    .filter(
      (item) =>
        item.id !== product.id && item.categoryId === product.categoryId,
    )
    .slice(0, limit);
}
