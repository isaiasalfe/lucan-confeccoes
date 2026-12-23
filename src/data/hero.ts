/**
 * Slides do banner principal.
 * `image` é usada em telas largas (2400x1200) e `mobileImage` no celular (1080x1440).
 * O texto fica sobre a parte de baixo da foto: deixe rostos e detalhes acima do meio.
 * No celular, só o título e os botões aparecem.
 */

export type HeroSlide = {
  image: string;
  mobileImage: string;
  alt: string;
  eyebrow: string;
  title: string;
  text: string;
  cta: { label: string; href: string };
};

export const heroSlides: HeroSlide[] = [
  {
    image: "/images/hero/saude.webp",
    mobileImage: "/images/hero/saude-mobile.webp",
    alt: "Profissionais da saúde de jaleco em um consultório",
    eyebrow: "Linha saúde",
    title: "Jalecos com o seu nome",
    text: "Modelagem acinturada ou clássica, em gabardine e oxford, com bordado sob medida.",
    cta: { label: "Ver jalecos", href: "/categoria/jalecos" },
  },
  {
    image: "/images/hero/esportes.webp",
    mobileImage: "/images/hero/esportes-mobile.webp",
    alt: "Jogador de basquete de costas com regata vermelha",
    eyebrow: "Linha esportes",
    title: "Vista o seu time",
    text: "Camisas, regatas e moletons com nome, número e escudo.",
    cta: { label: "Ver esportes", href: "/categoria/esportes" },
  },
  {
    image: "/images/hero/uniformes.webp",
    mobileImage: "/images/hero/uniformes-mobile.webp",
    alt: "Profissional de uniforme azul-claro lendo uma prancheta",
    eyebrow: "Uniformes",
    title: "Conforto para o dia inteiro",
    text: "Uniformes para saúde, escolas e empresas, em Lavras e região.",
    cta: { label: "Ver uniformes", href: "/categoria/uniformes" },
  },
];
