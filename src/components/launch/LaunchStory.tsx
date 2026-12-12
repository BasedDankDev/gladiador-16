import Link from "next/link";
import LaunchImage from "./LaunchImage";
import { LAUNCH, LAUNCH_VERSIONS } from "@/data/launch";
import { PERSONALIZATION_FEE } from "@/lib/personalization";

export default function LaunchStory() {
  const [hombre, mujer, ninos] = LAUNCH_VERSIONS;
  return (
    <section className="launch-ha-bg bg-[#3a0f78] px-5 py-16 text-white md:px-12 md:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 md:grid-cols-2">
        <div className="relative mx-auto aspect-[2/3] w-full max-w-md overflow-hidden">
          <LaunchImage src={hombre.images[3]} alt={`${LAUNCH.name} - espalda con nombre y número`} className="absolute inset-0 h-full w-full" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[#b6f23c]">Los detalles</p>
          <h2 className="mt-2 text-4xl font-black uppercase leading-[0.9] tracking-tighter md:text-6xl">
            Hecha para
            <br />
            los que no se callan
          </h2>
          <ul className="mt-8 space-y-4">
            {LAUNCH.details.map((d) => (
              <li key={d} className="flex gap-3 text-sm md:text-base">
                <span className="text-[#b6f23c]">✦</span>
                <span className="text-white/85">{d}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 border-l-4 border-[#b6f23c] bg-black/30 p-4">
            <p className="text-lg font-black uppercase tracking-tight">Personalízala</p>
            <p className="text-sm text-white/75">
              Tu nombre y tu número en la espalda por +₡{PERSONALIZATION_FEE.toLocaleString("es-CR")}. Mirá cómo queda en vivo antes de comprar.
            </p>
          </div>
          <Link
            href={`/producto/${hombre.slug}`}
            className="mt-10 inline-block bg-[#b6f23c] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#2a0a57] transition-transform hover:scale-[1.03]"
          >
            Personalizar la mía
          </Link>
        </div>
      </div>

      {/* Galería */}
      <div className="mx-auto mt-16 grid max-w-7xl grid-cols-2 gap-3 md:grid-cols-4">
        {[mujer.images[0], ninos.images[2], mujer.images[1], ninos.images[0]].map((src, i) => (
          <div key={src} className="relative aspect-[3/4] overflow-hidden">
            <LaunchImage src={src} alt={`${LAUNCH.name} - foto ${i + 1}`} className="absolute inset-0 h-full w-full transition-transform duration-700 hover:scale-105" />
          </div>
        ))}
      </div>
    </section>
  );
}
