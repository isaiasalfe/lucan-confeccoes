# Lucan Confecções

Catálogo da Lucan Confecções (Lavras/MG), com carrinho no navegador e fechamento pelo WhatsApp.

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

## Produtos (`src/data/catalog.json`)

Todo o catálogo está em um único arquivo. Para adicionar um produto:

1. Coloque as imagens em `public/images/catalog/<slug>/`, uma de frente e uma de verso por cor (proporção 3:4, ex.: 1200×1600).
2. Adicione o objeto em `products`:

```json
{
  "slug": "jaleco-exemplo",
  "name": "Jaleco Exemplo",
  "category": "jalecos",
  "featured": true,
  "badge": "Novo",
  "description": "Texto da página do produto.",
  "price": 198,
  "rating": { "value": 4.9, "count": 12 },
  "sizes": ["PP", "P", "M", "G", "GG"],
  "colors": [
    {
      "id": "branco",
      "name": "Branco",
      "hex": "#ffffff",
      "images": {
        "front": "/images/catalog/jaleco-exemplo/branco-frente.webp",
        "back": "/images/catalog/jaleco-exemplo/branco-verso.webp"
      },
      "unavailableSizes": ["PP"]
    }
  ]
}
```

- `price: null` mostra o produto como "Sob orçamento".
- `featured: true` coloca o produto em Destaques.
- `badge`, `rating` e `unavailableSizes` são opcionais.
- `settings` define o número de parcelas e o valor mínimo da parcela.

3. Rode `npm run validate`, que confere campos e imagens. O `npm run build` faz essa checagem automaticamente.

O JSON é lido no build: depois de editar, gere o build (ou a imagem Docker) novamente.

## Outros conteúdos

| O quê | Arquivo |
| --- | --- |
| Banner inicial | `src/data/hero.ts` |
| Dados da empresa, faixa de avisos e benefícios | `src/data/site.ts` |
| Depoimentos | `src/data/testimonials.ts` |

## WhatsApp e carrinho

Número configurado: `(35) 99953-5189`.

O carrinho fica salvo no navegador do cliente. A mensagem enviada ao WhatsApp lista cada item com cor, tamanho, quantidade e link. Defina `NEXT_PUBLIC_SITE_URL` no build para os links usarem o domínio real.

## Antes de publicar

As imagens, os preços e as avaliações atuais são apenas demonstrativos.

- **Fotos de jalecos, scrubs, uniformes e toucas:** são da Dra. Charm, protegidas por direito autoral. Precisam ser substituídas antes de publicar.
- **Fotos do banner e das seções:** StockSnap (CC0).
- **Camisetas, moletons, camisas esportivas, garrafas e copos:** ilustrações (mockups).
- **Frete grátis, entrega rápida e parcelamento:** confirme as condições reais.
