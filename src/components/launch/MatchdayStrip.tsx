"use client";

import { useEffect, useState } from "react";
import { LAUNCH } from "@/data/launch";

// Franja del partido; desaparece sola cuando pasa la fecha.
export default function MatchdayStrip() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    setShow(Date.now() < new Date(LAUNCH.matchday.until).getTime()); // eslint-disable-line react-hooks/set-state-in-effect
  }, []);
  if (!show) return null;
  const [when, where, tagline] = LAUNCH.matchday.lines;
  return (
    <div className="relative z-20 border-y border-[#4cc552]/40 bg-black px-5 py-3 text-white md:px-12">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 text-center">
        <span className="text-xs font-black uppercase tracking-[0.25em] text-[#7cff5b]">{LAUNCH.matchday.label}</span>
        <span className="text-xs font-bold uppercase tracking-[0.2em]">{when}</span>
        <span className="text-xs font-bold uppercase tracking-[0.2em]">{where}</span>
        <span className="font-marker text-base text-[#4cc552]">{tagline}</span>
      </div>
    </div>
  );
}
