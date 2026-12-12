// Capa de "HA" escritos a mano, como los afiches del manicomio. Decorativa.
const SPOTS: { x: string; y: string; size: number; rot: number; op: number; text?: string }[] = [
  { x: "2%", y: "6%", size: 140, rot: -18, op: 0.55 },
  { x: "78%", y: "2%", size: 110, rot: 14, op: 0.45, text: "HA HA" },
  { x: "62%", y: "70%", size: 170, rot: -8, op: 0.35 },
  { x: "8%", y: "72%", size: 120, rot: 22, op: 0.4, text: "HA HA" },
  { x: "40%", y: "38%", size: 90, rot: -30, op: 0.18 },
  { x: "88%", y: "40%", size: 100, rot: 35, op: 0.3 },
  { x: "28%", y: "88%", size: 80, rot: -12, op: 0.3 },
];

export default function HaScrawl({ intensity = 1 }: { intensity?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
      {SPOTS.map((s, i) => (
        <span
          key={i}
          className="font-marker absolute whitespace-nowrap leading-none text-[#4cc552]"
          style={{
            left: s.x,
            top: s.y,
            fontSize: `clamp(${Math.round(s.size * 0.45)}px, ${s.size / 12}vw, ${s.size}px)`,
            transform: `rotate(${s.rot}deg)`,
            opacity: s.op * intensity,
          }}
        >
          {s.text ?? "HA"}
        </span>
      ))}
    </div>
  );
}
