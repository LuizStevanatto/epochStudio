import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DESCRIPTION, SITE_URL, TITLE, pageMeta } from "@/lib/site";
import { PLAUSIBLE_DOMAIN } from "@/lib/analytics";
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
        {PLAUSIBLE_DOMAIN && <>
          {/* fila oficial do Plausible: eventos disparados antes do script carregar não se perdem */}
          <script dangerouslySetInnerHTML={{ __html: "window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}" }} />
          <script defer data-domain={PLAUSIBLE_DOMAIN} src="https://plausible.io/js/script.js" />
        </>}
      </head>
      <body>{children}</body>
    </html>
  );
}
