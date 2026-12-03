// Porte 1:1 do motor de scroll do protótipo (reference/epoch-landing-prototipo.html).
// Um único listener de scroll, agrupado em rAF; valores vão direto para o style dos elementos.
import { setCap, stickyCap } from "./capacidades";

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => 1 - Math.pow(1 - t, 3);
export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// progresso de um elemento passando pela viewport
export const prog = (el: Element, startFrac = 1, endFrac = 0) => {
  const r = el.getBoundingClientRect();
  const start = innerHeight * startFrac, end = innerHeight * endFrac - r.height;
  return clamp((start - r.top) / (start - end));
};
// progresso dentro de uma seção sticky
export const stickyProg = (el: Element) => {
  const r = el.getBoundingClientRect(); const span = r.height - innerHeight;
  return span > 0 ? clamp(-r.top / span) : (r.top < innerHeight * .5 ? 1 : 0);
};

const $ = <T extends Element = HTMLElement>(id: string) => document.getElementById(id) as unknown as T;

export function startScrollEngine(): () => void {
  const d = document, root = d.documentElement, RM = reducedMotion();
  const ac = new AbortController(), sig = { signal: ac.signal };

  /* reveals */
  let io: IntersectionObserver | null = null;
  if ("IntersectionObserver" in window && !RM) {
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("go"); io!.unobserve(e.target) } }), { rootMargin: "0px 0px -8% 0px" });
    d.querySelectorAll(".rv").forEach(r => { if (r.getBoundingClientRect().top > innerHeight) io!.observe(r) });
  }

  const nav = $("nav"), spine = $("spine"), plant = $("plant"), steps = $("steps"), stepEls = [...d.querySelectorAll(".step")], loop = $("loop");
  const mani = $("manifesto"), maniH = $("maniH"), maniP = $("maniP"), maniPaths = [...d.querySelectorAll("#maniLines path")] as SVGPathElement[];
  const cta = $("contato"), mark = $("ctaMark"), secs = [...d.querySelectorAll("[data-sec]")] as HTMLElement[], navLinks = [...d.querySelectorAll("[data-nav]")] as HTMLElement[];
  const map = $("ecoMap"), capSec = $("atuacao"), capList = $("capList");
  const ctaPaths = [...mark.querySelectorAll("path")] as SVGPathElement[];
  const iso = maniH.querySelector(".iso") as HTMLElement;

  // marcadores da espinha
  const mks = secs.map(() => { const m = d.createElement("span"); m.className = "mk"; spine.appendChild(m); return m });
  function placeMarks() { const H = root.scrollHeight - innerHeight; secs.forEach((s, i) => { mks[i].style.top = (clamp(s.offsetTop / H) * 100) + "%" }) }

  let lastY = scrollY;
  function onScroll() {
    const y = scrollY, H = root.scrollHeight - innerHeight, sp = H > 0 ? y / H : 0;
    root.style.setProperty("--sp", sp.toFixed(4));
    nav.classList.toggle("solid", y > 80);
    if (y > lastY + 6 && y > 400 && !root.classList.contains("open")) nav.classList.add("hide"); else if (y < lastY - 6) nav.classList.remove("hide");
    lastY = y;
    // espinha: claro ou escuro + marcador ativo
    let cur = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .5) cur = i });
    mks.forEach((m, i) => m.classList.toggle("on", i <= cur));
    spine.classList.toggle("onlight", secs[cur].hasAttribute("data-light"));
    const id = secs[cur].id; navLinks.forEach(a => a.classList.toggle("on", a.dataset.nav === id));
    if (RM) { return }
    // posicionamento
    plant.style.setProperty("--p", ease(prog(plant, .95, .55)).toFixed(3));
    // atuação
    if (stickyCap()) { const p = stickyProg(capSec); capList.style.setProperty("--cp", p.toFixed(3)); setCap(Math.min(3, Math.floor(p * 4))) }
    // ecossistema linhas
    const ep = prog(map, .9, .5); map.style.setProperty("--e", ease(ep).toFixed(3));
    // como trabalhamos
    const hp = prog(steps, .85, .35); steps.style.setProperty("--p", hp.toFixed(3)); stepEls.forEach((s, i) => s.classList.toggle("on", hp >= i / 4 + .02 || (i === 0 && hp > 0)));
    loop.style.setProperty("--lp", clamp((hp - .85) / .15).toFixed(3));
    // manifesto
    const mp = innerWidth > 760 ? stickyProg(mani) : prog(mani, 1, .2);
    const q = ease(clamp(mp / .35)), is = ease(clamp((mp - .35) / .35)), m4 = ease(clamp((mp - .3) / .5));
    maniH.style.setProperty("--q", q.toFixed(3));
    iso.style.setProperty("--iso", ((1 - is) * (innerWidth > 760 ? 22 : 10)).toFixed(2));
    maniP.style.setProperty("--o", (.15 + .85 * ease(clamp((mp - .55) / .3))).toFixed(3));
    const ys = [80, 230, 380, 530];
    maniPaths.forEach((p, i) => {
      const fromLeft = i % 2 === 0; const x0 = fromLeft ? 0 : 1000; const xm = fromLeft ? lerp(-10, 420, m4) : lerp(1010, 580, m4); const ym = lerp(ys[i], 520, m4);
      p.setAttribute("d", "M" + x0 + " " + ys[i] + " C " + lerp(x0, xm, .6) + " " + ys[i] + " " + xm + " " + lerp(ys[i], ym, .4) + " " + xm + " " + ym + (m4 > .98 ? " L " + (fromLeft ? 1000 : 0) + " 520" : ""));
      p.style.opacity = (.2 + .35 * m4).toFixed(2);
    });
    // CTA
    const cp = innerWidth > 760 ? stickyProg(cta) : prog(cta, 1, .4);
    const k = ease(clamp(cp / .6));
    ctaPaths.forEach((p, i) => p.style.setProperty("--k", clamp(k * 1.25 - i * .08).toFixed(3)));
    cta.classList.toggle("done", k > .97);
  }
  if (RM) {
    ctaPaths.forEach(p => p.style.setProperty("--k", "1")); cta.classList.add("done"); plant.style.setProperty("--p", "1"); steps.style.setProperty("--p", "1"); stepEls.forEach(s => s.classList.add("on")); loop.style.setProperty("--lp", "1");
    maniPaths.forEach((p, i) => { const ys = [80, 230, 380, 530]; p.setAttribute("d", "M" + (i % 2 ? 1000 : 0) + " " + ys[i] + " L 500 520") });
  }
  let ticking = false;
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false }) } }, { passive: true, signal: ac.signal });
  addEventListener("resize", () => { placeMarks(); onScroll() }, sig);
  placeMarks(); onScroll();
  if (d.readyState !== "complete") addEventListener("load", () => { placeMarks(); onScroll() }, sig);
  // a troca de fonte muda alturas; recalcula os marcadores quando ela termina
  d.fonts?.ready.then(() => { if (!ac.signal.aborted) { placeMarks(); onScroll() } });

  return () => { ac.abort(); io?.disconnect(); mks.forEach(m => m.remove()) };
}
