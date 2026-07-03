import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Fondo
        base: "#05070d",       // negro azulado
        surface: "#0a0e1a",    // navy profundo
        elevated: "#0f1524",   // cards
        line: "#1b2436",       // bordes finos
        // Marca
        cyan: {
          DEFAULT: "#22d3ee",
          soft: "#67e8f9",
        },
        neon: "#3b82f6",       // azul neón
        ia: "#34d399",         // verde IA (acento)
        // Texto
        ink: "#f8fafc",
        muted: "#94a3b8",
        faint: "#64748b",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(34,211,238,.15), 0 0 40px -10px rgba(59,130,246,.45)",
        "glow-ia": "0 0 0 1px rgba(52,211,153,.2), 0 0 40px -12px rgba(52,211,153,.4)",
        card: "0 1px 0 0 rgba(255,255,255,.03) inset, 0 20px 40px -24px rgba(0,0,0,.8)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, #05070d 80%), repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(148,163,184,.06) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(148,163,184,.06) 40px)",
        "radial-glow":
          "radial-gradient(600px circle at 50% 0%, rgba(59,130,246,.18), transparent 60%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-soft": {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: ".4" },
        },
      },
      animation: {
        "fade-up": "fade-up .6s cubic-bezier(.2,.7,.2,1) both",
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
