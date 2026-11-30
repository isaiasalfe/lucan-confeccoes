/**
 * Depoimentos exibidos na home.
 * Para incluir outro: copie um objeto, ajuste name/text/rating e salve.
 */

export type Testimonial = {
  id: string;
  name: string;
  rating: number;
  text: string;
  source: "google";
};

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Cliente Google",
    rating: 5,
    text: "Material excelente e o atendimento é maravilhoso!",
    source: "google",
  },
  {
    id: "2",
    name: "Cliente Google",
    rating: 5,
    text: "Perfeita, amoooo os jalecos da loja!!!",
    source: "google",
  },
  {
    id: "3",
    name: "Cliente Google",
    rating: 5,
    text: "Uniformes de altíssima qualidade e atendimento incrível!",
    source: "google",
  },
  {
    id: "4",
    name: "Cliente Google",
    rating: 5,
    text: "Uniformes de qualidade, super indico realizar com a Lucan!",
    source: "google",
  },
  {
    id: "5",
    name: "Cliente Google",
    rating: 5,
    text: "Uniformes pronta entrega e super atendimento. Com costureira para fazer bainha e ainda brinde.",
    source: "google",
  },
  {
    id: "6",
    name: "Cliente Google",
    rating: 5,
    text: "Excelente atendimento! Produtos de ótima qualidade a pronta entrega e comprometimento com o cliente.",
    source: "google",
  },
  {
    id: "7",
    name: "Cliente Google",
    rating: 5,
    text: "Excelente atendimento, excelentes produtos, bons preços e boa variedade. Dá pra fazer uniformes personalizados de acordo com a nossa necessidade e gosto!",
    source: "google",
  },
  {
    id: "8",
    name: "Cliente Google",
    rating: 5,
    text: "Uniforme dura de verdade.",
    source: "google",
  },
];
