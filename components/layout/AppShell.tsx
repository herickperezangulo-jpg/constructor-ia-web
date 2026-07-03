"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import { currentUser } from "@/data/user";

type NavItem = { href: string; label: string; icon: string };

export function AppShell({
  nav,
  variant = "campus",
  children,
}: {
  nav: NavItem[];
  variant?: "campus" | "admin";
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isAdmin = variant === "admin";

  const isActive = (href: string) =>
    href === "/dashboard" || href === "/admin"
      ? pathname === href
      : pathname.startsWith(href);

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[264px_1fr]">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 border-r border-line/70 bg-surface/80 backdrop-blur-xl transition-transform lg:static lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-line/70 px-5">
          <Logo />
          <button className="btn-ghost !px-2 !py-1.5 lg:hidden" onClick={() => setOpen(false)} aria-label="Cerrar">
            <Icon name="arrow" className="h-4 w-4 rotate-180" />
          </button>
        </div>

        <div className="px-3 py-4">
          {isAdmin && (
            <span className="mb-2 ml-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-neon">
              <Icon name="shield" className="h-3.5 w-3.5" /> Panel admin
            </span>
          )}
          <nav className="space-y-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive(item.href)
                    ? "bg-cyan/10 text-cyan shadow-[inset_0_0_0_1px_rgba(34,211,238,.25)]"
                    : "text-muted hover:bg-elevated hover:text-ink",
                )}
              >
                <Icon name={item.icon} className="h-[18px] w-[18px]" />
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-6 border-t border-line/70 pt-4">
            <Link
              href={isAdmin ? "/dashboard" : "/admin"}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted hover:bg-elevated hover:text-ink"
            >
              <Icon name={isAdmin ? "home" : "settings"} className="h-[18px] w-[18px]" />
              {isAdmin ? "Ir al campus" : "Panel admin"}
            </Link>
            <Link href="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted hover:bg-elevated hover:text-ink">
              <Icon name="arrow" className="h-[18px] w-[18px] rotate-180" /> Salir
            </Link>
          </div>
        </div>
      </aside>

      {open && <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Main */}
      <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-line/70 bg-base/80 px-5 backdrop-blur-xl">
          <button className="btn-ghost !px-2 !py-1.5 lg:hidden" onClick={() => setOpen(true)} aria-label="Menú">
            <Icon name="grid" className="h-4 w-4" />
          </button>
          <div className="hidden text-sm text-muted sm:block">
            {isAdmin ? "Controlador principal" : "Tu campus Constructor IA"}
          </div>
          <div className="ml-auto flex items-center gap-3">
            <span className="chip"><span className="h-2 w-2 rounded-full bg-ia" /> Membresía activa</span>
            <div className="flex items-center gap-2.5">
              <span className={cn("grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br text-sm font-bold text-[#04121a]", currentUser.avatarColor)}>
                {currentUser.name[0]}
              </span>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold leading-tight">{currentUser.name}</p>
                <p className="text-xs capitalize text-muted">{currentUser.role}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
