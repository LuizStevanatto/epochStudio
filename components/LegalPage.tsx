import { Ep, EpSymbol } from "./EpSymbol";
import { Footer } from "./sections/Footer";

// Casca das páginas institucionais (privacidade, termos, 404): logo de volta à home + conteúdo + rodapé
export function LegalPage({ title, updated, children }: { title: string; updated?: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <EpSymbol />
      <header className="legal-top">
        <div className="in-wrap"><a className="logo" href="/" aria-label="Epoch, início"><Ep />Epoch</a></div>
      </header>
      <main id="top" className="legal">
        <div className="in-wrap">
          <h1 className="h2">{title}</h1>
          {updated && <p className="upd">Última atualização: {updated}</p>}
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}

// Marca de texto pendente: visível na página e fácil de achar com grep "PREENCHER"
export const Todo = ({ children }: { children: React.ReactNode }) => <mark className="todo">[PREENCHER: {children}]</mark>;
