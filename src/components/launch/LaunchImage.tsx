"use client";

import { useEffect, useRef, useState } from "react";

// <img> simple con respaldo morado mientras las fotos del lanzamiento no estén subidas.
export default function LaunchImage({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // Si la imagen falló antes de que React cargara, onError nunca se dispara.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true); // eslint-disable-line react-hooks/set-state-in-effect
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-[#2a1450] via-[#1a1a22] to-[#0f3b33] ${className}`}
      >
        <span className="font-marker text-2xl text-[#4cc552]/80">Locos por Vos</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
