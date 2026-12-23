// Valida src/data/catalog.json antes do build (rodado automaticamente por `npm run build`).
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(readFileSync(join(root, "src/data/catalog.json"), "utf8"));
const errors = [];

const checkImage = (where, path) => {
  if (typeof path !== "string" || !path.startsWith("/")) {
    errors.push(`${where}: caminho de imagem ausente ou sem "/" no início`);
  } else if (!existsSync(join(root, "public", path))) {
    errors.push(`${where}: arquivo não encontrado em public${path}`);
  }
};

const categorySlugs = new Set();
for (const category of catalog.categories) {
  if (category.slug === "destaques") errors.push(`categoria "destaques" é reservada`);
  if (categorySlugs.has(category.slug)) errors.push(`categoria repetida: ${category.slug}`);
  categorySlugs.add(category.slug);
  checkImage(`categoria ${category.slug}`, category.image);
}

const slugs = new Set();
for (const product of catalog.products) {
  const where = `produto ${product.slug ?? "(sem slug)"}`;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(product.slug ?? "")) errors.push(`${where}: slug inválido`);
  if (slugs.has(product.slug)) errors.push(`${where}: slug repetido`);
  slugs.add(product.slug);
  if (!product.name) errors.push(`${where}: falta "name"`);
  if (!categorySlugs.has(product.category)) errors.push(`${where}: categoria desconhecida "${product.category}"`);
  if (product.price != null && !(typeof product.price === "number" && product.price > 0)) {
    errors.push(`${where}: "price" deve ser um número positivo ou null`);
  }
  if (product.rating && !(product.rating.value >= 0 && product.rating.value <= 5)) {
    errors.push(`${where}: "rating.value" deve ficar entre 0 e 5`);
  }
  if (!Array.isArray(product.sizes)) errors.push(`${where}: "sizes" deve ser uma lista (pode ser vazia)`);
  if (!product.colors?.length) errors.push(`${where}: precisa de ao menos uma cor`);

  const colorIds = new Set();
  for (const color of product.colors ?? []) {
    const at = `${where}, cor ${color.id}`;
    if (colorIds.has(color.id)) errors.push(`${at}: cor repetida`);
    colorIds.add(color.id);
    if (!/^#[0-9a-f]{6}$/i.test(color.hex ?? "")) errors.push(`${at}: "hex" inválido`);
    checkImage(`${at} (frente)`, color.images?.front);
    checkImage(`${at} (verso)`, color.images?.back);
    for (const size of color.unavailableSizes ?? []) {
      if (!product.sizes?.includes(size)) errors.push(`${at}: tamanho indisponível "${size}" não está em "sizes"`);
    }
  }
}

if (errors.length) {
  console.error(`Catálogo inválido (${errors.length}):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`Catálogo ok: ${catalog.products.length} produtos, ${catalog.categories.length} categorias.`);
