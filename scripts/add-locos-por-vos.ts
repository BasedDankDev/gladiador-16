// Crea o actualiza los 3 productos del lanzamiento "Locos por Vos".
// Uso: DATABASE_URL=... npx tsx scripts/add-locos-por-vos.ts
import { PrismaClient } from "@prisma/client";
import { LAUNCH, LAUNCH_VERSIONS } from "../src/data/launch";

const prisma = new PrismaClient();

async function main() {
  if (LAUNCH.price === null) {
    throw new Error("Definí LAUNCH.price en src/data/launch.ts antes de crear los productos.");
  }
  for (const v of LAUNCH_VERSIONS) {
    const data = {
      name: v.key === "ninos" ? `${LAUNCH.name} Niños` : `${LAUNCH.name} - ${v.label}`,
      brand: "GLADIADOR 16",
      price: LAUNCH.price,
      image: v.images[2],
      images: JSON.stringify([v.images[2], v.images[1], v.images[0], v.images[3]]),
      badge: "NUEVO",
      variants: v.key === "ninos" ? "5 Edades" : "5 Tallas",
      category: v.key,
      productType: "lanzamiento", // sin descripción estándar; ver src/lib/product-descriptions.ts
      inStock: true,
    };
    const existing = await prisma.product.findUnique({ where: { slug: v.slug } });
    if (existing) {
      await prisma.product.update({ where: { slug: v.slug }, data });
      console.log(`${v.slug}: updated`);
    } else {
      await prisma.product.create({ data: { slug: v.slug, ...data } });
      console.log(`${v.slug}: created`);
    }
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
