import type { ReactNode } from "react";

// Marco de carta de naipe con los símbolos de los puños de la camiseta.
export const SUITS = ["♠", "♦", "♣", "♥"];

export default function CardFrame({
  children,
  suit = "♦",
  tilt = 0,
  className = "",
}: {
  children: ReactNode;
  suit?: string;
  tilt?: number;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-2xl border border-white/10 bg-[#16161b] p-3 sm:p-4 ${className}`}
      style={{ transform: tilt ? `rotate(${tilt}deg)` : undefined }}
    >
      <span className="absolute left-2 top-2 flex flex-col items-center text-[13px] leading-none text-[#7cff5b]" aria-hidden="true">
        {suit}
        <span className="mt-0.5">{suit}</span>
      </span>
      <span className="absolute bottom-2 right-2 flex rotate-180 flex-col items-center text-[13px] leading-none text-[#7cff5b]" aria-hidden="true">
        {suit}
        <span className="mt-0.5">{suit}</span>
      </span>
      <div className="relative overflow-hidden rounded-lg">{children}</div>
    </div>
  );
}
