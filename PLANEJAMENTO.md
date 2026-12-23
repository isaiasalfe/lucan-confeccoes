# Planejamento: redesign do site Lucan Confecções

Inspiração: <https://www.dracharm.com.br>. Análise feita em 23/12/2026, em desktop e mobile (390 px).

Objetivo: site clean, com **amarelo vivo** como cor primária, produtos em carrossel, carrinho no navegador e fechamento pelo WhatsApp.

---

## 1. Análise do site de inspiração

### 1.1 Estrutura da home (de cima para baixo)

1. Faixa de avisos fina, com mensagens que se alternam na vertical.
2. Cabeçalho transparente sobre o banner: logo à esquerda, menu ao centro, busca, conta e sacola à direita.
3. Carrossel principal (banner) de largura total, com indicadores em barra.
4. **Faixa de benefícios em movimento contínuo** (envio imediato, desconto no Pix, primeira troca grátis, parcelamento, frete grátis, cashback).
5. Carrossel "Destaques".
6. Três blocos de coleção (imagem, título, texto e botão).
7. Carrossel "Mais vendidos".
8. Banner de vídeo, avaliações, newsletter e rodapé.
9. Botão flutuante do WhatsApp.

### 1.2 Card de produto

Foto 3:4 com cantos de 24 px e fundo neutro, nome em caixa alta, estrelas com número de avaliações, preço em destaque (Pix), linha de parcelamento e botões de tamanho (indisponíveis marcados). Não há seleção de cor: cada cor é um produto separado. No nosso site, a cor fica dentro do card.

### 1.3 Efeitos visuais observados

| Efeito | Como é feito no site | Adotar? |
|---|---|---|
| Troca para a 2ª foto no hover | Crossfade de opacidade, `cubic-bezier(.22,1,.36,1)` | Sim, somando **zoom** |
| Card "levanta" no hover | Sobe alguns px e ganha sombra, 250 ms | Sim |
| Banner com fade + zoom | Slide em fade; a imagem vai de `scale(1.06)` a `1` durante 3x o tempo do fade | Sim, com zoom mais perceptível |
| Indicadores com progresso | A barra do slide ativo enche conforme o tempo | Sim |
| Profundidade no scroll | A imagem do banner se desloca com a rolagem | Opcional (CSS `animation-timeline`) |
| Cabeçalho "vidro" | Transparente no topo; `backdrop-filter` (desfoque) ao rolar | Sim |
| Mega-menu | Painel com fade e sublinhado animado no item | Sim |
| Sacola lateral | Gaveta à direita com fundo desfocado | Sim (nosso carrinho) |
| Acessibilidade | Respeita `prefers-reduced-motion` | Sim |

No mobile: menu hambúrguer, logo centralizada, banner vertical próprio e carrossel com 2 produtos e a ponta do próximo visível.

---

## 2. Situação atual do projeto

Next.js 16.4.6 (App Router, `cacheComponents` ligado), React 19.3, Tailwind 4, Framer Motion, deploy via Docker (`standalone`).

| Item | Hoje | Depois |
|---|---|---|
| Cor primária | Verde `#1f6f5b` | Amarelo vivo |
| Produtos | `src/data/products.ts`, 1 imagem, sem preço, cor ou tamanho | `catalog.json` completo |
| Catálogo | Grade com filtros | Carrosséis + páginas por segmento |
| Menu | Início, Catálogo, Sobre... | Segmentos de produto |
| Segmentos | 4 (sem Esportes) | 6 |
| Carrinho | Não existe | `localStorage` + WhatsApp |

**Reaproveitar:** `site.ts`, `lib/whatsapp.ts`, `Reveal`, `Testimonials`, `Contact`, `Footer`, `WhatsAppFab`, as URLs `/catalogo/[slug]`.

**Limitação das imagens atuais:** várias fotos de produto são artes de rede social, com texto por cima, e não há pares frente/verso. As fotos do banner são todas verticais ou quadradas.

---

## 3. Identidade visual

### 3.1 Cores

| Token | Valor | Uso |
|---|---|---|
| `--primary` | `#FFD100` | Botões, faixa de avisos, seleção, badges |
| `--primary-hover` | `#F5BD00` | Hover |
| `--primary-soft` | `#FFF6CC` | Fundos de seção, mega-menu |
| `--ink` | `#141414` | Texto |
| `--surface` | `#F6F6F4` | Fundo das fotos |
| `--background` | `#FFFFFF` | Base |

**Regra de contraste:** texto sobre amarelo é sempre preto (cerca de 12:1). Nunca usar texto amarelo ou branco em par com o outro (cerca de 1,5:1, ilegível). Para destacar texto, usar um "marca-texto" amarelo atrás.

O botão do WhatsApp continua verde, para ser reconhecido.

### 3.2 Tipografia e formas

- Títulos em sans geométrica (`Outfit`) no lugar da serifada Fraunces; corpo em `Manrope`.
- A logo preta atual funciona bem sobre branco e amarelo.
- Cantos de 24 px nos cards, botões em pílula, bastante espaço em branco.

---

## 4. Layout e navegação

### 4.1 Menu

`Destaques · Jalecos · Uniformes · Esportes · Personalizados · Acessórios` + busca (fase final) e carrinho com contador.

- Cada segmento leva a `/categoria/[slug]`. "Destaques" lista os produtos com `featured: true`.
- Mega-menu no desktop com subcategorias e uma miniatura.
- Mobile: gaveta lateral com tiles dos segmentos.
- "Sobre", "Depoimentos" e "Contato" passam para o rodapé.

### 4.2 Home

1. Faixa de avisos (amarela)
2. Cabeçalho
3. Carrossel principal (fade + zoom)
4. **Faixa de benefícios em movimento** (mesma posição da inspiração)
5. Carrossel "Destaques"
6. Blocos de segmentos (3 tiles)
7. Carrosséis "Jalecos" e "Uniformes"
8. Chamada "Personalize o seu" (bloco amarelo, botão WhatsApp)
9. Carrossel "Esportes"
10. Depoimentos
11. Sobre + Contato/mapa (compactos)
12. Rodapé e botão flutuante do WhatsApp

Banner: como as fotos atuais são verticais, usar no desktop um layout dividido (painel amarelo com texto + foto) e no mobile a foto inteira. Quando houver banners horizontais (1920x800), trocar para largura total.

---

## 5. Carrossel e card de produto

### 5.1 Carrossel

- `scroll-snap` nativo + setas. Sem biblioteca nova; o swipe no celular vem de graça.
- 4 cards em telas largas, 3 em notebook, 2 (+ ponta do próximo) no celular.
- Setas desabilitadas nas pontas, barra de progresso fina abaixo, navegação por teclado.
- Sem autoplay nos produtos, para não atrapalhar a escolha de cor e tamanho.

### 5.2 Card

```
┌──────────────────────┐
│  foto frente/verso   │  badge (Novo / Destaque)
│                      │
└──────────────────────┘
  NOME DO PRODUTO
  ★★★★★ (37)
  R$ 189,90
  até 4x de R$ 47,48 sem juros
  Cor:      ● ● ● ●
  Tamanho:  PP P M G GG
  [ Adicionar ao carrinho ]  [ WhatsApp ]
```

- **Hover (frente → verso):** frente vai de `opacity 1 / scale 1` para `0 / 1.10`; verso de `0 / 1` para `1 / 1.08`. Fade de 500 ms e zoom de 900 ms. Permanece no verso enquanto o mouse estiver sobre a imagem e volta ao sair.
- **Telas de toque (sem hover):** botão "ver verso" sobre a foto e pontinhos indicando frente/verso.
- **Troca de cor:** clicar no círculo troca frente e verso com o mesmo fade + zoom. A nova imagem é pré-carregada para não piscar. Cor ativa ganha um anel preto.
- **Tamanho:** indisponíveis riscados. Ao tentar adicionar sem escolher, o seletor treme e mostra "Escolha o tamanho".
- **Sem preço:** mostra "Sob orçamento". **Sem tamanhos** (acessórios): o seletor some.
- **Avaliação:** só aparece se existir no JSON.

---

## 6. Efeitos novos sugeridos

| Prioridade | Efeito |
|---|---|
| Alta | "Voa para o carrinho": miniatura viaja até o ícone e o contador pulsa |
| Alta | Ken Burns no banner (zoom lento contínuo) com texto entrando em cascata |
| Alta | Cards aparecendo em sequência ao rolar (já há o `Reveal`) |
| Alta | Barra de compra fixa na página do produto, no celular |
| Média | Brilho que atravessa o botão amarelo no hover |
| Média | Esqueleto com shimmer enquanto a imagem carrega |
| Média | Transição do card para a página do produto (View Transitions, guia oficial do Next) |
| Média | Lupa/zoom na foto da página do produto |
| Baixa | Profundidade no banner ao rolar |

Todos desligados ou simplificados com `prefers-reduced-motion`. Animar apenas `transform` e `opacity`.

---

## 7. Configuração em JSON

Arquivo único: `src/data/catalog.json`.

```json
{
  "settings": {
    "maxInstallments": 4,
    "minInstallmentValue": 30,
    "pixDiscountPercent": 0
  },
  "categories": [
    { "slug": "jalecos", "label": "Jalecos" },
    { "slug": "uniformes", "label": "Uniformes" },
    { "slug": "esportes", "label": "Esportes" },
    { "slug": "personalizados", "label": "Personalizados" },
    { "slug": "acessorios", "label": "Acessórios" }
  ],
  "products": [
    {
      "slug": "jaleco-gabardine-acinturado",
      "name": "Jaleco Gabardine Acinturado",
      "category": "jalecos",
      "featured": true,
      "description": "Jaleco em gabardine com modelagem acinturada.",
      "price": 189.9,
      "rating": { "value": 4.9, "count": 37 },
      "sizes": ["PP", "P", "M", "G", "GG"],
      "colors": [
        {
          "id": "branco",
          "name": "Branco",
          "hex": "#FFFFFF",
          "images": {
            "front": "/images/catalog/jaleco-gabardine-acinturado/branco-frente.webp",
            "back": "/images/catalog/jaleco-gabardine-acinturado/branco-verso.webp"
          },
          "unavailableSizes": []
        },
        {
          "id": "marinho",
          "name": "Azul-marinho",
          "hex": "#1B2A4A",
          "images": {
            "front": "/images/catalog/jaleco-gabardine-acinturado/marinho-frente.webp",
            "back": "/images/catalog/jaleco-gabardine-acinturado/marinho-verso.webp"
          },
          "unavailableSizes": ["PP"]
        }
      ]
    }
  ]
}
```

- "Destaques" não é categoria, é o campo `featured`.
- `price`, `rating` e `sizes` são opcionais; `front` e `back` são obrigatórios em cada cor.
- `scripts/validate-catalog.mjs`, rodando no `prebuild`: slugs únicos, categoria existente, preço válido e **arquivos de imagem existentes**.
- Padrão de imagem: WebP 900x1200 (3:4), frente e verso com o mesmo enquadramento.
- O JSON é lido no build. Depois de editar, é preciso gerar e publicar a imagem Docker de novo.

---

## 8. Carrinho e WhatsApp

### 8.1 Funcionamento

- Chave `lucan-cart-v1` no `localStorage`, guardando só `{ slug, colorId, size, qty }`. Nome e preço vêm sempre do catálogo atual.
- Store pequeno com `useSyncExternalStore` (sem erro de hidratação e sincronizado entre abas).
- Itens removidos do catálogo são descartados do carrinho.
- Gaveta lateral: miniatura na cor escolhida, cor, tamanho, quantidade (+/−), remover, limpar, subtotal.
- Dois botões: **Fechar compra** e **Solicitar orçamento** (mudam a abertura da mensagem). São links `wa.me`, para não serem bloqueados como pop-up.
- O carrinho não é apagado ao abrir o WhatsApp, porque o site não sabe se a mensagem foi enviada.

### 8.2 Mensagem

```
Olá, Lucan! Quero fechar esta compra:

1) Jaleco Gabardine Acinturado
Cor: Branco | Tam: M | Qtd: 2
R$ 189,90 cada
https://lucanconfeccoes.com.br/catalogo/jaleco-gabardine-acinturado?cor=branco&tam=M

2) Garrafa Térmica Personalizada
Cor: Preto | Qtd: 1
Sob orçamento
https://lucanconfeccoes.com.br/catalogo/garrafa-termica?cor=preto

Subtotal: R$ 379,80 (+ itens sob orçamento)
```

O link abre o produto já na cor e tamanho escolhidos. Testar carrinhos grandes, pois a mensagem vai na URL e tem limite prático de tamanho.

---

## 9. Arquitetura de arquivos

```
src/
  data/catalog.json              novo (substitui products.ts)
  lib/catalog.ts                 tipos, consultas, preço e parcelas
  lib/cart.ts                    store do carrinho
  lib/whatsapp.ts                + mensagem do carrinho
  components/
    layout/   AnnouncementBar, Header, MegaMenu, MobileMenu
    home/     HeroCarousel, BenefitsMarquee, CategoryTiles, CustomCta
    product/  ProductCarousel, ProductCard, ProductMedia,
              ColorSwatches, SizeSelector, Price, Stars
    cart/     CartDrawer, CartButton, CartItem
  app/
    page.tsx                     nova ordem das seções
    categoria/[slug]/page.tsx    novo
    catalogo/[slug]/page.tsx     refeito (galeria, cor, tamanho, carrinho)
scripts/validate-catalog.mjs     novo
```

Removidos: `products.ts`, `Catalog.tsx`, `Features.tsx`, `Hero.tsx` (substituídos).

Cuidados técnicos do Next 16:

- Ler `?cor=&tam=` com `useSearchParams` exige `<Suspense>`, senão o build de produção falha.
- A prop `priority` de `next/image` (usada hoje) está obsoleta; usar `preload` ou `loading="eager"` + `fetchPriority="high"`.
- Ler o guia em `node_modules/next/dist/docs/` antes de codar (`AGENTS.md`).

---

## 10. Fases de implementação

| Fase | Entrega | Pronto quando |
|---|---|---|
| 0 | `npm ci`, build atual | Build e lint passam antes de mudar |
| 1 | Tema amarelo, fontes, faixa de avisos, cabeçalho e menu | Menu com os 6 segmentos, desktop e mobile |
| 2 | `catalog.json`, validação, imagens de demonstração | Build falha se faltar imagem |
| 3 | Card e carrossel | Hover com fade + zoom e troca de cor funcionando |
| 4 | Banner, faixa de benefícios, home e páginas de categoria | Ordem da seção 4.2 |
| 5 | Carrinho e WhatsApp | Sobrevive ao recarregar; mensagem correta no celular |
| 6 | Página do produto | Link da mensagem abre na cor e tamanho certos |
| 7 | Efeitos extras, acessibilidade, performance | Teclado e movimento reduzido ok; Lighthouse mobile 90+ |

---

## 11. Riscos e pendências

**Antes de publicar:**

- **Imagens da Dra. Charm** são protegidas por direito autoral e mostram a marca deles. Servem para o protótipo local, mas não devem ir ao ar. Para demonstração pública, usar fotos próprias ou bancos livres (Unsplash, Pexels).
- **Preços e avaliações** de demonstração precisam ser substituídos por reais, ou removidos. Avaliação inventada engana o cliente.
- **Benefícios** só podem anunciar o que a loja realmente oferece.

**Confirmar (há um padrão assumido):**

| Pergunta | Padrão |
|---|---|
| Quais benefícios valem? Há valor mínimo para frete grátis? | Pronta entrega, Personalização, Bordado e laser, Atendimento em Lavras |
| Existe desconto no Pix? | Não (0%) |
| Parcelas máximas e valor mínimo | 4x, mínimo R$ 30 |
| O domínio `lucanconfeccoes.com.br` é o definitivo? | Sim |
| O amarelo `#FFD100` agrada? | Sim |
