const PHRASE = ["VALIENTES POR SIEMPRE", "LOCOS POR VOS", "♠ ♦ ♣ ♥", "YA DISPONIBLE", "ENTREGA EL MISMO DÍA", "HA HA HA"];

export default function LaunchMarquee() {
  const items = [...PHRASE, ...PHRASE, ...PHRASE];
  return (
    <div className="overflow-hidden border-y border-black bg-[#4cc552] py-3 text-black" aria-hidden="true">
      <div className="launch-marquee flex w-max gap-10 whitespace-nowrap text-sm font-black uppercase tracking-[0.25em]">
        {[...items, ...items].map((t, i) => (
          <span key={i} className={t.startsWith("HA") || t.startsWith("LOCOS") ? "font-marker normal-case tracking-normal text-lg" : ""}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
