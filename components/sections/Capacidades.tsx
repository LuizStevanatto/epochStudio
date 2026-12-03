"use client";
import { useEffect } from "react";
import { Tri } from "../EpSymbol";
import { DESCS, NAMES, TAGS, getCap, setCap, stickyCap } from "@/lib/capacidades";
import { reducedMotion } from "@/lib/scrollEngine";

const MONO = "Geist Mono, monospace";
const LOOP = "M80 80H400V400H80Z";

export function Capacidades() {
  useEffect(() => {
    const d = document, RM = reducedMotion();
    const ac = new AbortController(), sig = { signal: ac.signal };
    const capSec = d.getElementById("atuacao")!;
    d.querySelectorAll("#capList li button").forEach((b, i) => b.addEventListener("click", () => {
      if (stickyCap()) { const top = capSec.offsetTop + (capSec.offsetHeight - innerHeight) * ((i + .5) / 4); scrollTo({ top, behavior: RM ? "auto" : "smooth" }) } else setCap(i);
    }, sig));
    const capTabs = [...d.querySelectorAll<HTMLElement>("#capTabs button")];
    capTabs.forEach((b, i) => b.addEventListener("click", () => setCap(i), sig));
    d.getElementById("capTabs")!.addEventListener("keydown", e => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { const n = (getCap() + (e.key === "ArrowRight" ? 1 : 3)) % 4; setCap(n); capTabs[n].focus(); capTabs[n].scrollIntoView({ block: "nearest", inline: "nearest" }) }
    }, sig);
    if (RM) d.querySelectorAll(".movers").forEach(m => m.remove());
    return () => ac.abort();
  }, []);

  return (
    <section className="cap" id="atuacao" data-sec>
      <div className="stick">
        <div className="in-wrap">
          <div>
            <div className="eyebrow"><Tri />Áreas de atuação</div>
            <h2 className="h2" style={{ fontSize: "clamp(28px,2.8vw,36px)", maxWidth: "20ch" }}>Quatro capacidades. Uma mesma infraestrutura.</h2>
            <ul className="cap-list" id="capList">
              <li className="bar" aria-hidden="true"></li>
              {NAMES.map((n, i) => (
                <li key={n} className={i === 0 ? "on" : undefined}><button type="button" data-cap={i}><span className="nm">{n}</span><span className="ds"><span>{DESCS[i]}</span></span></button></li>
              ))}
            </ul>
            <div className="cap-count" id="capCount">01 / 04</div>
            <div className="cap-tabs" id="capTabs" role="tablist" aria-label="Capacidades">
              {NAMES.map((n, i) => (
                <button key={n} type="button" role="tab" className={i === 0 ? "on" : undefined} aria-selected={i === 0} data-cap={i}>{n}</button>
              ))}
            </div>
          </div>
          <div>
            <div className="cap-viz" id="capViz">
              <svg viewBox="0 0 480 480" aria-hidden="true">
                <defs><pattern id="cg" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="rgba(141,177,255,.12)" /></pattern></defs>
                <rect width="480" height="480" fill="url(#cg)" />
                {/* estado 0: IA */}
                <g className="st on" data-st="0">
                  <g fill="#8DB1FF">
                    <circle cx="70" cy="120" r="3" /><circle cx="110" cy="80" r="2.5" /><circle cx="56" cy="210" r="3.5" /><circle cx="120" cy="170" r="2" /><circle cx="84" cy="300" r="3" /><circle cx="130" cy="350" r="2.5" /><circle cx="60" cy="390" r="2" /><circle cx="140" cy="260" r="3" />
                  </g>
                  <g stroke="#2F6BFF" strokeWidth="1" opacity=".55" fill="none">
                    <path d="M70 120 Q150 150 180 220" /><path d="M110 80 Q170 140 180 225" /><path d="M56 210 Q130 220 180 235" /><path d="M120 170 Q160 200 180 230" /><path d="M84 300 Q150 270 180 250" /><path d="M130 350 Q170 300 180 255" /><path d="M60 390 Q140 320 180 260" /><path d="M140 260 L180 245" />
                  </g>
                  <path d="M300 240 H430" stroke="#8DB1FF" strokeWidth="2" className="flowline" />
                  <g fill="#8DB1FF"><circle cx="340" cy="240" r="4" /><circle cx="380" cy="240" r="4" /><circle cx="420" cy="240" r="4" /></g>
                  <text x="440" y="226" textAnchor="end" fill="#9DAAC4" fontFamily={MONO} fontSize="11">AÇÃO</text>
                </g>
                {/* estado 1: Automação */}
                <g className="st" data-st="1">
                  <rect id="loopP" x="80" y="80" width="320" height="320" rx="0" fill="none" stroke="#1F3563" />
                  <path d={LOOP} fill="none" stroke="#2F6BFF" strokeWidth="1.5" strokeDasharray="4 10" className="flow" />
                  <g fill="#050B1A" stroke="#8DB1FF" strokeWidth="1.5"><rect x="72" y="72" width="16" height="16" /><rect x="392" y="72" width="16" height="16" /><rect x="392" y="392" width="16" height="16" /><rect x="72" y="392" width="16" height="16" /></g>
                  <g fill="#8DB1FF" className="movers">
                    <circle r="5"><animateMotion dur="6s" repeatCount="indefinite" path={LOOP} /></circle>
                    <circle r="5"><animateMotion dur="6s" begin="-2s" repeatCount="indefinite" path={LOOP} /></circle>
                    <circle r="5"><animateMotion dur="6s" begin="-4s" repeatCount="indefinite" path={LOOP} /></circle>
                  </g>
                  <g stroke="#2F6BFF" strokeWidth="1" opacity=".6"><line x1="240" y1="80" x2="240" y2="180" /><line x1="240" y1="300" x2="240" y2="400" /><line x1="80" y1="240" x2="180" y2="240" /><line x1="300" y1="240" x2="400" y2="240" /></g>
                </g>
                {/* estado 2: Integrações */}
                <g className="st" data-st="2">
                  <g stroke="#2F6BFF" strokeWidth="1.2" fill="none" opacity=".8">
                    <path d="M240 60 Q240 240 396 330" /><path d="M84 150 Q240 240 396 150" /><path d="M84 330 Q240 240 240 420" /><path d="M240 60 L240 180" /><path d="M84 150 L180 210" /><path d="M396 150 L300 210" /><path d="M84 330 L180 270" /><path d="M396 330 L300 270" /><path d="M240 420 L240 300" />
                  </g>
                  <g fontFamily={MONO} fontSize="10.5" fill="#9DAAC4" textAnchor="middle">
                    <g><rect x="200" y="36" width="80" height="28" fill="#12244A" stroke="#8DB1FF" /><text x="240" y="54">SISTEMA</text></g>
                    <g><rect x="44" y="136" width="80" height="28" fill="#12244A" stroke="#8DB1FF" /><text x="84" y="154">CANAL</text></g>
                    <g><rect x="356" y="136" width="80" height="28" fill="#12244A" stroke="#8DB1FF" /><text x="396" y="154">PLATAFORMA</text></g>
                    <g><rect x="44" y="316" width="80" height="28" fill="#12244A" stroke="#8DB1FF" /><text x="84" y="334">PLANILHA</text></g>
                    <g><rect x="356" y="316" width="80" height="28" fill="#12244A" stroke="#8DB1FF" /><text x="396" y="334">APP</text></g>
                    <g><rect x="200" y="406" width="80" height="28" fill="#12244A" stroke="#8DB1FF" /><text x="240" y="424">BASE</text></g>
                  </g>
                </g>
                {/* estado 3: Software & Dados */}
                <g className="st" data-st="3">
                  <g fontFamily={MONO} fontSize="10.5" fill="#9DAAC4">
                    <rect x="110" y="70" width="260" height="34" fill="#12244A" stroke="#8DB1FF" /><text x="124" y="91">INTERFACE</text>
                    <rect x="96" y="116" width="288" height="34" fill="#12244A" stroke="#2F6BFF" opacity=".9" /><text x="110" y="137">REGRAS DO NEGÓCIO</text>
                    <rect x="96" y="330" width="288" height="34" fill="#12244A" stroke="#2F6BFF" /><text x="110" y="351">INTEGRAÇÕES</text>
                    <rect x="80" y="376" width="320" height="34" fill="#2F6BFF" /><text x="94" y="397" fill="#fff">DADOS</text>
                  </g>
                  <g stroke="#2F6BFF" strokeWidth="1"><line x1="240" y1="150" x2="240" y2="180" /><line x1="240" y1="300" x2="240" y2="330" /></g>
                </g>
                {/* núcleo comum */}
                <path d="M180 180H272A28 28 0 0 1 300 208V300H180Z" fill="#12244A" stroke="#8DB1FF" strokeWidth="1.5" />
                <use href="#ep" x="222" y="216" width="36" height="44" fill="#2F6BFF" />
              </svg>
              <span className="tag" id="capTag">{TAGS[0]}</span>
            </div>
            <p className="cap-mdesc" id="capMdesc" style={{ marginTop: 20 }}><b>{NAMES[0]}</b>{DESCS[0]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
