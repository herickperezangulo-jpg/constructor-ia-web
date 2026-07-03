import { cn } from "@/lib/utils";

export { Logo } from "./Logo";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="section-eyebrow">
      <span className="h-px w-6 bg-cyan/60" />
      {children}
    </span>
  );
}

export function ProgressBar({ value, tone = "cyan" }: { value: number; tone?: "cyan" | "ia" }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
      <div
        className={cn(
          "h-full rounded-full transition-all",
          tone === "ia" ? "bg-ia" : "bg-gradient-to-r from-cyan to-neon",
        )}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

export function Badge({
  children,
  tone = "muted",
  className,
}: {
  children: React.ReactNode;
  tone?: "muted" | "cyan" | "ia" | "neon";
  className?: string;
}) {
  const tones = {
    muted: "text-muted border-line bg-surface/70",
    cyan: "text-cyan border-cyan/40 bg-cyan/10",
    ia: "text-ia border-ia/40 bg-ia/10",
    neon: "text-neon border-neon/40 bg-neon/10",
  };
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold", tones[tone], className)}>
      {children}
    </span>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  center,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-muted text-balance">{subtitle}</p>}
    </div>
  );
}
