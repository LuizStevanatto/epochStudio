"use client";
import { Ep } from "./EpSymbol";

const ITEMS: [string, string][] = [["#atuacao", "Atuação"], ["#ecossistema", "Ecossistema"], ["#como", "Como trabalhamos"], ["#sobre", "Sobre"]];

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div className="menu" id="menu" hidden={!open}>
      <div className="top">
        <span className="logo"><Ep />Epoch</span>
        <button className="x" type="button" id="menuClose" aria-label="Fechar menu" onClick={onClose}>×</button>
      </div>
      {ITEMS.map(([href, label], i) => (
        <a key={href} className="it" href={href} onClick={onClose}>{label} <span>0{i + 1}</span></a>
      ))}
      <button className="btn" type="button" data-contact="menu" onClick={onClose}>Fale com a Epoch <span className="ar">→</span></button>
    </div>
  );
}
