"use client";
import { useEffect, useRef } from "react";
import { Tri } from "../EpSymbol";
import { startCore } from "../hero/coreCanvas";
import { v } from "@/lib/vars";

const LINES = ["Inteligência que", "transforma a forma", "como empresas", "operam."];

export function Hero() {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => startCore(wrap.current!, cv.current!), []);

  return (
    <section className="hero grid-bg" data-sec>
      <div className="in-wrap">
        <div>
          <div className="eyebrow"><Tri />Infraestrutura inteligente para empresas</div>
          <h1>{LINES.map((l, i) => <span className="ln" key={i}><span style={v({ "--i": i })}>{l}</span></span>)}</h1>
          <p className="lead">A Epoch desenvolve soluções de inteligência artificial, automação e tecnologia para conectar processos, dados e pessoas em operações mais inteligentes.</p>
          <div className="ctas">
            <button className="btn" type="button" data-contact="hero">Fale com a Epoch <span className="ar">→</span></button>
            <a className="btn ghost" href="#posicionamento">Conheça a Epoch</a>
          </div>
          <div className="scrollhint"><Tri />Role para entrar no sistema</div>
        </div>
        <div className="core-wrap" id="coreWrap" ref={wrap}>
          <canvas id="core" ref={cv} aria-label="Pessoas, processos, sistemas e dados entram na infraestrutura Epoch e saem como experiências, operações e decisões" role="img"></canvas>
        </div>
      </div>
    </section>
  );
}
