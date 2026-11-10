"use client";

import { useRef, useState } from "react";
import { CampoSintropia } from "./campo-sintropia";

/** Gesto da página Sobre: a assinatura do estúdio acompanha a rolagem. */
export function SintropiaScroll({ id, rotulo, titulo, texto, inicio, fim }: { id: string; rotulo: string; titulo: string; texto: string; inicio: string; fim: string }) {
  const secao = useRef<HTMLElement>(null);
  const [ordem, setOrdem] = useState(false);
  return (
    <section ref={secao} id={id} data-escuro className="s-sintropia theme-slate h-[240svh] scroll-mt-20 bg-[var(--s-dark)] text-[var(--s-ivory)]">
      <div className="sticky top-[84px] h-[calc(100svh-84px)] overflow-hidden">
        <div className="a-container grid h-full items-center gap-6 md:grid-cols-2 md:gap-12">
          <div className="max-md:pt-6">
            <p className="s-rotulo-ed !text-[var(--color-gray-400)]">{rotulo}</p>
            <h2 className="s-pergunta mt-4 !text-[var(--s-ivory)] max-md:!text-[28px]">{titulo}</h2>
            <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.55] text-[var(--color-gray-400)] md:text-[18px]">{texto}</p>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[min(100%,calc(100svh-220px))] max-md:max-w-[min(100%,44svh)]">
            <CampoSintropia alvo={secao} className="absolute inset-0 size-full" aoMudar={(p) => setOrdem(p > .55)} />
            <p className="absolute bottom-0 right-0 text-[14px] font-medium text-[var(--color-gray-400)]" aria-hidden>{ordem ? fim : inicio}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
