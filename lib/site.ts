// Pendências de marca: preencha quando houver os valores oficiais. null = mostra "a definir".
export const CONTACT_EMAIL: string | null = null;
export const LINKEDIN_URL: string | null = null;
export const PRIVACY_URL = "#top";
export const TERMS_URL = "#top";

export const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "https://formspree.io/f/xgakggew";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const TITLE = "Epoch · Infraestrutura inteligente para empresas";
export const DESCRIPTION =
  "A Epoch desenvolve soluções de inteligência artificial, automação e tecnologia para conectar processos, dados e pessoas em operações mais inteligentes.";
