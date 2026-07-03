"use client";

import Link from "next/link";
import { useState } from "react";
import { publicNav } from "@/lib/nav";
import { Logo } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-base/80 backdrop-blur-xl">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-6 lg:flex">
          {publicNav.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm link-muted">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/login" className="btn-ghost">Iniciar sesión</Link>
          <Link href="/register" className="btn-primary">Unirme</Link>
        </div>

        <button
          className="btn-ghost lg:hidden"
          aria-label="Menú"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "arrow" : "grid"} />
        </button>
      </div>

      {open && (
        <div className="border-t border-line/70 bg-surface lg:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {publicNav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm link-muted hover:bg-elevated"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2">
              <Link href="/login" className="btn-ghost flex-1">Entrar</Link>
              <Link href="/register" className="btn-primary flex-1">Unirme</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
