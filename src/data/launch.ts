// Lanzamiento: nueva camiseta Saprissa "Locos por Vos".
// Todo lo que la página de inicio muestra sobre el lanzamiento sale de aquí.
//
// FOTOS: subirlas a public/lanzamiento/<version>/ con estos nombres:
//   1.jpg = foto de modelo (portada)   2.jpg = espalda
//   3.jpg = frente cuerpo completo      4.jpg = espalda con NOMBRE 00

export const LAUNCH = {
  // TODO: confirmar nombre oficial y precio (en colones). Con price = null no se muestra precio.
  name: "Camiseta Saprissa Locos por Vos",
  price: null as number | null,
  kicker: "Nuevo lanzamiento",
  headline: ["LOCOS", "POR VOS"],
  backLine: "Valientes por siempre",
  story:
    "El sábado juega El Monstruo, juega La Cueva y jugamos todos. " +
    "Morado de pies a cabeza, un estampado que no para de reír y detalles en verde neón: demostrá tu locura.",
  // Franja de partido: se oculta sola después de "until".
  matchday: {
    label: "Semifinal",
    lines: ["12 DIC · 8:00 PM", "EN LA CUEVA", "LA CUEVA SE VUELVE UN MANICOMIO"],
    until: "2026-12-13T06:00:00-06:00",
  },
  details: [
    "Símbolos de cartas en los bordes de las mangas",
    "Cuello polo con botones y detalle verde neón",
    "Estampado de \"HA HA\" en todo el cuerpo",
    "\"Valientes por siempre · Locos por vos\" en la espalda",
  ],
};

export type LaunchVersion = {
  key: "hombre" | "mujer" | "ninos";
  label: string;
  slug: string; // producto en la tienda
  sizes: string;
  images: string[]; // [modelo, espalda, frente, espalda NOMBRE 00]
};

const imgs = (dir: string) => [1, 2, 3, 4].map((n) => `/lanzamiento/${dir}/${n}.jpg`);

export const LAUNCH_VERSIONS: LaunchVersion[] = [
  { key: "hombre", label: "Hombre", slug: "locos-por-vos-hombre", sizes: "XS – XL", images: imgs("hombre") },
  { key: "mujer", label: "Mujer", slug: "locos-por-vos-mujer", sizes: "XS – XL", images: imgs("mujer") },
  { key: "ninos", label: "Niños", slug: "locos-por-vos-ninos", sizes: "4 – 12 años", images: imgs("ninos") },
];

export function formatCRC(n: number) {
  return "₡" + n.toLocaleString("es-CR");
}
