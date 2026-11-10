"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CarouselControls } from "./carousel-controls";
import { CampoSintropia } from "./campo-sintropia";
import type { Item } from "@/config/paginas";

/**
 * Painel bege com carrossel (molde "The Team" da página Company da referência, conferida em 10/11/2026):
 * apresentação à esquerda, imagem no centro, título e texto do item à direita, com 01 / 04 e setas.
 * Todos os itens ficam no HTML (os inativos com `hidden`); links com âncora (/sobre#clareza) abrem no item certo.
 */
export function PainelCarrossel({ id, titulo, texto, itens }: { id?: string; titulo: string; texto: string; itens: Item[] }) {
  const [i, setI] = useState(0);
  /* links como /sobre#clareza (rodapé, home) abrem o painel já no item pedido */
  useEffect(() => {
    const abre = () => { const n = itens.findIndex((it) => it.id && `#${it.id}` === window.location.hash); if (n >= 0) setI(n); };
    abre();
    window.addEventListener("hashchange", abre);
    return () => window.removeEventListener("hashchange", abre);
  }, [itens]);
  return (
    <section id={id} aria-roledescription="carrossel" aria-label={titulo} className="a-container relative scroll-mt-28 pb-16 md:pb-28">
      {itens.map((it) => it.id && <span key={it.id} id={it.id} className="absolute top-0 block scroll-mt-28" aria-hidden />)}
      <div className="s-ref-painel grid gap-8 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-3">
          <h2 className="s-ref-h2">{titulo}</h2>
          <p className="s-ref-corpo mt-3 max-w-[36ch]">{texto}</p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-[var(--s-soft-gray)] sm:aspect-[16/10] lg:col-span-5 lg:col-start-5 lg:aspect-square">
          {itens.map((it, n) => it.imagem && (
            <Image key={it.titulo} src={it.imagem} alt="" fill sizes="(min-width: 1024px) 36vw, 92vw" aria-hidden={n !== i}
              className={`s-ref-slide object-cover ${n === i ? "opacity-100" : "opacity-0"}`} />
          ))}
        </div>
        <div className="flex flex-col justify-end gap-6 lg:col-span-3 lg:col-start-10">
          {itens.map((it, n) => (
            <article key={it.titulo} hidden={n !== i} aria-roledescription="item" aria-label={`${n + 1} de ${itens.length}`}>
              <h3 className="a-h3">{it.titulo}</h3>
              <p className="s-ref-corpo mt-2">{it.texto}</p>
              {it.legenda && <p className="s-legenda-ed">{it.legenda}</p>}
            </article>
          ))}
          <CarouselControls index={i} count={itens.length} onPrev={() => setI((x) => Math.max(0, x - 1))} onNext={() => setI((x) => Math.min(itens.length - 1, x + 1))} />
        </div>
      </div>
    </section>
  );
}

/** "Por que esse nome": texto à esquerda e a assinatura do estúdio (pontos que viram malha) num quadro bege. */
export function SintropiaPainel({ id, rotulo, titulo, texto, inicio, fim }: { id: string; rotulo: string; titulo: string; texto: string; inicio: string; fim: string }) {
  const [ordem, setOrdem] = useState(false);
  return (
    <section id={id} className="a-container scroll-mt-28 pb-16 md:pb-28">
      <div className="grid gap-10 border-t border-[var(--color-gray-250)] pt-10 md:grid-cols-12 md:items-center md:gap-x-6 md:pt-14">
        <div className="md:col-span-6 lg:col-span-5">
          <h2 className="s-ref-rotulo">{rotulo}</h2>
          <p className="s-pg-frase mt-5 max-w-[14em]">{titulo}</p>
          <p className="s-ref-corpo mt-6 max-w-[46ch]">{texto}</p>
        </div>
        <figure className="relative aspect-square overflow-hidden rounded-[8px] bg-[var(--color-gray-150)] md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-8">
          <CampoSintropia cor="#141413" className="absolute inset-[6%] size-[88%]" aoMudar={(p) => setOrdem(p > .55)} />
          <figcaption className="absolute bottom-4 right-5 text-[14px] font-medium text-[var(--color-gray-600)]" aria-hidden>{ordem ? fim : inicio}</figcaption>
        </figure>
      </div>
    </section>
  );
}
