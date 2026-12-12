import Link from "next/link";
import LaunchImage from "./LaunchImage";
import CardFrame from "./CardFrame";
import HaScrawl from "./HaScrawl";
import { LAUNCH, LAUNCH_VERSIONS } from "@/data/launch";
import { PERSONALIZATION_FEE } from "@/lib/personalization";

export default function LaunchStory() {
  const [hombre, mujer, ninos] = LAUNCH_VERSIONS;
  const gallery = [mujer.images[0], ninos.images[2], mujer.images[1], ninos.images[0]];
  return (
    <section className="relative overflow-hidden bg-[#141418] px-5 py-20 text-white md:px-12 md:py-28">
      <HaScrawl intensity={0.5} />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 md:grid-cols-2">
        <CardFrame suit="♣" tilt={-3} className="launch-glow mx-auto w-full max-w-sm">
          <div className="relative aspect-[2/3]">
            <LaunchImage src={hombre.images[3]} alt={`${LAUNCH.name} - espalda con nombre y número`} className="absolute inset-0 h-full w-full" />
          </div>
        </CardFrame>
        <div>
          <p className="text-xl font-black uppercase tracking-[0.12em] md:text-2xl">Tu nombre. Tu número.</p>
          <h2 className="font-marker text-5xl leading-[0.95] text-[#4cc552] sm:text-6xl lg:text-7xl">Personalízala</h2>
          <p className="mt-5 max-w-md text-white/75">
            Tu nombre y tu número en la espalda por +₡{PERSONALIZATION_FEE.toLocaleString("es-CR")}. Mirá cómo queda en vivo antes de comprar.
            <span className="mt-2 block font-black uppercase tracking-[0.15em] text-[#7cff5b]">⚡ Entrega el mismo día</span>
          </p>
          <ul className="mt-8 space-y-3">
            {LAUNCH.details.map((d, i) => (
              <li key={d} className="flex gap-3 text-sm md:text-base">
                <span className="text-[#7cff5b]">{["♠", "♦", "♣", "♥"][i % 4]}</span>
                <span className="text-white/85">{d}</span>
              </li>
            ))}
          </ul>
          <Link
            href={`/producto/${hombre.slug}`}
            className="mt-10 inline-block bg-[#4cc552] px-8 py-4 text-xs font-black uppercase tracking-[0.2em] text-black transition-transform hover:scale-[1.03]"
          >
            Personalizar la mía
          </Link>
        </div>
      </div>

      {/* Galería: cartas tiradas sobre la mesa */}
      <div className="relative mx-auto mt-24 grid max-w-7xl grid-cols-2 gap-6 md:grid-cols-4">
        {gallery.map((src, i) => (
          <CardFrame key={src} suit={["♠", "♦", "♣", "♥"][i]} tilt={[-4, 3, -2, 5][i]} className="transition-transform duration-300 hover:rotate-0 hover:scale-105">
            <div className="relative aspect-[3/4]">
              <LaunchImage src={src} alt={`${LAUNCH.name} - foto ${i + 1}`} className="absolute inset-0 h-full w-full" />
            </div>
          </CardFrame>
        ))}
      </div>
    </section>
  );
}
