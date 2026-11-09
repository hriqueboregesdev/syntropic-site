"use client";

import { useEffect, useState } from "react";

export interface EntradaIndice { id: string; rotulo: string }

/** Índice lateral que acompanha a leitura. Aparece em telas largas; no celular a barra de progresso do topo cumpre o papel. */
export function IndiceLeitura({ itens }: { itens: EntradaIndice[] }) {
  const [ativo, setAtivo] = useState(itens[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver((vistos) => {
      vistos.forEach((v) => { if (v.isIntersecting) setAtivo(v.target.id); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    itens.forEach((i) => { const el = document.getElementById(i.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [itens]);
  return (
    <nav aria-label="Nesta página" className="s-indice">
      <ul>
        {itens.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} aria-current={ativo === i.id ? "true" : undefined}><span>{i.rotulo}</span><i aria-hidden /></a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
