"use client";
import { FormEvent, useEffect, useRef, useState } from "react";
import { Tri } from "./EpSymbol";
import { CONTACT_ENDPOINT, PRIVACY_URL } from "@/lib/site";
import { track } from "@/lib/analytics";

type Field = "nome" | "empresa" | "email";
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function ContatoDrawer() {
  const [open, setOpen] = useState(false);
  const [errs, setErrs] = useState<Record<Field, boolean>>({ nome: false, empresa: false, email: false });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const drawer = useRef<HTMLElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  // qualquer botão [data-contact] da página abre o drawer
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const b = (e.target as Element).closest?.("[data-contact]");
      if (!b) return;
      lastFocus.current = b as HTMLElement;
      track("CTA Contato", { local: b.getAttribute("data-contact") || "?" });
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!open) return;
    root.classList.add("open");
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => document.getElementById("f-nome")?.focus(), 300);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); return; }
      if (e.key !== "Tab" || !drawer.current) return;
      const f = [...drawer.current.querySelectorAll<HTMLElement>("button,input,textarea,[href]")].filter(el => !el.closest("[hidden]") && !(el as HTMLButtonElement).disabled);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      removeEventListener("keydown", onKey);
      root.classList.remove("open");
      document.body.style.overflow = "";
      lastFocus.current?.focus();
    };
  }, [open]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const val = (k: string) => String(fd.get(k) ?? "");
    const next = {
      nome: !val("nome").trim(),
      empresa: !val("empresa").trim(),
      email: !val("email").trim() || !EMAIL_RE.test(val("email")),
    };
    setErrs(next);
    const firstBad = (["nome", "empresa", "email"] as Field[]).find(k => next[k]);
    if (firstBad) { (e.currentTarget.elements.namedItem(firstBad) as HTMLElement).focus(); return; }
    setStatus("sending");
    try {
      if (!CONTACT_ENDPOINT) throw new Error("NEXT_PUBLIC_CONTACT_ENDPOINT não configurado");
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" }, // formato do guia AJAX do Formspree
        body: fd,
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      setStatus("sent");
      track("Contato Enviado");
    } catch (err) {
      console.warn("Envio do contato falhou:", err);
      setStatus("error"); // mantém os dados digitados
    }
  }

  const again = () => { form.current?.reset(); setStatus("idle"); };
  const sent = status === "sent";

  return (
    <div id="contactRoot">
      <div className="scrim" id="scrim" onClick={() => setOpen(false)}></div>
      <aside className="drawer" id="drawer" ref={drawer} role="dialog" aria-modal="true" aria-labelledby="dTitle" aria-hidden={!open} inert={!open}>
        <div className="top">
          <span className="eyebrow"><Tri />Contato</span>
          <button className="x" type="button" id="dClose" aria-label="Fechar" onClick={() => setOpen(false)}>×</button>
        </div>
        <h3 id="dTitle">Conte um pouco sobre a sua operação.</h3>
        <form id="cForm" ref={form} noValidate onSubmit={submit} hidden={sent}>
          <div className="fld"><label htmlFor="f-nome">Nome</label><input id="f-nome" name="nome" autoComplete="name" maxLength={100} required aria-invalid={errs.nome} /><span className="err" hidden={!errs.nome}>Informe seu nome.</span></div>
          <div className="fld"><label htmlFor="f-emp">Empresa</label><input id="f-emp" name="empresa" autoComplete="organization" maxLength={120} required aria-invalid={errs.empresa} /><span className="err" hidden={!errs.empresa}>Informe o nome da empresa.</span></div>
          <div className="fld"><label htmlFor="f-mail">E-mail</label><input id="f-mail" name="email" type="email" autoComplete="email" maxLength={254} required aria-invalid={errs.email} /><span className="err" hidden={!errs.email}>Use um e-mail válido, como nome@empresa.com.br.</span></div>
          <div className="fld"><label htmlFor="f-ctx">O que você gostaria de melhorar? (opcional)</label><textarea id="f-ctx" name="contexto" maxLength={2000}></textarea></div>
          {/* honeypot anti-spam: o Formspree descarta envios com _gotcha preenchido */}
          <input name="_gotcha" hidden tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="btn" type="submit" disabled={status === "sending"}>Enviar <span className="ar">→</span></button>
          {status === "error"
            ? <p className="note" role="alert" style={{ color: "#FF9C9C" }}>Não foi possível enviar agora. Tente novamente em instantes.</p>
            : <p className="note">Responderemos pelo e-mail informado.</p>}
          <p className="note">Ao enviar, você concorda com a <a href={PRIVACY_URL}>Política de Privacidade</a>.</p>
        </form>
        <div className="sent" id="cSent" hidden={!sent}>
          <span className="nd"></span>
          <h3 style={{ fontSize: 24 }}>Mensagem enviada.</h3>
          <p className="note">Responderemos pelo e-mail informado.</p>
          <button className="btn ghost" type="button" id="cAgain" onClick={again}>Voltar</button>
        </div>
      </aside>
    </div>
  );
}
