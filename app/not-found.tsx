import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Página não encontrada · Epoch", description: "O endereço acessado não existe no site da Epoch." };

export default function NotFound() {
  return (
    <LegalPage title="Página não encontrada.">
      <p className="lead" style={{ marginTop: 24 }}>O endereço que você acessou não existe ou mudou de lugar.</p>
      <a className="btn" href="/">Voltar ao início <span className="ar">→</span></a>
    </LegalPage>
  );
}
