"use client";

import Image from "next/image";
import { useState } from "react";
import { CampoSintropia } from "./campo-sintropia";
import { SiteLink } from "./site-link";
import { ArrowRight } from "./icons";
import { linkFrente, linkWhatsAppCom } from "@/config/links";
import { diagnostico as d, servicos } from "@/config/paginas";

type Frente = "presenca" | "operacao" | "crescimento";

/** Diagnóstico rápido: nada é enviado nem guardado; a cada resposta a assinatura do estúdio se organiza um pouco mais. */
export function Diagnostico() {
  const [respostas, setRespostas] = useState<Frente[]>([]);
  const total = d.perguntas.length;
  const passo = respostas.length;
  const pronto = passo === total;

  const contagem = (f: Frente) => respostas.filter((r) => r === f).length;
  const vencedora = (["presenca", "operacao", "crescimento"] as Frente[]).sort((a, b) => contagem(b) - contagem(a) || respostas.lastIndexOf(b) - respostas.lastIndexOf(a))[0];
  const frente = servicos.frentes.find((f) => f.id === vencedora)!;
  const atual = d.perguntas[Math.min(passo, total - 1)];

  return (
    <section className="pb-20 pt-10 md:pb-28 md:pt-16">
      <div className="a-container grid gap-10 md:grid-cols-12 md:gap-4">
        <div className="md:col-span-7">
          {!pronto ? (
            <div key={passo} className="s-diag-troca">
              {passo === 0 && <h1 className="s-pg-h1 mb-10">{d.titulo}</h1>}
              <p className="s-pg-rotulo" aria-live="polite">Pergunta {passo + 1} de {total}</p>
              <h2 className="s-pergunta mt-3">{atual.pergunta}</h2>
              <ul className="mt-8 grid gap-2">
                {atual.opcoes.map((o) => (
                  <li key={o.texto}><button type="button" className="s-diag-opcao" onClick={() => setRespostas([...respostas, o.frente as Frente])}>{o.texto}<ArrowRight className="size-4 shrink-0" /></button></li>
                ))}
              </ul>
              {passo > 0 && <button type="button" className="mt-6 text-[15px] font-medium text-[var(--s-texto-2)] underline underline-offset-4" onClick={() => setRespostas(respostas.slice(0, -1))}>Voltar</button>}
              <p className="s-legenda-ed mt-8">{d.aviso}</p>
            </div>
          ) : (
            <div className="s-diag-troca">
              <p className="s-pg-rotulo">Por onde começar: {frente.nome}</p>
              <h1 className="s-pg-h1 mt-3 !text-[clamp(38px,1.6rem+3vw,72px)]">{frente.pergunta}</h1>
              <p className="s-pg-texto mt-5 max-w-[52ch] !text-[18px]">{frente.texto}</p>
              <p className="s-pg-rotulo mt-8">O que costuma entrar</p>
              <ul className="s-pg-lista mt-2 max-w-[460px]">{frente.entrega.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <SiteLink to={linkWhatsAppCom(`Olá! Fiz o diagnóstico no site e o resultado foi ${frente.nome}. Quero conversar.`)} className="s-botao-escuro">Conversar sobre o resultado</SiteLink>
                <SiteLink to={linkFrente(frente.id, frente.nome)} className="text-[15px] font-medium underline underline-offset-4">Ver a frente {frente.nome}</SiteLink>
                <button type="button" className="text-[15px] font-medium text-[var(--s-texto-2)] underline underline-offset-4" onClick={() => setRespostas([])}>Refazer</button>
              </div>
            </div>
          )}
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <div className="sticky top-28">
            {pronto ? (
              <figure><div className="relative aspect-square overflow-hidden rounded-xl bg-[var(--s-soft-gray)]"><Image src={frente.imagem} alt="" fill sizes="33vw" className="object-cover" /></div><figcaption className="s-legenda-ed">{frente.legenda}</figcaption></figure>
            ) : (
              <CampoSintropia progresso={passo / total} cor="#141413" className="aspect-square w-full max-md:max-w-[260px]" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
