// Estado da seção Atuação, manipulado direto no DOM como no protótipo (o motor de scroll chama setCap a cada frame).
export const TAGS = ["Interpreta · decide · executa", "Contínuo, sem etapa manual", "Tudo conversa com tudo", "Informação vira operação"];
export const NAMES = ["Inteligência Artificial", "Automação", "Integrações", "Software & Dados"];
export const DESCS = [
  "Soluções capazes de interpretar informações, auxiliar decisões, interagir e executar tarefas.",
  "Processos que deixam de depender de tarefas manuais e passam a funcionar de forma integrada e contínua.",
  "Conexão entre sistemas, plataformas, canais e dados para criar operações mais eficientes.",
  "Aplicações, plataformas e estruturas digitais desenvolvidas para transformar informação em operação.",
];

let capIdx = 0;
export const getCap = () => capIdx;

export function setCap(i: number) {
  const d = document;
  const sts = d.querySelectorAll("#capViz .st");
  if (i === capIdx && sts[i]?.classList.contains("on")) return;
  capIdx = i;
  d.querySelectorAll("#capList li:not(.bar)").forEach((l, k) => l.classList.toggle("on", k === i));
  d.querySelectorAll("#capTabs button").forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-selected", String(k === i)) });
  sts.forEach((s, k) => s.classList.toggle("on", k === i));
  d.getElementById("capTag")!.textContent = TAGS[i];
  d.getElementById("capCount")!.textContent = "0" + (i + 1) + " / 04";
  const m = d.getElementById("capMdesc")!;
  (m.firstChild as HTMLElement).textContent = NAMES[i];
  m.lastChild!.textContent = DESCS[i];
}

export const stickyCap = () => getComputedStyle(document.getElementById("atuacao")!).height !== "auto" && innerWidth > 900;
