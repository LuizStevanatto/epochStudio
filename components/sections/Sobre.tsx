import { Tri } from "../EpSymbol";
import { v } from "@/lib/vars";

export function Sobre() {
  return (
    <section className="sec about" id="sobre" data-sec data-light>
      <div className="in-wrap">
        <div>
          <div className="eyebrow rv" style={{ color: "var(--azul)" }}><Tri />Sobre a Epoch</div>
          <h2 className="h2 rv" style={v({ "--d": "80ms" })}>Construímos o que vem depois.</h2>
        </div>
        <div className="copy rv" style={v({ "--d": "160ms" })}>
          <p>A Epoch nasce para aproximar empresas das possibilidades reais da inteligência artificial.</p>
          <p>Unimos tecnologia, automação e desenvolvimento para transformar processos complexos em estruturas mais simples, conectadas e inteligentes.</p>
          <span className="sig">Epoch</span>
        </div>
      </div>
      <div className="spacer"></div>
    </section>
  );
}
