# Lucan Confecções

Site institucional e catálogo da Lucan Confecções (Lavras/MG), com orçamentos via WhatsApp.

## Stack

- Next.js (App Router)
- Tailwind CSS
- Framer Motion

## Como rodar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Como adicionar ou alterar produtos

1. Coloque a imagem em `public/images/products/`
2. Edite `src/data/products.ts`
3. Adicione um objeto no array `products` com `id`, `slug`, `name`, `categoryId`, textos e `image`
4. Salve — a home e a página `/catalogo/[slug]` atualizam automaticamente

Categorias ficam no mesmo arquivo (`categories`). Dados da empresa e WhatsApp ficam em `src/data/site.ts`. Depoimentos em `src/data/testimonials.ts`.

## WhatsApp

Número oficial configurado: `(35) 99953-5189`.

Os botões “Solicitar orçamento” abrem o WhatsApp com o nome do produto e o link da página. Defina `NEXT_PUBLIC_SITE_URL` no deploy para o domínio real (veja `.env.example`).
