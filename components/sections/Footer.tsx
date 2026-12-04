import { Ep } from "../EpSymbol";
import { LINKEDIN_URL, PRIVACY_URL, TERMS_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer>
      <div className="in-wrap">
        <div className="top">
          <div>
            <a className="logo" href="#top"><Ep />Epoch</a>
            <p className="cats">Inteligência Artificial · Automação · Software · Integrações</p>
          </div>
          <nav aria-label="Epoch"><h3>Epoch</h3><ul><li><a href="/#atuacao">Atuação</a></li><li><a href="/#ecossistema">Ecossistema</a></li><li><a href="/#como">Como trabalhamos</a></li><li><a href="/#sobre">Sobre</a></li></ul></nav>
          <div><h3>Institucional</h3><ul><li><a href={PRIVACY_URL}>Privacidade</a></li><li><a href={TERMS_URL}>Termos</a></li></ul></div>
          <div><h3>Contato</h3><ul><li><a href="/#contato">Conversar com a Epoch</a></li><li>{LINKEDIN_URL
            ? <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            : <span style={{ color: "var(--bruma)" }}>LinkedIn · a definir</span>}</li></ul></div>
        </div>
        <div className="base"><span>© 2026 Epoch</span></div>
      </div>
    </footer>
  );
}
