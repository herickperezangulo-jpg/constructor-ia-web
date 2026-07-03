import Link from "next/link";
import { Logo } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-12">
        <div className="mb-8 flex items-center justify-between">
          <Logo />
          <Link href="/" className="text-sm link-muted flex items-center gap-1">
            <Icon name="arrow" className="h-4 w-4 rotate-180" /> Inicio
          </Link>
        </div>
        {children}
        <p className="mt-8 text-center text-xs text-faint">
          <Icon name="shield" className="mr-1 inline h-4 w-4 text-ia" />
          Acceso seguro · Validado con tu membresía activa
        </p>
      </div>
    </div>
  );
}
