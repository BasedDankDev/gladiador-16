// Paso único del lanzamiento "Locos por Vos". Corre en el build de Vercel SOLO en la
// rama de vista previa del lanzamiento (nunca en producción). Borrar después de usar.
import { execSync } from "node:child_process";
import { PrismaClient } from "@prisma/client";

const BRANCH = "claude/rename-gladiador-16";
if (process.env.VERCEL_ENV !== "preview" || process.env.VERCEL_GIT_COMMIT_REF !== BRANCH) {
  console.log("[launch-setup] omitido");
  process.exit(0);
}

// 1) Campos nuevos (customName / customNumber). Sin --accept-data-loss: si algo se
//    fuera a borrar, Prisma se detiene y el build falla sin tocar la base de datos.
execSync("npx prisma db push --skip-generate", { stdio: "inherit" });

// 2) Productos (mismos datos que src/data/launch.ts)
const PRICE = 16900;
const NAME = "Camiseta Saprissa Locos por Vos";
const versions = [
  { key: "hombre", label: "Hombre", slug: "locos-por-vos-hombre", variants: "5 Tallas" },
  { key: "mujer", label: "Mujer", slug: "locos-por-vos-mujer", variants: "5 Tallas" },
  { key: "ninos", label: "Niños", slug: "locos-por-vos-ninos", variants: "5 Edades" },
];
const prisma = new PrismaClient();
try {
  for (const v of versions) {
    const img = (n) => `/lanzamiento/${v.key}/${n}.jpg`;
    const data = {
      name: v.key === "ninos" ? `${NAME} Niños` : `${NAME} - ${v.label}`,
      brand: "GLADIADOR 16",
      price: PRICE,
      image: img(3),
      images: JSON.stringify([img(3), img(2), img(1), img(4)]),
      badge: "NUEVO",
      variants: v.variants,
      category: v.key,
      productType: "lanzamiento",
      inStock: true,
    };
    const existing = await prisma.product.findUnique({ where: { slug: v.slug } });
    if (existing) await prisma.product.update({ where: { slug: v.slug }, data });
    else await prisma.product.create({ data: { slug: v.slug, ...data } });
    console.log(`[launch-setup] ${v.slug}: ${existing ? "updated" : "created"}`);
  }
} finally {
  await prisma.$disconnect();
}
