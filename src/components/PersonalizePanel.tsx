"use client";

import LaunchImage from "@/components/launch/LaunchImage";
import {
  PERSONALIZATION_FEE,
  PERSONALIZATION_MAX_LETTERS,
  PERSONALIZATION_EXTRA_DAYS,
  normalizeName,
  normalizeNumber,
  countLetters,
} from "@/lib/personalization";

/** Vista previa: foto de la espalda con NOMBRE 00, y el texto del cliente encima. */
export function PersonalizePreview({ backImage, name, number }: { backImage: string; name: string; number: string }) {
  const shownName = name.trim() || "TU NOMBRE";
  const shownNumber = number || "00";
  return (
    <div className="relative mx-auto aspect-[937/1666] h-full max-h-[600px] max-w-full">
      <LaunchImage src={backImage} alt="Vista previa de la espalda personalizada" className="absolute inset-0 h-full w-full" />
      {/* Coordenadas sobre la foto 937x1666 de la espalda con NOMBRE 00 */}
      <svg viewBox="0 0 937 1666" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <rect x="285" y="575" width="395" height="105" fill="#4b1696" />
        <text
          x="468"
          y="662"
          textAnchor="middle"
          fill="white"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="900"
          fontSize="88"
          {...(shownName.length > 7 ? { textLength: 380, lengthAdjust: "spacingAndGlyphs" } : {})}
        >
          {shownName}
        </text>
        <rect x="265" y="685" width="410" height="330" fill="#4b1696" />
        <text
          x="470"
          y="985"
          textAnchor="middle"
          fill="white"
          stroke="#4b1696"
          strokeWidth="6"
          paintOrder="stroke"
          fontFamily="'Arial Narrow', Impact, 'Helvetica Neue', sans-serif"
          fontWeight="900"
          fontSize="330"
          {...(shownNumber.length > 1 ? { textLength: 380, lengthAdjust: "spacingAndGlyphs" } : {})}
        >
          {shownNumber}
        </text>
      </svg>
      <p className="absolute bottom-2 left-0 right-0 text-center text-[10px] text-white/50">Vista previa aproximada</p>
    </div>
  );
}

export default function PersonalizePanel({
  enabled,
  onToggle,
  name,
  number,
  onName,
  onNumber,
}: {
  enabled: boolean;
  onToggle: (v: boolean) => void;
  name: string;
  number: string;
  onName: (v: string) => void;
  onNumber: (v: string) => void;
}) {
  return (
    <div className="mt-6 rounded-lg border border-white/15 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase tracking-tight">Personalízala</p>
          <p className="text-[11px] text-white/50">
            Tu nombre y número en la espalda · +₡{PERSONALIZATION_FEE.toLocaleString()}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-label="Personalizar camiseta"
          onClick={() => onToggle(!enabled)}
          className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${enabled ? "bg-[#b6f23c]" : "bg-white/20"}`}
        >
          <span
            className={`absolute top-1 h-5 w-5 rounded-full bg-[#2a0a57] transition-all ${enabled ? "left-6" : "left-1"}`}
          />
        </button>
      </div>

      {enabled && (
        <div className="mt-4 space-y-4">
          <label className="block">
            <span className="text-[10px] uppercase tracking-wider text-white/50">Nombre</span>
            <input
              value={name}
              onChange={(e) => onName(normalizeName(e.target.value))}
              placeholder="EJ. LÓPEZ"
              autoComplete="off"
              className="mt-1 w-full border border-white/20 bg-black px-3 py-2.5 text-sm uppercase tracking-widest outline-none focus:border-[#b6f23c]"
            />
            <span className="text-[10px] text-white/40">
              {countLetters(name)} / {PERSONALIZATION_MAX_LETTERS} letras
            </span>
          </label>
          <label className="block">
            <span className="text-[10px] uppercase tracking-wider text-white/50">Número</span>
            <input
              value={number}
              onChange={(e) => onNumber(normalizeNumber(e.target.value))}
              placeholder="00"
              inputMode="numeric"
              autoComplete="off"
              className="mt-1 w-full border border-white/20 bg-black px-3 py-2.5 text-center text-sm tracking-widest outline-none focus:border-[#b6f23c]"
            />
            <span className="text-[10px] text-white/40">0 a 99</span>
          </label>
          <ul className="list-disc space-y-1 pl-4 text-[11px] text-white/50">
            <li>Revisá bien la ortografía: se estampa tal cual lo escribís.</li>
            <li>Las camisetas personalizadas no tienen cambio ni devolución.</li>
            <li>Suma {PERSONALIZATION_EXTRA_DAYS} días hábiles a la entrega.</li>
          </ul>
        </div>
      )}
    </div>
  );
}
