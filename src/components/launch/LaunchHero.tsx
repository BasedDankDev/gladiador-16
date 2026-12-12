import Link from "next/link";
import LaunchImage from "./LaunchImage";
import { LAUNCH, LAUNCH_VERSIONS, formatCRC } from "@/data/launch";

export default function LaunchHero() {
  const hero = LAUNCH_VERSIONS[0];
  return (
    <section className="launch-ha-bg relative min-h-screen w-full overflow-hidden bg-[#3a0f78] text-white">
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-[#1a0638]/80 pointer-events-none" />

      <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-end gap-8 px-5 pt-28 pb-10 md:grid-cols-2 md:items-center md:px-12">
        {/* Texto */}
        <div className="order-2 md:order-1">
          <p className="mb-4 inline-block bg-[#b6f23c] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-[#2a0a57]">
            {LAUNCH.kicker}
          </p>
          <p className="text-xs uppercase tracking-[0.35em] text-white/70">{LAUNCH.backLine}</p>
          <h1 className="mt-2 text-[18vw] font-black uppercase leading-[0.82] tracking-tighter md:text-[9vw]">
            {LAUNCH.headline[0]}
            <br />
            <span className="text-[#b6f23c]">{LAUNCH.headline[1]}</span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/80 md:text-base">{LAUNCH.story}</p>

          {LAUNCH.price !== null && (
            <p className="mt-5 text-2xl font-bold">{formatCRC(LAUNCH.price)}</p>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            {LAUNCH_VERSIONS.map((v, i) => (
              <Link
                key={v.key}
                href={`/producto/${v.slug}`}
                className={
                  i === 0
                    ? "bg-[#b6f23c] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#2a0a57] transition-transform hover:scale-[1.03]"
                    : "border border-white/60 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white/10"
                }
              >
                Comprar {v.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Foto */}
        <div className="order-1 md:order-2">
          <div className="relative mx-auto aspect-[2/3] w-full max-w-md overflow-hidden shadow-[0_0_80px_rgba(182,242,60,0.25)]">
            <LaunchImage src={hero.images[0]} alt={`${LAUNCH.name} - ${hero.label}`} className="absolute inset-0 h-full w-full" priority />
          </div>
        </div>
      </div>
    </section>
  );
}
