"use client";
import { useEffect } from "react";
import { Tri } from "../EpSymbol";
import { clamp, reducedMotion } from "@/lib/scrollEngine";
import { v } from "@/lib/vars";

const PANS = [
  { h: "Experiências inteligentes", p: "Atendimento, comunicação e interação com clientes.",
    art: <svg viewBox="0 0 300 180" aria-hidden="true"><rect x="0" y="20" width="150" height="36" fill="#EEF2F9" stroke="#C6D1E4" /><rect x="60" y="70" width="150" height="36" fill="#2F6BFF" /><path d="M210 88 H262" stroke="#2F6BFF" strokeWidth="1.5" strokeDasharray="4 6" /><path d="M262 66H282A18 18 0 0 1 300 84V110H262Z" fill="#fff" stroke="#2F6BFF" strokeWidth="1.5" /><circle cx="281" cy="92" r="5" fill="#2F6BFF" /><rect x="12" y="34" width="90" height="8" fill="#C6D1E4" /><rect x="72" y="84" width="110" height="8" fill="#fff" opacity=".7" /><rect x="0" y="124" width="120" height="36" fill="#EEF2F9" stroke="#C6D1E4" /><rect x="12" y="138" width="70" height="8" fill="#C6D1E4" /></svg> },
  { h: "Operações automatizadas", p: "Fluxos, documentos, tarefas e processos internos.",
    art: <svg viewBox="0 0 300 180" aria-hidden="true"><path d="M0 90H300" stroke="#C6D1E4" /><path d="M0 90H200" stroke="#2F6BFF" strokeWidth="1.5" /><g fill="#fff" stroke="#2F6BFF" strokeWidth="1.5"><rect x="20" y="70" width="40" height="40" /><rect x="100" y="70" width="40" height="40" /><rect x="180" y="70" width="40" height="40" /></g><rect x="260" y="70" width="40" height="40" fill="#fff" stroke="#C6D1E4" /><path d="M110 36h20l8 8v22h-28z" fill="#2F6BFF" /><g fill="#2F6BFF"><circle cx="40" cy="90" r="4" /><circle cx="120" cy="90" r="4" /><circle cx="200" cy="90" r="4" /></g><text x="0" y="150" fontFamily="Geist Mono, monospace" fontSize="10" fill="#5A6A86">RECEBE · VALIDA · ENCAMINHA · ARQUIVA</text></svg> },
  { h: "Decisões orientadas por dados", p: "Informações organizadas para acompanhar desempenho e apoiar decisões.",
    art: <svg viewBox="0 0 300 180" aria-hidden="true"><g stroke="#E1E7F1"><line x1="0" y1="40" x2="300" y2="40" /><line x1="0" y1="90" x2="300" y2="90" /><line x1="0" y1="140" x2="300" y2="140" /></g><g fill="#9FB0CF"><circle cx="20" cy="130" r="3" /><circle cx="48" cy="112" r="3" /><circle cx="70" cy="138" r="3" /><circle cx="96" cy="100" r="3" /><circle cx="128" cy="110" r="3" /><circle cx="150" cy="82" r="3" /><circle cx="182" cy="92" r="3" /><circle cx="206" cy="62" r="3" /><circle cx="238" cy="70" r="3" /><circle cx="262" cy="44" r="3" /></g><path d="M10 140 C 90 118, 170 92, 290 36" fill="none" stroke="#2F6BFF" strokeWidth="2" /><circle cx="290" cy="36" r="6" fill="#2F6BFF" /></svg> },
];

export function Possibilidades() {
  // porte do protótipo: classes trocadas direto no DOM
  useEffect(() => {
    const d = document, RM = reducedMotion();
    const ac = new AbortController(), sig = { signal: ac.signal };
    const pans = [...d.querySelectorAll<HTMLElement>(".pan")], dots = [...d.querySelectorAll("#accDots i")], accEl = d.getElementById("acc")!;
    const isCarousel = () => innerWidth <= 900;
    const setPan = (i: number) => { pans.forEach((p, k) => { p.classList.toggle("on", k === i); p.setAttribute("aria-expanded", String(k === i)) }); dots.forEach((x, k) => x.classList.toggle("on", k === i)) };
    pans.forEach((p, i) => {
      p.addEventListener("pointerenter", () => { if (!isCarousel()) setPan(i) }, sig);
      p.addEventListener("focus", () => { if (!isCarousel()) setPan(i) }, sig);
      p.addEventListener("click", () => { if (!isCarousel()) setPan(i) }, sig);
    });
    let curPan = 0;
    accEl.addEventListener("scroll", () => { if (!isCarousel()) return; const w = pans[0].offsetWidth + 12; curPan = Math.round(accEl.scrollLeft / w); dots.forEach((x, k) => x.classList.toggle("on", k === curPan)) }, { passive: true, signal: ac.signal });
    const goPan = (i: number) => { curPan = clamp(i, 0, 2); pans[curPan].scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "nearest", inline: "start" }) };
    d.getElementById("accPrev")!.addEventListener("click", () => goPan(curPan - 1), sig);
    d.getElementById("accNext")!.addEventListener("click", () => goPan(curPan + 1), sig);
    accEl.addEventListener("keydown", e => { if (!isCarousel()) return; if (e.key === "ArrowRight") { e.preventDefault(); goPan(curPan + 1) } if (e.key === "ArrowLeft") { e.preventDefault(); goPan(curPan - 1) } }, sig);
    return () => ac.abort();
  }, []);

  return (
    <section className="sec light poss" id="possibilidades" data-sec data-light>
      <div className="in-wrap">
        <div className="head">
          <div className="eyebrow rv"><Tri />Possibilidades</div>
          <h2 className="h2 rv" style={v({ "--d": "80ms", maxWidth: "16ch" })}>Uma infraestrutura. Diferentes possibilidades.</h2>
        </div>
        <div className="acc" id="acc">
          {PANS.map((x, i) => (
            <button key={x.h} type="button" className={"pan" + (i === 0 ? " on" : "")} data-i={i} aria-expanded={i === 0}>
              <div className="art">{x.art}</div>
              <span className="k">0{i + 1}</span>
              <div><h3>{x.h}</h3><p>{x.p}</p></div>
            </button>
          ))}
        </div>
        <div className="acc-nav" aria-label="Navegar pelas possibilidades">
          <div className="dots" id="accDots">{PANS.map((_, i) => <i key={i} className={i === 0 ? "on" : undefined}></i>)}</div>
          <div className="arrows"><button type="button" id="accPrev" aria-label="Anterior">←</button><button type="button" id="accNext" aria-label="Próxima">→</button></div>
        </div>
      </div>
    </section>
  );
}
