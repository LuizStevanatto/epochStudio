import type { Metadata } from "next";

// Pendências de marca: preencha quando houver os valores oficiais. null = mostra "a definir".
export const CONTACT_EMAIL: string | null = "contato@epochstudio.com.br";
export const LINKEDIN_URL: string | null = null;
export const PRIVACY_URL = "/privacidade";
export const TERMS_URL = "/termos";

export const CF_BEACON_TOKEN = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN || "";

export const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "https://formspree.io/f/xgakggew";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const TITLE = "Epoch · Infraestrutura inteligente para empresas";
export const DESCRIPTION =
  "A Epoch desenvolve soluções de inteligência artificial, automação e tecnologia para conectar processos, dados e pessoas em operações mais inteligentes.";

// Metadados por página: title/description próprios, canonical e og:url. openGraph/twitter são reescritos inteiros pelo Next, então vão completos.
// A imagem vai explícita: o app/opengraph-image.tsx só se aplica a páginas que não reescrevem openGraph.
const OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: TITLE, type: "image/png" };
export const pageMeta = (path: string, title: string, description: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website", locale: "pt_BR", siteName: "Epoch", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
});
