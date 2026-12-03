"use client";
import { KeyboardEvent, useState } from "react";
import { Ep, Tri } from "../EpSymbol";
import { v } from "@/lib/vars";

const AREAS: [string, string, 0 | 1][] = [
  ["Atendimento", "Respostas consistentes em qualquer canal, a qualquer hora.", 0],
  ["Comercial", "Oportunidades acompanhadas no tempo certo, sem se perder no caminho.", 0],
  ["Experiência do cliente", "Cada contato reconhece o histórico de quem está do outro lado.", 0],
  ["Agendamentos", "Agendas que se organizam, confirmam e remarcam com menos esforço.", 0],
  ["Comunicação", "A mensagem certa no momento certo, sem disparo manual.", 0],
  ["Operações", "Rotinas que acontecem no tempo certo, com menos intervenção manual.", 1],
  ["Documentos", "Documentos lidos, classificados e encaminhados para quem precisa.", 1],
  ["Dados", "Informação espalhada vira uma base confiável e fácil de consultar.", 1],
  ["Gestão", "Visão clara do que acontece, para decidir com mais segurança.", 1],
  ["Processos internos", "Aprovações e etapas que fluem sem retrabalho.", 1],
];
const cx = 500, cy = 320, R = 270;
const angTop = [-160, -125, -90, -55, -20], angBot = [160, 125, 90, 55, 20];
const PTS = AREAS.map((a, i) => {
  const ang = (a[2] === 0 ? angTop[i] : angBot[i - 5]) * Math.PI / 180;
  // arredonda: Math.cos do Node e do navegador divergem na última casa e quebram a hidratação
  const x = +(cx + Math.cos(ang) * R).toFixed(3), y = +(cy + Math.sin(ang) * R).toFixed(3);
  const right = Math.cos(ang) > 0.2, left = Math.cos(ang) < -0.2;
  return {
    x, y,
    tx: x + (right ? 18 : left ? -18 : 0),
    ty: y + (a[2] === 0 ? (left || right ? 5 : -18) : (left || right ? 5 : 30)),
    anchor: (right ? "start" : left ? "end" : "middle") as "start" | "end" | "middle",
  };
});
const MONO = "Geist Mono, monospace";

export function Ecossistema() {
  const [act, setAct] = useState(-1);   // área acesa agora
  const [note, setNote] = useState(-1); // a nota guarda a última área, como no protótipo
  const on = (i: number) => { setAct(i); setNote(i); };
  const off = () => setAct(-1);
  const key = (i: number) => (e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); on(i); } };

  return (
    <section className="sec abyss eco grid-bg" id="ecossistema" data-sec>
      <div className="in-wrap">
        <div className="head">
          <div className="eyebrow rv"><Tri />Ecossistema Epoch</div>
          <h2 className="h2 rv" style={v({ "--d": "80ms", maxWidth: "18ch" })}>Uma camada inteligente entre todas as partes da operação.</h2>
          <p className="lead rv" style={v({ "--d": "160ms" })}>Da conversa com o cliente ao relatório da diretoria, a Epoch conecta as áreas que hoje funcionam separadas.</p>
        </div>
        <div className={"eco-map" + (act >= 0 ? " hov" : "")} id="ecoMap">
          <svg viewBox="0 0 1000 640" role="group" aria-label="Mapa do ecossistema Epoch">
            <defs><radialGradient id="eg"><stop offset="0" stopColor="#2F6BFF" stopOpacity=".25" /><stop offset="1" stopColor="#2F6BFF" stopOpacity="0" /></radialGradient></defs>
            <circle cx="500" cy="320" r="170" fill="url(#eg)" />
            <g className="orbit"><circle cx="500" cy="320" r="270" fill="none" stroke="#1F3563" /><circle cx="500" cy="50" r="3" fill="#2F6BFF" /><circle cx="500" cy="590" r="3" fill="#2F6BFF" /></g>
            <circle cx="500" cy="320" r="150" fill="none" stroke="#12244A" strokeDasharray="2 6" />
            <line x1="160" y1="320" x2="840" y2="320" stroke="#1F3563" strokeDasharray="2 6" />
            <text x="160" y="306" fill="#9DAAC4" fontFamily={MONO} fontSize="11" letterSpacing="1.2">RELAÇÃO COM CLIENTES ↑</text>
            <text x="160" y="344" fill="#9DAAC4" fontFamily={MONO} fontSize="11" letterSpacing="1.2">OPERAÇÃO INTERNA ↓</text>
            <g id="ecoLines">
              {PTS.map((p, i) => <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} pathLength={1} className={"ln" + (act === i ? " on" : "")} style={{ transitionDelay: i * 60 + "ms" }} />)}
            </g>
            <path d="M444 262H530A26 26 0 0 1 556 288V378H444Z" fill="#12244A" stroke="#8DB1FF" strokeWidth="1.5" />
            <use href="#ep" x="482" y="290" width="36" height="44" fill="#2F6BFF" />
            <text x="500" y="360" textAnchor="middle" fill="#E9EEF8" fontFamily={MONO} fontSize="11" letterSpacing="2">EPOCH</text>
            <g id="ecoAreas">
              {AREAS.map((a, i) => {
                const p = PTS[i];
                return (
                  <g key={a[0]} className={"area" + (act === i ? " on" : "")} tabIndex={0} role="button" aria-label={a[0] + ": " + a[1]}
                    onPointerEnter={() => on(i)} onFocus={() => on(i)} onPointerLeave={off} onBlur={off} onClick={() => on(i)} onKeyDown={key(i)}>
                    <circle cx={p.x} cy={p.y} r="26" fill="transparent" style={{ stroke: "none" }} />
                    <circle cx={p.x} cy={p.y} r="7" />
                    <text x={p.tx} y={p.ty} textAnchor={p.anchor}>{a[0]}</text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>
        <div className="eco-note" id="ecoNote" aria-live="polite">
          {note < 0
            ? <><span className="k">Passe o cursor ou toque em uma área</span><span className="v">Cada ponto é uma parte da empresa que pode ganhar inteligência.</span></>
            : <><span className="k">{AREAS[note][0]}</span><span className="v">{AREAS[note][1]}</span></>}
        </div>
        <div className="eco-tree" id="ecoTree">
          <span className="center"><Ep width={14} height={17} />EPOCH</span>
          {([["Relação com clientes", 0], ["Operação interna", 1]] as const).map(([h, grp]) => (
            <div key={h}>
              <h3>{h}</h3>
              <ul>{AREAS.filter(a => a[2] === grp).map(a => <li key={a[0]}><b>{a[0]}</b><span>{a[1]}</span></li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
