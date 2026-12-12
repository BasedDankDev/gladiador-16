import Link from "next/link";
import LaunchImage from "./LaunchImage";
import { LAUNCH, LAUNCH_VERSIONS, formatCRC } from "@/data/launch";

export default function LaunchVersions() {
  return (
    <section className="bg-[#1a0638] px-5 py-16 text-white md:px-12 md:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.35em] text-[#b6f23c]">Elegí la tuya</p>
        <h2 className="mt-2 text-4xl font-black uppercase tracking-tighter md:text-6xl">Para toda la familia morada</h2>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {LAUNCH_VERSIONS.map((v) => (
            <Link key={v.key} href={`/producto/${v.slug}`} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#2a0a57]">
                <LaunchImage src={v.images[2]} alt={`${LAUNCH.name} ${v.label} - frente`} className="absolute inset-0 h-full w-full transition-opacity duration-500 group-hover:opacity-0" />
                <LaunchImage src={v.images[1]} alt={`${LAUNCH.name} ${v.label} - espalda`} className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute left-3 top-3 bg-[#b6f23c] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2a0a57]">Nuevo</span>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-tight">{v.label}</h3>
                  <p className="text-xs text-white/50">Tallas {v.sizes}</p>
                </div>
                {LAUNCH.price !== null && <p className="font-bold">{formatCRC(LAUNCH.price)}</p>}
              </div>
              <p className="mt-3 inline-block border-b border-[#b6f23c] pb-0.5 text-xs font-bold uppercase tracking-[0.2em] text-[#b6f23c] group-hover:text-white">
                Comprar ahora →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
