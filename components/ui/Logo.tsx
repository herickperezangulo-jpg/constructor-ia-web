"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

// Cadena de reservas: PNG generado por IA → SVG vectorial → ícono.
const SOURCES = ["/brand/logo-mark.png", "/logo-mark.svg"];

export function Logo({ className }: { className?: string }) {
  const [idx, setIdx] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);

  const fail = () => setIdx((i) => i + 1);

  // Si la imagen falló ANTES de la hidratación, onError no dispara:
  // comprobamos el estado real del <img> ya montado.
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) fail();
  }, [idx]);

  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5", className)}>
      <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-cyan to-neon text-[#04121a] shadow-glow">
        {idx < SOURCES.length ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={imgRef}
            src={SOURCES[idx]}
            alt=""
            width={36}
            height={36}
            className="h-full w-full object-cover"
            onError={fail}
          />
        ) : (
          <Icon name="logo" className="h-5 w-5" />
        )}
      </span>
      <span className="font-display text-lg font-bold tracking-tight">
        Constructor<span className="text-cyan">IA</span>
      </span>
    </Link>
  );
}
