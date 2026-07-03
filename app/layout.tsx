import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Constructor IA — Aprende IA, crea sistemas y escala tu empresa AEC",
    template: "%s · Constructor IA",
  },
  description:
    "Plataforma para arquitectos, ingenieros y constructores que usan inteligencia artificial, sistemas, marketing y gestión para construir una empresa AEC rentable.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  openGraph: {
    title: "Constructor IA",
    description: "Aprende IA, crea sistemas y escala tu empresa AEC.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${space.variable}`}>
      <body>{children}</body>
    </html>
  );
}
