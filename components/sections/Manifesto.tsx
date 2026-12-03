import { Tri } from "../EpSymbol";

export function Manifesto() {
  return (
    <section className="mani" id="manifesto" data-sec>
      <div className="stick">
        <svg className="lines" id="maniLines" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
          <g fill="none" stroke="#2F6BFF" strokeWidth="1.2" vectorEffect="non-scaling-stroke"><path /><path /><path /><path /></g>
        </svg>
        <div className="in-wrap">
          <div className="eyebrow" style={{ marginBottom: 40 }}><Tri />Manifesto</div>
          <h2 id="maniH"><span className="w"><span>Não acreditamos</span></span><span className="w"><span>em tecnologia</span></span><span className="w"><span className="iso">isolada.</span></span></h2>
          <p id="maniP">Criamos ecossistemas em que inteligência artificial, automações, sistemas e dados trabalham juntos.</p>
        </div>
      </div>
    </section>
  );
}
