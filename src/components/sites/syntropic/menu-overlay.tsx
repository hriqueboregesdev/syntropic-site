"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SiteLink } from "./site-link";
import { SyntropicName } from "./syntropic-name";
import { home, menuIndice, menuLegal } from "@/config/links";

/** Menu em tela cheia: um índice com todos os destinos à vista. No computador, a prancha ao lado acompanha a linha em foco. */
export function MenuOverlay({ onClose }: { onClose: () => void }) {
  const [placa, setPlaca] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); return; }
      if (e.key !== "Tab") return;
      const f = [...(rootRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? [])].filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prevOverflow; document.removeEventListener("keydown", onKey); };
  }, [onClose]);

  return (
    <div ref={rootRef} role="dialog" aria-modal="true" aria-labelledby="menu-title" className="theme-slate s-mapa fixed inset-0 z-[60] flex flex-col bg-[var(--color-gray-950)] text-[var(--color-gray-050)]">
      <h2 id="menu-title" className="sr-only">Menu</h2>
      <div className="a-container flex h-[84px] w-full shrink-0 items-center justify-between">
        <SiteLink to={home} onClick={onClose} aria-label="Syntropic Studio, início" data-logo="syntropic" className="flex h-11 items-center"><SyntropicName mode="mark-left" dark /></SiteLink>
        <button ref={closeRef} type="button" onClick={onClose} className="s-nav">Fechar</button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain [scrollbar-width:thin]">
        <div className="a-container grid min-h-full md:grid-cols-12 md:gap-x-6">
          <div aria-hidden className="relative hidden self-start md:col-span-4 md:block md:h-[calc(100svh-84px-32px)] md:sticky md:top-0">
            {menuIndice.map((linha, i) => (
              <Image key={linha.imagem} src={linha.imagem} alt="" fill sizes="33vw" className="s-mapa-placa object-cover" style={{ opacity: placa === i ? 1 : 0 }} />
            ))}
          </div>
          <div className="flex flex-col pb-8 md:col-span-8 md:col-start-5">
            <nav aria-label="Menu do site">
              <ul>
                {menuIndice.map((linha, i) => (
                  <li key={linha.link.id} className="s-mapa-linha" style={{ "--i": i } as React.CSSProperties} onPointerEnter={() => setPlaca(i)} onFocusCapture={() => setPlaca(i)}>
                    <SiteLink to={linha.link} onClick={onClose} className="s-mapa-titulo">{linha.link.label}</SiteLink>
                    {linha.filhos.length > 0 && (
                      <ul className="s-mapa-filhos">
                        {linha.filhos.map((l) => (<li key={l.id}><SiteLink to={l} onClick={onClose} className="s-mapa-filho">{l.label}</SiteLink></li>))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <ul className="mt-auto flex flex-wrap gap-x-6 border-t border-[var(--color-gray-700)] pt-3">
              {menuLegal.map((l) => (<li key={l.id}><SiteLink to={l} onClick={onClose} className="s-mapa-filho !text-[13px]">{l.label}</SiteLink></li>))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
