// Testes de comportamento no build estático (out/). Uso: npm run build && node scripts/functional.mjs
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { chromium } from "playwright";

const OUT = path.resolve(import.meta.dirname, "..", "out");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
let posted = null;
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split("?")[0]);
  const file = path.join(OUT, url === "/" ? "index.html" : url);
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
}).listen(0);
const base = `http://localhost:${server.address().port}`;
const browser = await chromium.launch();
const errors = [];
const ok = m => console.log("✓", m);

async function page(w, h, rm = false) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: rm ? "reduce" : "no-preference" });
  const p = await ctx.newPage();
  await p.route("https://formspree.io/**", r => r.fulfill({ status: 500, body: "{}" })); // nunca envia de verdade nos testes
  p.on("pageerror", e => errors.push(e.message));
  p.on("console", m => { if (m.type() === "error" && !m.text().includes("status of 500")) errors.push(m.text()); }); // 500 simulado de propósito
  await p.goto(base + "/", { waitUntil: "networkidle" });
  return p;
}
const active = p => p.evaluate(() => { const a = document.activeElement; return a.id || a.className?.baseVal || a.className || a.tagName; });

// Desktop
{
  const p = await page(1440, 900);
  await p.keyboard.press("Tab");
  assert.equal(await p.evaluate(() => document.activeElement.textContent), "Epoch"); ok("Tab começa no logo");
  // drawer
  const hero = p.locator(".hero .btn[data-contact]");
  await hero.click();
  await p.waitForTimeout(400);
  assert.ok(await p.evaluate(() => document.documentElement.classList.contains("open"))); ok("drawer abre pelo botão do hero");
  assert.equal(await active(p), "f-nome"); ok("foco vai para Nome");
  assert.equal(await p.evaluate(() => document.body.style.overflow), "hidden"); ok("scroll do body travado");
  for (let i = 0; i < 12; i++) await p.keyboard.press("Tab");
  assert.ok(await p.evaluate(() => document.getElementById("drawer").contains(document.activeElement))); ok("foco preso no drawer");
  await p.locator("#cForm button[type=submit]").click();
  assert.equal(await active(p), "f-nome"); ok("validação foca o primeiro erro");
  assert.equal(await p.locator("#f-nome").getAttribute("aria-invalid"), "true");
  assert.ok(await p.locator("text=Informe seu nome.").isVisible()); ok("mensagens de erro exatas");
  await p.fill("#f-nome", "Ana"); await p.fill("#f-emp", "X"); await p.fill("#f-mail", "ana@x");
  await p.locator("#cForm button[type=submit]").click();
  assert.equal(await active(p), "f-mail"); ok("e-mail inválido rejeitado");
  await p.fill("#f-mail", "ana@x.com.br");
  await p.locator("#cForm button[type=submit]").click();
  await p.waitForTimeout(200);
  assert.ok(await p.locator("text=Não foi possível enviar agora").isVisible()); ok("envio falhou: erro exibido, sem falso sucesso");
  assert.equal(await p.inputValue("#f-nome"), "Ana"); ok("dados mantidos após erro");
  await p.keyboard.press("Escape");
  await p.waitForTimeout(100);
  assert.ok(!(await p.evaluate(() => document.documentElement.classList.contains("open")))); ok("Esc fecha");
  assert.equal(await p.evaluate(() => document.activeElement.textContent.trim()), "Fale com a Epoch →"); ok("foco volta ao botão de origem");
  assert.equal(await p.evaluate(() => document.body.style.overflow), ""); ok("scroll destravado");
  // ecossistema por teclado
  await p.locator("#ecoAreas .area").nth(2).focus();
  assert.match(await p.locator("#ecoNote").textContent(), /Experiência do cliente/); ok("área do ecossistema por foco atualiza a nota");
  assert.ok(await p.evaluate(() => document.getElementById("ecoMap").classList.contains("hov")));
  // atuação: scroll muda capacidade
  await p.evaluate(() => { const s = document.getElementById("atuacao"); scrollTo({ top: s.offsetTop + (s.offsetHeight - innerHeight) * .6, behavior: "instant" }); });
  await p.waitForTimeout(400);
  assert.equal(await p.locator("#capCount").textContent(), "03 / 04"); ok("scroll sticky troca capacidade (03/04)");
  assert.equal(await p.locator("#capTag").textContent(), "Tudo conversa com tudo");
  // possibilidades por foco
  await p.locator(".pan").nth(2).focus();
  assert.ok(await p.locator(".pan").nth(2).evaluate(e => e.classList.contains("on"))); ok("painel abre por foco");
  // nav ativo e esconder
  await p.evaluate(() => scrollTo({ top: document.getElementById("como").offsetTop + 10, behavior: "instant" }));
  await p.waitForTimeout(300);
  assert.ok(await p.locator('[data-nav="como"]').evaluate(e => e.classList.contains("on"))); ok("link ativo segue a seção");
  assert.ok(await p.locator("#nav").evaluate(e => e.classList.contains("hide") && e.classList.contains("solid"))); ok("nav sólida e escondida ao descer");
  assert.equal(await p.locator(".spine .mk").count(), 9); ok("9 marcadores na espinha");
  await p.close();
}
// Envio com endpoint simulado (500 e 200)
const TEST_ENDPOINT = process.env.TEST_ENDPOINT || "https://formspree.io/f/xgakggew";
{
  const p = await page(1440, 900);
  for (const [status, expect] of [[500, "Não foi possível enviar agora"], [200, "Mensagem enviada."]]) {
    await p.unrouteAll();
    await p.route(TEST_ENDPOINT, async r => { posted = Object.fromEntries(await new Response(r.request().postDataBuffer(), { headers: { "content-type": r.request().headers()["content-type"] } }).formData()); r.fulfill({ status, body: "{}" }); });
    if (!(await p.evaluate(() => document.documentElement.classList.contains("open")))) await p.locator(".cta .btn").click();
    await p.fill("#f-nome", "Ana"); await p.fill("#f-emp", "X"); await p.fill("#f-mail", "ana@x.com.br"); await p.fill("#f-ctx", "Atendimento");
    await p.locator("#cForm button[type=submit]").click();
    await p.locator("text=" + expect).waitFor();
    ok("endpoint HTTP " + status + " → " + expect);
  }
  assert.deepEqual(posted, { nome: "Ana", empresa: "X", email: "ana@x.com.br", contexto: "Atendimento", _gotcha: "" }); ok("campos enviados corretos + honeypot vazio");
  await p.close();
}
// Mobile
{
  const p = await page(390, 844);
  await p.locator("#burger").click();
  assert.ok(await p.locator("#menu").isVisible()); ok("hambúrguer abre o menu");
  assert.equal(await p.evaluate(() => document.body.style.overflow), "hidden");
  await p.keyboard.press("Escape");
  assert.ok(!(await p.locator("#menu").isVisible())); ok("Esc fecha o menu");
  await p.locator("#burger").click();
  await p.locator("#menu a.it").nth(1).click();
  assert.ok(!(await p.locator("#menu").isVisible())); ok("link fecha o menu");
  await p.locator("#burger").click();
  await p.locator("#menu .btn").click();
  await p.waitForTimeout(400);
  assert.ok(!(await p.locator("#menu").isVisible()) && await p.evaluate(() => document.documentElement.classList.contains("open"))); ok("botão do menu abre o drawer");
  assert.equal(await p.evaluate(() => document.body.style.overflow), "hidden"); ok("scroll segue travado com o drawer");
  await p.keyboard.press("Escape");
  // abas da atuação
  await p.locator("#capTabs button").first().focus();
  await p.keyboard.press("ArrowRight");
  assert.equal(await active(p), "on"); // botão focado tem classe on
  assert.match(await p.locator("#capMdesc").textContent(), /^Automação/); ok("abas navegam com setas");
  await p.keyboard.press("ArrowLeft"); await p.keyboard.press("ArrowLeft");
  assert.match(await p.locator("#capMdesc").textContent(), /^Software & Dados/); ok("seta ← dá a volta");
  // carrossel
  await p.locator("#accNext").scrollIntoViewIfNeeded();
  await p.locator("#accNext").click();
  await p.waitForTimeout(700);
  assert.equal(await p.locator("#accDots i.on").evaluate(e => [...e.parentNode.children].indexOf(e)), 1); ok("carrossel avança e indicador acompanha");
  assert.ok(await p.locator(".eco-tree").isVisible()); ok("árvore do ecossistema no mobile");
  await p.close();
}
// Movimento reduzido
{
  const p = await page(1440, 900, true);
  const v = await p.evaluate(() => [getComputedStyle(document.getElementById("plant")).getPropertyValue("--p"), document.getElementById("contato").classList.contains("done"), document.querySelectorAll(".movers").length, document.querySelectorAll(".step.on").length]);
  assert.deepEqual(v, ["1", true, 0, 4]); ok("movimento reduzido: cenas no estado final, animateMotion removido");
  await p.close();
}
await browser.close(); server.close();
assert.deepEqual(errors, []); ok("sem erros no console");
