const PHRASE = ["LOCOS POR VOS", "VALIENTES POR SIEMPRE", "YA DISPONIBLE", "HA HA HA"];

export default function LaunchMarquee() {
  const items = [...PHRASE, ...PHRASE, ...PHRASE, ...PHRASE];
  return (
    <div className="overflow-hidden bg-[#b6f23c] py-3 text-[#2a0a57]" aria-hidden="true">
      <div className="launch-marquee flex w-max gap-10 whitespace-nowrap text-sm font-black uppercase tracking-[0.25em]">
        {[...items, ...items].map((t, i) => (
          <span key={i}>{t} ✦</span>
        ))}
      </div>
    </div>
  );
}
