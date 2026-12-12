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
        className={`launch-ha-bg flex items-center justify-center bg-[#4a1592] ${className}`}
      >
        <span className="text-[#b6f23c] text-xs tracking-[0.3em] uppercase">Locos por vos</span>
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
