/**
 * Dados gerais da empresa.
 * Altere aqui telefone, WhatsApp, endereço e textos institucionais.
 */

export const siteConfig = {
  name: "Lucan Confecções",
  shortName: "Lucan",
  tagline: "O uniforme escolar do seu filho é na Lucan!",
  description:
    "Há anos transformando ideias em produtos que representam pessoas, marcas e empresas. Uniformes, jalecos, personalização e itens sob medida em Lavras/MG.",
  values: ["Qualidade", "Personalização", "Compromisso", "Confiança"] as const,
  whatsapp: {
    /** Apenas dígitos com DDI (55) + DDD + número */
    number: "5535999535189",
    display: "(35) 99953-5189",
  },
  phone: {
    number: "553538222871",
    display: "(35) 3822-2871",
  },
  email: "contato.lucanconf@gmail.com",
  instagram: {
    handle: "@lucanconf",
    url: "https://www.instagram.com/lucanconf/",
  },
  address: {
    street: "R. Barbosa Lima, 468",
    neighborhood: "Centro",
    city: "Lavras",
    state: "MG",
    zip: "37200-000",
    full: "R. Barbosa Lima, 468 – Centro, Lavras/MG",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rua+Barbosa+Lima+468+Lavras+MG",
    mapsEmbed:
      "https://www.google.com/maps?q=Rua+Barbosa+Lima,+468,+Lavras+-+MG&output=embed",
  },
  hours: [
    { days: "Segunda a sexta", time: "08:00 – 18:00" },
    { days: "Sábado", time: "08:00 – 13:00" },
    { days: "Domingo", time: "Fechado" },
  ],
  rating: {
    value: 4.4,
    count: 50,
    source: "Google",
  },
  foundedYear: 2009,
  copyrightYear: 2026,
  /** Mensagens que se alternam na faixa amarela do topo. */
  announcements: [
    "Frete grátis a partir de R$ 500,00",
    "Uniformes e jalecos personalizados",
    "Parcele em até 5x sem juros",
    "5% OFF em pagamentos via Pix",
  ],
  /** Faixa em movimento abaixo do banner. Anuncie só o que a loja oferece. */
  benefits: [
    { icon: "card", title: "Parcelamento", text: "Até 5x sem juros" },
    { icon: "box", title: "Frete grátis", text: "A partir de R$ 500,00" },
    { icon: "truck", title: "Entrega rápida", text: "Envio imediato" },
    { icon: "pin", title: "Entregas locais", text: "R$ 10,00" },
    { icon: "pin", title: "Entregas locais", text: "Grátis a partir de R$ 200,00" },
    { icon: "pix", title: "5% OFF", text: "Pagamentos via Pix" },
  ],
} as const;
