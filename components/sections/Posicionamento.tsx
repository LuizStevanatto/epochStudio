import { Tri } from "../EpSymbol";
import { v } from "@/lib/vars";

// [lado, texto, --w, --dx, --dy, --rt, linha]
const BLKS: ["l" | "r", string, string, string, string, number, number][] = [
  ["l", "Atendimento por vários canais", "340px", "-60px", "-30px", -4, 1],
  ["r", "Sistema de gestão", "300px", "80px", "20px", 5, 1],
  ["l", "Planilhas da equipe", "260px", "-120px", "40px", 6, 2],
  ["r", "Documentos e contratos", "360px", "40px", "-50px", -6, 2],
  ["l", "Aprovações internas", "300px", "-30px", "60px", -3, 3],
  ["r", "Base de clientes", "280px", "110px", "30px", 4, 3],
  ["l", "Relatórios do mês", "360px", "-90px", "-20px", 3, 4],
  ["r", "Agenda", "250px", "60px", "50px", -5, 4],
];

export function Posicionamento() {
  return (
    <section className="sec light pos" id="posicionamento" data-sec data-light>
      <div className="in-wrap">
        <div className="head">
          <div>
            <div className="eyebrow rv"><Tri />Posicionamento</div>
            <h2 className="h2 rv" style={v({ "--d": "80ms" })}>Tecnologia construída em torno do seu negócio.</h2>
          </div>
          <p className="lead rv" style={v({ "--d": "160ms" })}>Cada empresa tem processos, desafios e oportunidades diferentes. A Epoch projeta soluções que se integram à realidade de cada operação, automatizando tarefas, conectando sistemas e criando novas formas de usar inteligência artificial no dia a dia.</p>
        </div>
        <div className="plant" id="plant">
          <div className="axis"></div>
          {BLKS.map(([side, txt, w, dx, dy, rt, row]) => (
            <div key={txt} className={"blk " + side} style={v({ "--w": w, "--dx": dx, "--dy": dy, "--rt": rt, gridRow: row })}>
              {side === "l" ? <><span>{txt}</span><span className="dot"></span></> : <><span className="dot"></span><span>{txt}</span></>}
            </div>
          ))}
        </div>
        <div className="plant-cap"><span>Sua operação, como ela é hoje</span><span>Conectada em torno de um eixo</span></div>
      </div>
    </section>
  );
}
