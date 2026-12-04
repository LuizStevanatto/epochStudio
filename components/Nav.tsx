"use client";
import { useEffect, useRef, useState } from "react";
import { Ep, Tri } from "./EpSymbol";
import { MobileMenu } from "./MobileMenu";

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // com o drawer aberto, quem trava o scroll é ele
    if (menuOpen) document.body.style.overflow = "hidden";
    else if (!document.documentElement.classList.contains("open")) document.body.style.overflow = "";
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.documentElement.classList.contains("open")) setMenuOpen(false);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="nav" id="nav">
        <div className="in-wrap">
          <a className="logo" href="#top" aria-label="Epoch, início"><Ep />Epoch</a>
          <nav aria-label="Principal">
            <ul>
              <li><a href="#atuacao" data-nav="atuacao">Atuação</a></li>
              <li><a href="#ecossistema" data-nav="ecossistema">Ecossistema</a></li>
              <li><a href="#como" data-nav="como">Como trabalhamos</a></li>
              <li><a href="#sobre" data-nav="sobre">Sobre</a></li>
            </ul>
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <button className="btn" type="button" data-contact="nav">Fale com a Epoch <span className="ar">→</span></button>
            <button className="burger" type="button" id="burger" ref={burger} aria-label="Abrir menu" aria-expanded={menuOpen} aria-controls="menu" onClick={() => setMenuOpen(true)}><Tri /></button>
          </div>
        </div>
        <div className="prog"></div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
