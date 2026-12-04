import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { CF_BEACON_TOKEN, DESCRIPTION, SITE_URL, TITLE, pageMeta } from "@/lib/site";
import "./globals.css";

// adjustFontFallback desligado: "→" e "↺" não existem no Geist e devem cair no Arial puro, como no protótipo
const geist = Geist({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], display: "swap", variable: "--font-geist", adjustFontFallback: false });
const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", variable: "--font-geist-mono", adjustFontFallback: false });

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), ...pageMeta("/", TITLE, DESCRIPTION) };

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#050B1A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        {/* .js antes da primeira pintura, para a entrada do H1 não piscar (o protótipo também marca no carregamento) */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Cloudflare Web Analytics: sem cookies, então sem banner. Sem token, não carrega. */}
        {CF_BEACON_TOKEN && <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon={JSON.stringify({ token: CF_BEACON_TOKEN })} />}
      </head>
      <body>{children}</body>
    </html>
  );
}
