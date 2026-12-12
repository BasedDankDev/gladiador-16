import Link from "next/link";
import LaunchImage from "./LaunchImage";
import CardFrame from "./CardFrame";
import HaScrawl from "./HaScrawl";
import { LAUNCH, LAUNCH_VERSIONS, formatCRC } from "@/data/launch";

export default function LaunchHero() {
  const hero = LAUNCH_VERSIONS[0];
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#0d0d10] text-white">
      {/* luz verde-turquesa y morada */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[700px] w-[700px] rounded-full bg-[#19e3c0]/15 blur-[140px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[600px] w-[600px] rounded-full bg-[#5b21b6]/30 blur-[140px]" />
      <HaScrawl />

      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-10 px-5 pt-32 pb-14 md:grid-cols-[1.1fr_0.9fr] md:px-12">
        {/* Texto */}
        <div className="order-2 md:order-1">
          <p className="inline-block border border-[#7cff5b]/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-[#7cff5b]">
            ♠ {LAUNCH.kicker} ♦
          </p>
          <p className="mt-6 text-xl font-black uppercase tracking-[0.12em] md:text-3xl">{LAUNCH.backLine}</p>
          <h1 className="font-marker -mt-1 text-[22vw] leading-[0.9] text-[#4cc552] drop-shadow-[0_0_30px_rgba(76,197,82,0.35)] md:text-[9.5vw]">
            Locos por Vos
          </h1>

          <p className="mt-6 inline-flex items-center gap-2 bg-[#7cff5b]/10 px-3 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#7cff5b]">
            ⚡ Ya están listas · Entrega el mismo día
          </p>
          {LAUNCH.price !== null && <p className="mt-5 text-3xl font-black">{formatCRC(LAUNCH.price)}</p>}

          <div className="mt-7 flex flex-wrap gap-3">
            {LAUNCH_VERSIONS.map((v, i) => (
              <Link
                key={v.key}
                href={`/producto/${v.slug}`}
                className={
                  i === 0
                    ? "bg-[#4cc552] px-7 py-3.5 text-xs font-black uppercase tracking-[0.2em] text-black transition-transform hover:scale-[1.03]"
                    : "border border-white/40 px-7 py-3.5 text-xs font-black uppercase tracking-[0.2em] text-white transition-colors hover:border-[#4cc552] hover:text-[#7cff5b]"
                }
              >
                Comprar {v.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Foto en carta */}
        <div className="order-1 md:order-2">
          <CardFrame suit="♦" tilt={3} className="launch-glow mx-auto w-full max-w-sm">
            <div className="relative aspect-[2/3]">
              <LaunchImage src={hero.images[0]} alt={`${LAUNCH.name} - ${hero.label}`} className="absolute inset-0 h-full w-full" priority />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#19e3c0]/20 via-transparent to-[#5b21b6]/20 mix-blend-screen" />
            </div>
          </CardFrame>
        </div>
      </div>
    </section>
  );
}
