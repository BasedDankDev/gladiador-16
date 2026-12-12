import Link from "next/link";
import LaunchImage from "./LaunchImage";
import CardFrame, { SUITS } from "./CardFrame";
import { LAUNCH, LAUNCH_VERSIONS, formatCRC } from "@/data/launch";

const TILTS = [-2, 1, -1];

export default function LaunchVersions() {
  return (
    <section className="relative overflow-hidden bg-[#0d0d10] px-5 py-20 text-white md:px-12 md:py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[#5b21b6]/20 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl">
        <p className="font-marker text-2xl text-[#4cc552] md:text-3xl">Elegí tu carta</p>
        <h2 className="mt-1 text-4xl font-black uppercase leading-[0.95] tracking-tighter md:text-6xl">
          Todos estamos locos
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
          {LAUNCH_VERSIONS.map((v, i) => (
            <Link key={v.key} href={`/producto/${v.slug}`} className="group block">
              <CardFrame suit={SUITS[i % SUITS.length]} tilt={TILTS[i]} className="transition-transform duration-300 group-hover:rotate-0 group-hover:-translate-y-2 group-hover:border-[#7cff5b]/50">
                <div className="relative aspect-[3/4] bg-[#1d1d24]">
                  <LaunchImage src={v.cardImage ?? v.images[2]} alt={`${LAUNCH.name} ${v.label}`} className="absolute inset-0 h-full w-full transition-opacity duration-500 group-hover:opacity-0" />
                  <LaunchImage src={v.images[1]} alt={`${LAUNCH.name} ${v.label} - espalda`} className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>
              </CardFrame>
              <div className="mt-5 flex items-baseline justify-between gap-3 px-1">
                <div>
                  <h3 className="text-2xl font-black uppercase tracking-tight">{v.label}</h3>
                  <p className="text-xs text-white/50">Tallas {v.sizes}</p>
                </div>
                {LAUNCH.price !== null && <p className="text-lg font-black">{formatCRC(LAUNCH.price)}</p>}
              </div>
              <p className="mt-3 px-1 text-xs font-black uppercase tracking-[0.2em] text-[#7cff5b] group-hover:text-white">
                Comprar ahora →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
