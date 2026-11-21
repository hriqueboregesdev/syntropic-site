"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SiteLink } from "./site-link";
import { SyntropicName } from "./syntropic-name";
import { IconeV6, type IconeNome } from "./icones-v6";
import { home, waComTexto, type SiteLinkDef } from "@/config/links";

/**
 * Menu em tela cheia (v6, 17/11/2026): links com ícone e descrição e a conversa direta em destaque. Telas dos modelos só na home e em /modelos.
 * Sem as imagens de arte antigas e sem a lista repetida do rodapé. Estrutura do site oficial mantida (abre pelo botão do topo).
 */
const L = (id: string, label: string, url: string): SiteLinkDef => ({ id, label, original: url, local: url, kind: /^https?:|^mailto:/.test(url) ? "externo" : "interno", status: "implementada" });
const links: { link: SiteLinkDef; desc: string; icone: IconeNome }[] = [
  { link: { ...home, label: "Início" }, desc: "Página principal", icone: "casa" },
  { link: L("mn-servico", "Serviço", "/servicos"), desc: "Site, Google e WhatsApp Business", icone: "servico" },
  { link: L("mn-modelos", "Modelos", "/modelos"), desc: "Um projeto para cada ramo", icone: "modelos" },
  { link: L("mn-como", "Como funciona", "/como-trabalhamos"), desc: "Do primeiro contato ao site no ar", icone: "como-funciona" },
  { link: L("mn-sobre", "Sobre", "/sobre"), desc: "Quem é a Syntropic", icone: "sobre" },
  { link: L("mn-contato", "Contato", "/contato"), desc: "WhatsApp e e-mail", icone: "envelope" },
];
const wa = L("mn-wa", "Começar pelo WhatsApp", waComTexto("Olá! Vim pelo site da Syntropic e quero começar o site da minha empresa."));

export function MenuOverlay({ onClose }: { onClose: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const topoRef = useRef<HTMLDivElement>(null);
  const [saindo, setSaindo] = useState(false);
  /* a pílula do menu nasce exatamente onde está a barra do topo, e o ☰ vira ✕ no mesmo lugar */
  useLayoutEffect(() => {
    const barra = document.querySelector<HTMLElement>(".v6-topo-barra > nav.a-container");
    const t = topoRef.current;
    if (!barra || !t) return;
    const r = barra.getBoundingClientRect();
    t.style.top = `${r.top}px`; t.style.left = `${r.left}px`; t.style.width = `${r.width}px`; t.style.height = `${r.height}px`;
    const cs = getComputedStyle(barra); t.style.paddingLeft = cs.paddingLeft; t.style.paddingRight = cs.paddingRight;
  }, []);
  const fecha = () => {
    if (saindo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { onClose(); return; }
    setSaindo(true);
    window.setTimeout(onClose, 260);
  };

  const fechaRef = useRef(fecha);
  useEffect(() => { fechaRef.current = fecha; });
  const [aberto, setAberto] = useState(false);
  useEffect(() => { const r = requestAnimationFrame(() => setAberto(true)); return () => cancelAnimationFrame(r); }, []);
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); fechaRef.current(); return; }
      if (e.key !== "Tab") return;
      const f = [...(rootRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [])].filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prevOverflow; document.removeEventListener("keydown", onKey); };
  }, [onClose]);

  return (
    <div ref={rootRef} role="dialog" aria-modal="true" aria-labelledby="menu-title" className={`v6-menu theme-slate a-menu-in ${saindo ? "saindo" : ""}`}>
      <h2 id="menu-title" className="sr-only">Menu</h2>
      <div className="v6-menu-espaco" aria-hidden="true" />
      <div ref={topoRef} className="v6-menu-topo">
        <SiteLink to={home} onClick={onClose} aria-label="Syntropic Studio, início"><SyntropicName mode="full" /></SiteLink>
        <button ref={closeRef} type="button" aria-label="Fechar menu" onClick={fecha} className="v6-menu-botao v6-menu-fechar"><span className={`v6-barras ${aberto && !saindo ? "x" : ""}`} aria-hidden="true"><i /><i /><i /></span></button>
      </div>
      <div className="v6-menu-luz" aria-hidden="true"><i /><i /><i /></div>
      <div className="v6-menu-corpo">
        <div className="a-container v6-menu-grade">
          <nav aria-label="Menu do site">
            <p className="v6-menu-rotulo">Navegue</p>
            <div data-destaque><span className="v6-destaque" aria-hidden="true" />
            <ul className="v6-menu-links">
              {links.map((l, i) => (
                <li key={l.link.id} style={{ animationDelay: `${80 + i * 55}ms` }}>
                  <SiteLink to={l.link} onClick={onClose} className="v6-menu-link">
                    <span className="v6-menu-link-ic"><IconeV6 nome={l.icone} className="v6-menu-link-svg" /></span>
                    <span className="v6-menu-link-txt"><span className="v6-menu-link-nome">{l.link.label}</span><span className="v6-menu-link-desc">{l.desc}</span></span>
                    <span className="v6-menu-link-seta" aria-hidden="true">→</span>
                  </SiteLink>
                </li>
              ))}
            </ul></div>
          </nav>
          <aside className="v6-menu-lado">
            <div className="v6-menu-oferta">
              <p className="v6-menu-frase">Ordem que cresce.</p>
              <p className="v6-menu-sub">Conte o que a sua empresa faz e receba uma proposta clara, sem compromisso.</p>
              <SiteLink to={wa} onClick={onClose} className="v6-menu-cta"><IconeV6 nome="whatsapp" className="v6-menu-cta-ic" />{wa.label}</SiteLink>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
