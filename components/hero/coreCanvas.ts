// Porte 1:1 do "Núcleo" do protótipo: build, draw, tick, spawn, pointer.
import { clamp, ease, lerp, reducedMotion } from "@/lib/scrollEngine";

type Pt = [number, number];
type LaneIn = { lab: string; pts: Pt[]; labPos: Pt };
type LaneOut = { lab: string; pts: Pt[]; end: Pt };
type Packet = { lane: number; out: boolean; t: number; sp: number };

export function startCore(wrap: HTMLElement, cv: HTMLCanvasElement): () => void {
  const d = document, ctx = cv.getContext("2d")!, RM = reducedMotion();
  const ac = new AbortController(), sig = { signal: ac.signal };
  // next/font dá à Geist Mono um nome de família próprio; lemos da variável que ele expõe
  const MONO = getComputedStyle(d.documentElement).getPropertyValue("--font-geist-mono").trim() || '"Geist Mono"';
  const IN = ["Pessoas", "Processos", "Sistemas", "Dados"], OUT = ["Experiências", "Operações", "Decisões"];
  let W = 0, H = 0, DPR = 1, vertical = false, lanesIn: LaneIn[] = [], lanesOut: LaneOut[] = [], packets: Packet[] = [];
  let core = { u: 0, v: 0, s: 0, map: (p: Pt): Pt => p };
  const t0 = performance.now();
  let mx = .5, my = .5, hl = -1, running = true, pulse = 0, dead = false;

  function bez(p0: Pt, p1: Pt, p2: Pt, p3: Pt, n: number) { const pts: Pt[] = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; pts.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]) } return pts }
  function line(a: Pt, b: Pt, n: number) { const pts: Pt[] = []; for (let i = 0; i <= n; i++) { const t = i / n; pts.push([lerp(a[0], b[0], t), lerp(a[1], b[1], t)]) } return pts }
  function build() {
    const r = wrap.getBoundingClientRect(); W = r.width; H = r.height; DPR = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    vertical = innerWidth <= 900;
    const U = vertical ? H : W, V = vertical ? W : H; // U ao longo do fluxo, V transversal
    const map = (p: Pt): Pt => vertical ? [p[1], p[0]] : p;
    const s = Math.min(U, V) * (vertical ? .24 : .25);
    const cu = U * .5, cv_ = V * .5;
    const gap = V * (vertical ? .2 : .16);
    lanesIn = IN.map((lab, i) => {
      const v0 = cv_ + (i - 1.5) * gap, ve = cv_ + (i - 1.5) * s * .2;
      const a: Pt = [U * (vertical ? .09 : .02), v0], b: Pt = [cu - s * 1.25, v0], e: Pt = [cu - s / 2, ve];
      const pts = line(a, b, 24).concat(bez(b, [cu - s * .9, v0], [cu - s * .8, ve], e, 24).slice(1));
      return { lab, pts: pts.map(map), labPos: map([U * .02, v0 - 12]) };
    });
    const og = V * (vertical ? .27 : .2);
    lanesOut = OUT.map((lab, j) => {
      const v0 = cv_ + (j - 1) * s * .25, ve = cv_ + (j - 1) * og;
      const a: Pt = [cu + s / 2, v0], b: Pt = [cu + s * 1.2, ve], e: Pt = [U * (vertical ? .86 : .8), ve];
      const pts = bez(a, [cu + s * .85, v0], [cu + s * .85, ve], b, 24).concat(line(b, e, 20).slice(1));
      return { lab, pts: pts.map(map), end: map(e) };
    });
    core = { u: cu, v: cv_, s, map };
  }
  function at(pts: Pt[], t: number): Pt { const i = Math.min(pts.length - 2, Math.floor(t * (pts.length - 1))); const f = t * (pts.length - 1) - i; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)] }
  function strokePart(pts: Pt[], frac: number) { if (frac <= 0) return; ctx.beginPath(); const n = Math.max(2, Math.floor(pts.length * frac)); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < n; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke() }
  function rr(x: number, y: number, w: number, h: number, r: number) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath() }
  function epMark(x: number, y: number, h: number) { const k = h / 240; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = "#2F6BFF"; ctx.fillRect(0, 0, 32, 240); ctx.beginPath(); ctx.moveTo(32, 0); ctx.lineTo(140, 0); ctx.arc(140, 60, 60, -Math.PI / 2, 0); ctx.lineTo(200, 136); ctx.lineTo(32, 136); ctx.lineTo(32, 104); ctx.lineTo(160, 104); ctx.lineTo(160, 72); ctx.arc(128, 72, 32, 0, -Math.PI / 2, true); ctx.lineTo(32, 40); ctx.closePath(); ctx.fill(); ctx.fillRect(32, 208, 168, 32); ctx.restore() }
  function spawn() { const i = Math.floor(Math.random() * 4); packets.push({ lane: i, out: false, t: 0, sp: .0025 + Math.random() * .0015 }) }
  function draw(now: number) {
    const el = (now - t0) / 1400, intro = RM ? 1 : ease(clamp(el));
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    if (!RM && !vertical) ctx.translate((mx - .5) * 10, (my - .5) * 8);
    ctx.lineWidth = 1.2; ctx.font = `500 11px ${MONO}, ui-monospace, monospace`; ctx.textBaseline = "alphabetic";
    lanesIn.forEach((l, i) => {
      const on = hl === -1 || hl === i;
      ctx.strokeStyle = on ? "rgba(47,107,255,.85)" : "rgba(47,107,255,.22)";
      strokePart(l.pts, clamp(intro * 1.2 - i * .05));
      ctx.fillStyle = on ? "rgba(233,238,248,.92)" : "rgba(157,170,196,.45)";
      ctx.globalAlpha = intro;
      if (vertical) { ctx.save(); ctx.textAlign = "center"; ctx.fillText(l.lab.toUpperCase(), l.pts[0][0], l.pts[0][1] - 6); ctx.restore() }
      else ctx.fillText(l.lab.toUpperCase(), l.labPos[0], l.labPos[1]);
      ctx.globalAlpha = 1;
      const p = l.pts[0]; ctx.fillStyle = "#050B1A"; ctx.strokeStyle = on ? "#8DB1FF" : "rgba(141,177,255,.35)"; ctx.beginPath(); ctx.arc(p[0], p[1], 3.5, 0, 7); ctx.fill(); ctx.stroke();
    });
    const oi = clamp((intro - .55) / .45);
    lanesOut.forEach(l => {
      ctx.strokeStyle = "rgba(141,177,255,.6)"; strokePart(l.pts, oi);
      if (oi > .98) {
        const e = l.end, cw = vertical ? 88 : 104, ch = 30;
        const x = vertical ? e[0] - cw / 2 : e[0], y = vertical ? e[1] : e[1] - ch / 2;
        rr(x, y, cw, ch, 10); ctx.fillStyle = "#12244A"; ctx.fill(); ctx.strokeStyle = "rgba(141,177,255,.55)"; ctx.stroke();
        ctx.fillStyle = "#E9EEF8"; ctx.textAlign = "center"; ctx.fillText(l.lab.toUpperCase(), x + cw / 2, y + 19); ctx.textAlign = "left";
      }
    });
    // núcleo
    const c = core.map([core.u, core.v]), s = core.s * (.85 + .15 * intro);
    const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], s * 1.6); g.addColorStop(0, "rgba(47,107,255," + (.22 + pulse * .18) + ")"); g.addColorStop(1, "rgba(47,107,255,0)");
    ctx.fillStyle = g; ctx.fillRect(c[0] - s * 2, c[1] - s * 2, s * 4, s * 4);
    rr(c[0] - s / 2, c[1] - s / 2, s, s, s * .22); ctx.fillStyle = "#0E1D3D"; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(141,177,255," + (.6 + pulse * .4) + ")"; ctx.stroke();
    epMark(c[0] - s * .17, c[1] - s * .24, s * .48);
    ctx.lineWidth = 1.2;
    // pacotes
    if (!RM) {
      for (const p of packets) {
        const L = p.out ? lanesOut[p.lane] : lanesIn[p.lane];
        const q = at(L.pts, clamp(p.t));
        ctx.fillStyle = p.out ? "#E9EEF8" : "#8DB1FF"; ctx.beginPath(); ctx.arc(q[0], q[1], 2.6, 0, 7); ctx.fill();
        ctx.fillStyle = "rgba(141,177,255,.18)"; ctx.beginPath(); ctx.arc(q[0], q[1], 7, 0, 7); ctx.fill();
      }
    } else {
      lanesIn.forEach((l, i) => { const q = at(l.pts, .35 + i * .1); ctx.fillStyle = "#8DB1FF"; ctx.beginPath(); ctx.arc(q[0], q[1], 2.6, 0, 7); ctx.fill() });
    }
    ctx.restore();
  }
  let last = performance.now(), acc = 0;
  function tick(now: number) {
    if (!running || dead) { return }
    const dt = Math.min(50, now - last); last = now; acc += dt;
    if (now - t0 > 1200 && acc > (vertical ? 900 : 520)) { acc = 0; if (packets.length < 14) spawn() }
    for (const p of packets) { p.t += p.sp * dt / 16; if (p.t >= 1 && !p.out) { p.out = true; p.t = 0; p.lane = Math.floor(Math.random() * 3); pulse = 1 } }
    packets = packets.filter(p => !(p.out && p.t >= 1));
    pulse *= .94;
    draw(now);
    requestAnimationFrame(tick);
  }
  build();
  if (RM) { draw(performance.now()) } else { requestAnimationFrame(tick) }
  addEventListener("resize", () => { build(); if (RM) draw(performance.now()) }, sig);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(() => { if (RM && !dead) draw(performance.now()) });
  wrap.addEventListener("pointermove", e => {
    const r = wrap.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width; my = (e.clientY - r.top) / r.height;
    let best = -1, bd = 1e9; const px = e.clientX - r.left, py = e.clientY - r.top;
    lanesIn.forEach((l, i) => { for (let k = 0; k < l.pts.length; k += 3) { const dd = Math.hypot(l.pts[k][0] - px, l.pts[k][1] - py); if (dd < bd) { bd = dd; best = i } } });
    hl = bd < 28 ? best : -1; if (RM) draw(performance.now());
  }, sig);
  wrap.addEventListener("pointerleave", () => { hl = -1; mx = .5; my = .5; if (RM) draw(performance.now()) }, sig);
  let io: IntersectionObserver | null = null;
  if ("IntersectionObserver" in window && !RM) {
    io = new IntersectionObserver(es => { es.forEach(e => { const was = running; running = e.isIntersecting; if (running && !was) { last = performance.now(); requestAnimationFrame(tick) } }) });
    io.observe(wrap);
  }
  return () => { dead = true; ac.abort(); io?.disconnect() };
}
