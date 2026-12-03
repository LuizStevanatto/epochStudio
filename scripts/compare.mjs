// Compara o protótipo (reference/) com o build estático (out/) seção a seção.
// Uso: npm run build && node scripts/compare.mjs [--motion]
// Sem --motion: emula prefers-reduced-motion (cenas no estado final, sem aleatoriedade) => diff de pixels determinístico.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "out"), REF = path.join(ROOT, "reference");
const SHOTS = path.join(ROOT, "compare-shots");
const motion = process.argv.includes("--motion");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".txt": "text/plain" };

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split("?")[0]);
  let file = url.startsWith("/reference/") ? path.join(REF, url.slice(11)) : path.join(OUT, url === "/" ? "index.html" : url);
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
}).listen(0);
const base = `http://localhost:${server.address().port}`;

const VIEWS = [[1440, 900], [1024, 768], [768, 1024], [390, 844]];
const SECS = [".hero", "#posicionamento", "#atuacao", "#ecossistema", "#como", "#manifesto", "#possibilidades", "#sobre", "#contato", "footer"];

fs.mkdirSync(SHOTS, { recursive: true }); for (const f of fs.readdirSync(SHOTS)) fs.rmSync(path.join(SHOTS, f));
const browser = await chromium.launch();
const results = [], errors = [];

async function open(url, w, h) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: motion ? "no-preference" : "reduce", deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on("console", m => { if (m.type() === "error") errors.push(`${url} ${w}x${h}: ${m.text()}`); });
  page.on("pageerror", e => errors.push(`${url} ${w}x${h}: ${e.message}`));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
  if (motion) await page.addStyleTag({ content: "#core{visibility:hidden}" }); // canvas é aleatório
  return { ctx, page };
}

for (const [w, h] of VIEWS) {
  const a = await open(`${base}/reference/epoch-landing-prototipo.html`, w, h);
  const b = await open(`${base}/`, w, h);
  for (const sel of SECS) {
    const info = await a.page.evaluate(s => { const el = document.querySelector(s); return { top: el.getBoundingClientRect().top + scrollY, h: el.offsetHeight }; }, sel);
    const stops = [info.top];
    if (info.h > h * 1.5) stops.push(info.top + (info.h - h) / 2, info.top + info.h - h);
    for (const [k, y] of stops.entries()) {
      const shots = [];
      for (const { page } of [a, b]) {
        await page.evaluate(y => window.scrollTo(0, y), y);
        await page.waitForTimeout(motion ? 900 : 250);
        shots.push(PNG.sync.read(await page.screenshot()));
      }
      const [pa, pb] = shots, diff = new PNG({ width: w, height: h });
      const n = pixelmatch(pa.data, pb.data, diff.data, w, h, { threshold: 0.1 });
      const name = `${w}x${h}_${sel.replace(/[#.]/g, "")}_${k}`;
      if (n > 0) {
        fs.writeFileSync(path.join(SHOTS, name + "_proto.png"), PNG.sync.write(pa));
        fs.writeFileSync(path.join(SHOTS, name + "_impl.png"), PNG.sync.write(pb));
        fs.writeFileSync(path.join(SHOTS, name + "_diff.png"), PNG.sync.write(diff));
      }
      results.push({ view: `${w}x${h}`, sec: sel, stop: k, diffPx: n, pct: +(100 * n / (w * h)).toFixed(3) });
    }
  }
  // altura total do documento
  const hs = await Promise.all([a, b].map(x => x.page.evaluate(() => document.documentElement.scrollHeight)));
  results.push({ view: `${w}x${h}`, sec: "scrollHeight", stop: 0, diffPx: hs[1] - hs[0], pct: `${hs[0]} vs ${hs[1]}` });
  await a.ctx.close(); await b.ctx.close();
}

// scroll horizontal 320–1920
const overflow = [];
{
  const ctx = await browser.newContext({ viewport: { width: 320, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(`${base}/`, { waitUntil: "networkidle" });
  for (let w = 320; w <= 1920; w += 40) {
    await page.setViewportSize({ width: w, height: 800 });
    await page.waitForTimeout(50);
    const o = await page.evaluate(() => { scrollTo(10000, scrollY); const x = scrollX; scrollTo(0, scrollY); return x; });
    if (o > 0) overflow.push(w);
  }
  await ctx.close();
}

await browser.close(); server.close();
console.table(results);
console.log("Larguras com scroll horizontal:", overflow.length ? overflow.join(", ") : "nenhuma");
console.log("Erros de console:", errors.length ? "\n" + errors.join("\n") : "nenhum");
