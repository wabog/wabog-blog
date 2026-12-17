import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Analytics } from "@/components/analytics";
import { ThemeInit } from "@/components/theme-init";
import { Attribution } from "@/components/attribution";

// Identidad 2026: Geist para todo y Newsreader 400 solo en titulares grandes
// (los mismos archivos autohospedados de wabog.com).
const geist = localFont({
  src: [
    { path: "./fonts/geist-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/geist-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/geist-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/geist-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-geist",
  display: "swap",
});

const newsreader = localFont({
  src: [{ path: "./fonts/newsreader-400.woff2", weight: "400", style: "normal" }],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://blog.wabog.com"),
  title: {
    default: "Blog de Wabog — Gestión legal inteligente",
    template: "%s · Blog de Wabog",
  },
  description:
    "Guías y novedades sobre la Rama Judicial de Colombia, radicados, vigilancia procesal y automatización legal con la IA de Wabog.",
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Blog de Wabog",
    locale: "es_CO",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${geist.variable} ${newsreader.variable}`}>
      <body>
        <ThemeInit />
        <Header />
        <main className="site-main">{children}</main>
        <Footer />
        <Analytics />
        <Attribution />
      </body>
    </html>
  );
}
