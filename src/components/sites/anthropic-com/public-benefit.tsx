"use client";

import { useEffect, useRef, useState } from "react";
import { SiteLink } from "./site-link";
import Image from "next/image";
import { heroCta, palco, palcoReserva, sintropia } from "@/config/links";

/**
 * Palco "Sintropia" no lugar do palco do relatório da referência: mesma moldura em largura total que cresce com a rolagem
 * (recuo 30/32/52px → 0) e o texto centralizado. Ao redor, uma grade de 17 imagens reais de domínio público/CC0, de temas
 * misturados (geometria, máquinas, natureza, minerais, tecidos, instrumentos; créditos em public/syntropic/editorial/creditos.json).
 * "Vivo": quando o palco entra na tela, 4 peças trocam de imagem em fade cruzado de 700 ms, uma a cada 1,1 s
 * (gesto "cartão que troca" da direção audiovisual). A rajada dura menos de 5 s, então não precisa de botão de pausa
 * (WCAG 2.2.2); recomeça a cada nova entrada na tela. Nada troca com a aba oculta nem em prefers-reduced-motion.
 * O botão de pausa saiu a pedido do Henrique (07/11/2026).
 */
const TROCA_MS = 1100, TROCAS_POR_ENTRADA = 4;

/** Uma peça: a imagem nova entra por cima da anterior em fade; depois a anterior sai. */
function Peca({ src }: { src: string }) {
  // padrão "guardar o valor anterior durante a renderização" (sem setState dentro de efeito)
  const [atual, setAtual] = useState(src);
  const [anterior, setAnterior] = useState<string | null>(null);
  if (src !== atual) { setAnterior(atual); setAtual(src); }
  return (
    <>
      {anterior && (
        <div key={anterior} className="absolute inset-0">
          <Image src={anterior} alt="" fill sizes="(min-width: 768px) 13vw, 25vw" className="object-cover" />
        </div>
      )}
      <div key={atual} className={anterior ? "s-peca-troca absolute inset-0" : "absolute inset-0"} onAnimationEnd={() => setAnterior(null)}>
        <Image src={atual} alt="" fill sizes="(min-width: 768px) 13vw, 25vw" className="object-cover" />
      </div>
    </>
  );
}
/* posição de cada peça: ≥768 grade 8×4 com o centro (colunas 3–6, linhas 2–3) livre; <768 grade 4×6 com as linhas 3–4 livres */
const POS_MD: [number, number][] = [[1, 1], [2, 1], [4, 1], [5, 1], [7, 1], [8, 1], [1, 2], [2, 2], [8, 2], [7, 3], [8, 3], [1, 4], [3, 4], [6, 4], [8, 4], [2, 3], [4, 4]];
const POS_SM: ([number, number] | null)[] = [[1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [3, 2], [4, 2], [1, 5], [2, 5], [4, 5], [1, 6], [2, 6], [3, 6], [4, 6], null, null, null];

export function PublicBenefit() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [pecas, setPecas] = useState(palco);
  const reserva = useRef([...palcoReserva]);
  const [reduzido, setReduzido] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduzido(mq.matches); set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    if (reduzido) return;
    let id = 0, restantes = 0;
    const troca = () => {
      if (restantes <= 0 || document.hidden || reserva.current.length === 0) { window.clearInterval(id); id = 0; return; }
      restantes--;
      const max = window.innerWidth >= 768 ? palco.length : 14; // no celular aparecem 14
      const i = Math.floor(Math.random() * max);
      setPecas((atual) => {
        const nova = [...atual];
        const entra = reserva.current.shift()!;
        reserva.current.push(nova[i]);
        nova[i] = entra;
        return nova;
      });
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !id) { restantes = TROCAS_POR_ENTRADA; id = window.setInterval(troca, TROCA_MS); }
      if (!e.isIntersecting && id) { window.clearInterval(id); id = 0; }
    }, { threshold: 0.35 });
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => { window.clearInterval(id); io.disconnect(); };
  }, [reduzido]);

  useEffect(() => {
    const section = sectionRef.current, stage = stageRef.current;
    if (!section || !stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startTop = section.getBoundingClientRect().top + window.scrollY;
    const maxInset = () => (window.innerWidth >= 1280 ? 52 : window.innerWidth >= 768 ? 32 : 30);
    let target = 0, cur = 0, raf = 0;
    const measure = () => {
      const top = section.getBoundingClientRect().top;
      const end = window.innerHeight * 0.25;
      target = Math.max(target, Math.min(1, Math.max(0, (startTop - top) / Math.max(1, startTop - end))));
    };
    const step = () => {
      cur = reduce ? target : cur + (target - cur) * 0.14;
      if (Math.abs(target - cur) < 0.001) cur = target;
      const inset = maxInset() * (1 - cur);
      stage.style.left = `${inset}px`;
      stage.style.right = `${inset}px`;
      if (cur !== target) raf = requestAnimationFrame(step); else raf = 0;
    };
    const onScroll = () => { measure(); if (!raf) raf = requestAnimationFrame(step); };
    measure(); cur = target; step();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section ref={sectionRef} className="bg-[var(--color-gray-050)] py-8 lg:py-12" aria-labelledby="sintropia-title">
      <div className="relative w-full md:aspect-video md:min-h-[506px]">
        <div ref={stageRef} className="absolute inset-y-0 overflow-hidden bg-[var(--s-soft-gray)]" aria-hidden>
          {/* grade densa de peças quadradas ao redor do centro livre (como o palco da referência); entram em sequência, sem loop */}
          <div className="s-mosaico">
            {pecas.map((src, i) => {
              const [c, r] = POS_MD[i], m = POS_SM[i];
              return (
                <div key={i} className={`s-peca ${m ? "" : "s-peca-so-md"}`} style={{ "--c": c, "--r": r, "--mc": m?.[0] ?? 1, "--mr": m?.[1] ?? 1, animationDelay: `${150 + i * 70}ms` } as React.CSSProperties}>
                  <Peca src={src} />
                </div>
              );
            })}
          </div>
        </div>
        <div className="relative grid h-full min-h-[calc(100svh-84px-64px)] w-full place-items-center py-16 md:min-h-0 md:py-12">
          <div className="a-pbr-copy s-palco-texto flex flex-col items-center text-center">
            <h2 id="sintropia-title" className="a-h2-display w-full">{sintropia.titulo}</h2>
            <p className="mt-4 max-w-[520px] text-[var(--s-dark)]">{sintropia.texto}</p>
            <SiteLink to={heroCta} className="s-botao-escuro mt-6">{heroCta.label}</SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}
