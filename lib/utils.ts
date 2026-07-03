export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function levelColor(level: string) {
  switch (level) {
    case "inicial":
      return "text-ia border-ia/40 bg-ia/10";
    case "intermedio":
      return "text-cyan border-cyan/40 bg-cyan/10";
    case "avanzado":
      return "text-neon border-neon/40 bg-neon/10";
    default:
      return "text-muted border-line bg-surface";
  }
}
