import { Tri } from "../EpSymbol";
import { v } from "@/lib/vars";

const S = { viewBox: "0 0 64 64", fill: "none", stroke: "#2F6BFF", strokeWidth: 1.5, "aria-hidden": true } as const;
const STEPS = [
  { n: "01", h: "Entendemos", p: "Mapeamos a operação, processos e oportunidades.",
    icon: <svg {...S}><circle cx="28" cy="28" r="16" /><path d="M40 40l14 14" /><path d="M20 28h16M28 20v16" strokeOpacity=".5" /></svg> },
  { n: "02", h: "Projetamos", p: "Desenhamos uma arquitetura tecnológica adequada à realidade da empresa.",
    icon: <svg {...S}><rect x="6" y="6" width="52" height="52" strokeOpacity=".4" /><path d="M6 24h52M24 24v34M24 42h34" /></svg> },
  { n: "03", h: "Construímos", p: "Desenvolvemos e integramos as soluções necessárias.",
    icon: <svg {...S}><rect x="6" y="38" width="52" height="18" /><rect x="14" y="20" width="36" height="14" /><path d="M22 6h20a6 6 0 0 1 6 6v4H22z" /></svg> },
  { n: "04", h: "Evoluímos", p: "Acompanhamos a operação e ampliamos a infraestrutura conforme o negócio cresce.",
    icon: <svg {...S}><path d="M52 32a20 20 0 1 1-6-14.2" /><path d="M48 8v10H38" /></svg> },
];

export function ComoTrabalhamos() {
  return (
    <section className="sec light how" id="como" data-sec data-light>
      <div className="in-wrap">
        <div className="head">
          <div>
            <div className="eyebrow rv"><Tri />Como trabalhamos</div>
            <h2 className="h2 rv" style={v({ "--d": "80ms" })}>Do diagnóstico à evolução contínua.</h2>
          </div>
          <p className="lead rv" style={v({ "--d": "160ms" })}>A Epoch não entrega um software pronto de prateleira. Cada projeto passa por diagnóstico, arquitetura, implementação e acompanhamento.</p>
        </div>
        <div className="steps" id="steps">
          <div className="rail"><i></i></div>
          {STEPS.map(s => (
            <div className="step" key={s.n}><span className="nd"></span><span className="n">{s.n}</span><h3>{s.h}</h3><p>{s.p}</p>{s.icon}</div>
          ))}
        </div>
        <div className="loop" id="loop">
          <svg viewBox="0 0 1000 56" preserveAspectRatio="none" aria-hidden="true"><path d="M880 0 V30 Q880 50 860 50 H30 Q10 50 10 30 V0" fill="none" stroke="#2F6BFF" strokeWidth="1.5" pathLength={1} vectorEffect="non-scaling-stroke" /></svg>
          <span className="lbl">↺ A evolução volta ao entendimento</span>
        </div>
        <div className="loop-m">↺ E o ciclo recomeça conforme a empresa cresce</div>
      </div>
    </section>
  );
}
