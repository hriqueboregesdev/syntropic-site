import Image from "next/image";
import { SiteLink } from "./site-link";
import type { SiteLinkDef } from "@/config/links";
import type { Frente, Item, Passo } from "@/config/paginas";

/**
 * Blocos das páginas internas, no molde da página "Company" de referência (conferida em 07/11/2026):
 * abertura em 2 colunas, rótulo em caixa alta + grade 2×2 com fio no topo, bloco cinza, lista, faixa escura final.
 */
/** Abertura com atalhos para as partes da página (Serviços e Como trabalhamos). */
export function AberturaIndice({ titulo, apoio, cta, ctaLink, rotuloIndice, indice }: { titulo: string; apoio: string; cta: string; ctaLink: SiteLinkDef; rotuloIndice: string; indice: { id: string; rotulo: string }[] }) {
  return (
    <section className="pb-14 pt-10 md:pb-24 md:pt-16">
      <div className="a-container">
        <h1 className="s-pg-h1 max-w-[19em] !text-[clamp(40px,1.8rem+3.8vw,92px)]">{titulo}</h1>
        <div className="mt-10 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-x-6">
          <div className="md:col-span-7 md:col-start-6 md:row-start-1">
            <p className="s-pg-apoio">{apoio}</p>
            <SiteLink to={ctaLink} className="s-botao-escuro mt-6">{cta}</SiteLink>
          </div>
          <nav aria-label={rotuloIndice} className="md:col-span-4 md:row-start-1">
            <ul className="s-servico-indice">{indice.map((x) => <li key={x.id}><a href={`#${x.id}`}>{x.rotulo}</a></li>)}</ul>
          </nav>
        </div>
      </div>
    </section>
  );
}

/** Imagem principal das páginas internas: abre aos poucos conforme a rolagem chega nela. */
function Prancha({ src, legenda, aspecto = "aspect-[16/10]", sizes = "(min-width: 768px) 58vw, 92vw", priority }: { src: string; legenda?: string; aspecto?: string; sizes?: string; priority?: boolean }) {
  return (
    <figure>
      <div className={`s-prancha relative bg-[var(--s-soft-gray)] ${aspecto}`}>
        <Image src={src} alt="" fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
      {legenda && <figcaption className="s-legenda-ed">{legenda}</figcaption>}
    </figure>
  );
}

export function Abertura({ titulo, apoio, cta, ctaLink, largo }: { titulo: string; apoio: string; cta?: string; ctaLink?: SiteLinkDef; /** título longo: largura total, apoio abaixo à direita */ largo?: boolean }) {
  if (largo) return (
    <section className="pb-16 pt-12 md:pb-24 md:pt-16">
      <div className="a-container">
        <h1 className="s-pg-h1 max-w-[18em]">{titulo}</h1>
        <div className="mt-8 md:mt-10 md:grid md:grid-cols-2 md:gap-4">
          <div className="md:col-start-2">
            <p className="s-pg-apoio">{apoio}</p>
            {cta && ctaLink && <SiteLink to={ctaLink} className="s-botao-escuro mt-6">{cta}</SiteLink>}
          </div>
        </div>
      </div>
    </section>
  );
  return (
    <section className="pb-16 pt-12 md:pb-24 md:pt-16">
      <div className="a-container grid gap-6 md:grid-cols-2 md:gap-4">
        <h1 className="s-pg-h1">{titulo}</h1>
        <div>
          <p className="s-pg-apoio">{apoio}</p>
          {cta && ctaLink && <SiteLink to={ctaLink} className="s-botao-escuro mt-6">{cta}</SiteLink>}
        </div>
      </div>
    </section>
  );
}

export function Grade({ rotulo, itens }: { rotulo: string; itens: Item[] }) {
  return (
    <section className="pb-16 md:pb-24">
      <div className="a-container">
        <h2 className="s-pg-rotulo">{rotulo}</h2>
        <div className="mt-6 grid gap-x-4 gap-y-10 md:grid-cols-2">
          {itens.map((it) => (
            <article key={it.titulo} id={it.id} className="scroll-mt-28 border-t border-[var(--color-gray-250)] pt-4">
              <h3 className="s-pg-h3">{it.titulo}</h3>
              <p className="s-pg-texto mt-2 max-w-[52ch]">
                {it.href ? (
                  <a href={it.href} className="underline decoration-1 underline-offset-4 hover:decoration-2" {...(it.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{it.texto}</a>
                ) : it.texto}
              </p>
              {it.lista && (
                <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                  {it.lista.map((l) => (
                    <div key={l.rotulo}>
                      <dt className="s-pg-rotulo !mt-0">{l.rotulo}</dt>
                      <dd className="mt-2"><ul className="s-pg-lista">{l.itens.map((x) => <li key={x}>{x}</li>)}</ul></dd>
                    </div>
                  ))}
                </dl>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Texto({ id, titulo, texto }: { id?: string; titulo: string; texto: string }) {
  return (
    <section id={id} className="scroll-mt-28 pb-16 md:pb-24">
      <div className="a-container grid gap-4 md:grid-cols-2">
        <h2 className="s-pg-h2">{titulo}</h2>
        <p className="s-pg-apoio">{texto}</p>
      </div>
    </section>
  );
}

export function Listas({ titulo, texto, grupos }: { titulo: string; texto: string; grupos: { rotulo: string; itens: string[] }[] }) {
  return (
    <section id="estudio" className="a-container scroll-mt-28 pb-16 md:pb-24">
      <div className="grid gap-8 border-t border-[var(--color-gray-250)] pt-8 md:grid-cols-12 md:gap-x-6 md:pt-12">
        <div className="md:col-span-4">
          <h2 className="s-pg-fecho">{titulo}</h2>
          <p className="s-pg-texto mt-3 max-w-[40ch]">{texto}</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-x-6 md:col-span-7 md:col-start-6">
          {grupos.map((g) => <ListaServico key={g.rotulo} titulo={g.rotulo} itens={g.itens} />)}
        </div>
      </div>
    </section>
  );
}

export function Fechamento({ titulo, cta, ctaLink, apoio }: { titulo: string; cta: string; ctaLink: SiteLinkDef; apoio?: string }) {
  /* fechamento claro (molde: fim das páginas de referência, conferido em 08/11/2026): sem faixa escura antes do
     rodapé; fio fino no topo, frase grande à esquerda, apoio e botão à direita, alinhados pela base. */
  return (
    <section className="pb-20 md:pb-28">
      <div className="a-container">
        <div className="grid gap-8 border-t border-[var(--color-gray-250)] pt-10 md:grid-cols-12 md:items-end md:gap-4 md:pt-14">
          <h2 className="s-pg-fecho md:col-span-7">{titulo}</h2>
          <div className="md:col-span-4 md:col-start-9">
            {apoio && <p className="s-pg-texto mb-6 max-w-[38ch]">{apoio}</p>}
            <SiteLink to={ctaLink} className="s-botao-escuro">{cta}</SiteLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Passos numerados (molde "How we hire" da referência): números em Instrument Sans tabular, sem mono. */
export function Passos({ rotulo, itens }: { rotulo: string; itens: Item[] }) {
  return (
    <section className="pb-16 md:pb-24">
      <div className="a-container">
        <h2 className="s-pg-rotulo">{rotulo}</h2>
        <ol className="mt-6 grid gap-x-4 gap-y-10 md:grid-cols-3">
          {itens.map((it, i) => (
            <li key={it.titulo} id={it.id} className="scroll-mt-28 border-t border-[var(--color-gray-250)] pt-4">
              <span className="s-dado" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="s-pg-h3 mt-3">{it.titulo}</h3>
              <p className="s-pg-texto mt-2 max-w-[40ch]">{it.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Perguntas frequentes (molde "Frequently asked questions" da referência): título à esquerda, perguntas à direita. */
export function Perguntas({ titulo, itens }: { titulo: string; itens: Item[] }) {
  return (
    <section className="pb-16 md:pb-24">
      <div className="a-container">
        <div className="grid gap-8 border-t border-[var(--color-gray-250)] pt-8 md:grid-cols-2">
          <h2 className="s-pg-h2">{titulo}</h2>
          <dl className="grid gap-6">
            {itens.map((it) => (
              <div key={it.titulo}>
                <dt className="s-pg-h3">{it.titulo}</dt>
                <dd className="s-pg-texto mt-1">{it.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/** Abertura da /modelos (molde: referência/research, conferido em 08/11/2026): rótulo, frase grande em largura
 *  generosa e uma fileira de itens com fio fino no topo. */
export function AberturaModelos({ frase, apoio }: { frase: string; apoio?: string }) {
  return (
    <section className="a-container pb-12 pt-10 md:pb-16 md:pt-16">
      <h1 className="s-pg-h1 max-w-[17em] !text-[clamp(40px,1.8rem+3.8vw,92px)]">{frase}</h1>
      {apoio && <div className="mt-8 md:mt-12 md:grid md:grid-cols-12 md:gap-x-6"><p className="s-pg-apoio md:col-span-7 md:col-start-6">{apoio}</p></div>}
    </section>
  );
}

/** Vitrine de heros lado a lado: tela real 16:10 de cada template; a última vaga vira "em breve" para não deixar buraco. */
/** O trabalho vem primeiro: um modelo por vez, grande, e os critérios só depois. */
export function ModelosVitrine({ itens, etiqueta, links, breve, criterios }: {
  itens: import("@/config/paginas").Modelo[]; etiqueta: string; links: Record<string, SiteLinkDef>;
  breve: { titulo: string; texto: string; cta: string; link: SiteLinkDef }; criterios: { titulo: string; texto: string }[];
}) {
  return (
    <section className="a-container pb-20 md:pb-28">
      <ul className="grid gap-14 md:gap-24">
        {itens.map((m) => (
          <li key={m.id} id={m.id} className="relative scroll-mt-28">
            {/* celular: a tela do template no celular (4:5); a partir de 768 px, a tela do computador */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-[8px] border border-[var(--color-gray-250)] md:hidden"><Image src={m.celular} alt={`Abertura do template ${m.nome} no celular`} fill sizes="92vw" className="object-cover object-top" /></div>
            <div className="relative hidden aspect-[16/9] overflow-hidden rounded-[8px] border border-[var(--color-gray-250)] md:block"><Image src={m.computador} alt={`Abertura do template ${m.nome}`} fill sizes="92vw" className="object-cover object-top" /></div>
            <div className="mt-6 grid gap-4 md:mt-8 md:grid-cols-12 md:gap-x-6">
              <div className="md:col-span-4">
                <p className="s-ref-rotulo">{m.tipo}</p>
                <h2 className="s-ref-h2-g mt-2"><SiteLink to={links[m.id]} className="s-modelo-link">{m.nome}</SiteLink></h2>
              </div>
              <div className="md:col-span-7 md:col-start-6">
                <p className="s-pg-apoio">{m.texto}</p>
                <p className="s-legenda-ed">{etiqueta}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-16 grid gap-8 border-t border-[var(--color-gray-250)] pt-8 md:mt-24 md:grid-cols-12 md:gap-x-6 md:pt-12">
        <h2 className="s-ref-h2 md:col-span-4">{breve.titulo}</h2>
        <div className="md:col-span-7 md:col-start-6">
          <p className="s-pg-apoio">{breve.texto}</p>
          <SiteLink to={breve.link} className="s-botao-escuro mt-6">{breve.cta}</SiteLink>
          <ul className="mt-12 grid gap-x-6 sm:grid-cols-2">
            {criterios.map((c) => (
              <li key={c.titulo} className="border-t border-[var(--color-gray-250)] py-5">
                <h3 className="a-h3">{c.titulo}</h3>
                <p className="s-ref-corpo mt-1">{c.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Documento longo (privacidade, termos): seções numeradas numa coluna de leitura confortável. */
export function Documento({ atualizado, secoes }: { atualizado: string; secoes: { titulo: string; paragrafos: string[] }[] }) {
  return (
    <section className="pb-16 md:pb-24">
      <div className="a-container">
        <p className="s-pg-rotulo">Atualizado em {atualizado}</p>
        <div className="mt-6 max-w-[68ch]">
          {secoes.map((s, i) => (
            <article key={s.titulo} id={`secao-${i + 1}`} className="scroll-mt-28 border-t border-[var(--color-gray-250)] pb-8 pt-4">
              <h2 className="s-pg-h3">{i + 1}. {s.titulo}</h2>
              {s.paragrafos.map((p) => <p key={p.slice(0, 40)} className="s-pg-texto mt-3">{p}</p>)}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── blocos da revisão de 09/11/2026 ───────── */

/** Abertura grande: frase, apoio e imagem com legenda. */
export function AberturaEd({ titulo, apoio, cta, ctaLink, imagem, legenda }: { titulo: string; apoio: string; cta?: string; ctaLink?: SiteLinkDef; imagem: string; legenda: string }) {
  return (
    <section className="pb-16 pt-10 md:pb-24 md:pt-16">
      <div className="a-container">
        <h1 className="s-pg-h1 max-w-[17em] !text-[clamp(44px,2rem+4.4vw,104px)]">{titulo}</h1>
        <div className="mt-10 grid gap-8 md:mt-16 md:grid-cols-12 md:gap-x-6">
          <div className="self-start md:sticky md:top-28 md:col-span-4">
            <p className="s-pg-apoio">{apoio}</p>
            {cta && ctaLink && <SiteLink to={ctaLink} className="s-botao-escuro mt-6">{cta}</SiteLink>}
          </div>
          <div className="md:col-span-7 md:col-start-6"><Prancha src={imagem} legenda={legenda} priority /></div>
        </div>
      </div>
    </section>
  );
}

/** Convicções do estúdio, cada uma com a imagem que a explica. */
/** Convicções do estúdio como manifesto: uma por linha, com o peso na frase. */
export function Principios({ frase, itens }: { frase: string; itens: Item[] }) {
  return (
    <section id="como-pensamos" className="a-container scroll-mt-20 pb-16 pt-16 md:pb-24 md:pt-28">
      <h2 className="s-pg-frase max-w-[16em]">{frase}</h2>
      <div className="mt-10 md:mt-16">
        {itens.map((it) => (
          <article key={it.titulo} id={it.id} className="grid scroll-mt-28 gap-5 border-t border-[var(--color-gray-250)] py-8 md:grid-cols-12 md:gap-x-6 md:py-12">
            <h3 className="s-conviccao md:col-span-5">{it.titulo}</h3>
            <p className="s-pg-texto !text-[18px] md:col-span-3 md:col-start-6">{it.texto}</p>
            {it.imagem && <div className="md:col-span-3 md:col-start-10"><Prancha src={it.imagem} legenda={it.legenda} aspecto="aspect-[4/3]" sizes="(min-width: 768px) 24vw, 92vw" /></div>}
          </article>
        ))}
      </div>
    </section>
  );
}

/** Lista numerada em faixa cinza: compromissos concretos. */
export function Compromissos({ rotulo, titulo, itens, id = "combinado" }: { rotulo: string; titulo: string; itens: Item[]; id?: string }) {
  return (
    <section id={id} className="a-container scroll-mt-28 pb-16 md:pb-24">
      <div className="grid gap-8 border-t border-[var(--color-gray-250)] pt-8 md:grid-cols-12 md:gap-x-6 md:pt-12">
        <div className="self-start md:sticky md:top-28 md:col-span-4">
          <p className="s-rotulo-ed">{rotulo}</p>
          <h2 className="s-pg-fecho mt-3">{titulo}</h2>
        </div>
        <ul className="grid gap-x-6 sm:grid-cols-2 md:col-span-7 md:col-start-6">
          {itens.map((it) => (
            <li key={it.titulo} className="border-t border-[var(--color-gray-250)] py-5">
              <h3 className="s-pg-h3">{it.titulo}</h3>
              <p className="s-pg-texto mt-1">{it.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Frentes do estúdio em linhas alternadas, abertas pela pergunta que cada uma responde. */

function ListaServico({ titulo, itens, serifa, nivel: Titulo = "h3" }: { titulo: string; itens: string[]; serifa?: boolean; nivel?: "h2" | "h3" }) {
  return (
    <div>
      <Titulo className="s-rotulo-ed">{titulo}</Titulo>
      <ul className={`mt-3 ${serifa ? "s-servico-casos" : "s-servico-entregas"}`}>{itens.map((x) => <li key={x}>{x}</li>)}</ul>
    </div>
  );
}

/** As três perguntas de Serviços. A página é organizada por elas: pergunta, resposta, prancha, situações e entregas. */
export function Frentes({ itens }: { itens: Frente[] }) {
  return (
    <div className="a-container">
      {itens.map((f) => (
        <article key={f.id} id={f.id} className="s-servico scroll-mt-28">
          <p className="s-rotulo-ed">{f.nome}</p>
          <h2 className="s-servico-pergunta mt-3">{f.pergunta}</h2>
          <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:gap-x-6">
            <p className="s-pg-apoio self-start md:sticky md:top-28 md:col-span-4">{f.texto}</p>
            <div className="md:col-span-7 md:col-start-6">
              <Prancha src={f.imagem} legenda={f.legenda} />
              <div className="mt-10 grid gap-10 sm:grid-cols-7 sm:gap-x-6 md:mt-14">
                {f.quando && <div className="sm:col-span-4"><ListaServico titulo="Quando faz sentido" itens={f.quando} serifa /></div>}
                <div className="sm:col-span-3"><ListaServico titulo="O que entregamos" itens={f.entrega} /></div>
              </div>
              {f.mais && <p className="s-pg-texto mt-10"><a href={f.mais.href} className="underline decoration-1 underline-offset-4 hover:decoration-2">{f.mais.texto}</a></p>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

/** O que sustenta as três frentes: linhas mais discretas, para não competir com as perguntas. */
export function FrentesApoio({ titulo, itens }: { titulo: string; itens: Frente[] }) {
  return (
    <section className="a-container pb-16 pt-16 md:pb-24 md:pt-24">
      <h2 className="s-pg-frase max-w-[16em] border-t border-[var(--color-gray-250)] pt-10 md:pt-14">{titulo}</h2>
      <div className="mt-10 md:mt-16">
        {itens.map((f) => (
          <article key={f.id} id={f.id} className="grid scroll-mt-28 gap-6 border-t border-[var(--color-gray-250)] py-8 md:grid-cols-12 md:gap-x-6 md:py-10">
            <div className="relative aspect-[3/2] overflow-hidden rounded-xl bg-[var(--s-soft-gray)] md:col-span-3"><Image src={f.imagem} alt="" fill sizes="(min-width: 768px) 24vw, 92vw" className="object-cover" /></div>
            <div className="md:col-span-5">
              <p className="s-rotulo-ed">{f.nome}</p>
              <h3 className="s-pg-fecho mt-2">{f.pergunta}</h3>
              <p className="s-pg-texto mt-3 max-w-[48ch] !text-[17px]">{f.texto}</p>
            </div>
            <div className="md:col-span-3 md:col-start-10"><ListaServico titulo="O que entregamos" itens={f.entrega} /></div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Processo em etapas grandes, com o que o cliente recebe em cada uma. */
/** O processo é uma sequência de verdade: o numeral grande conduz a leitura e acompanha a etapa enquanto ela passa. */
export function PassosEd({ itens }: { itens: Passo[] }) {
  return (
    <ol className="a-container">
      {itens.map((p, i) => (
        <li key={p.id} id={p.id} className="s-servico grid scroll-mt-28 gap-8 md:grid-cols-12 md:gap-x-6">
          <div className="self-start md:sticky md:top-28 md:col-span-4">
            <span className="s-numeral" aria-hidden>{i + 1}</span>
            <h2 className="s-pg-frase mt-3">{p.titulo}</h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <p className="s-pg-apoio">{p.texto}</p>
            <div className="mt-8 md:mt-10"><Prancha src={p.imagem} legenda={p.legenda} /></div>
            <div className="mt-10"><ListaServico titulo="O que você recebe" itens={p.recebe} serifa /></div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Perguntas em acordeão nativo. */
export function PerguntasAbrir({ id, titulo, itens, tituloClasse = "s-pg-fecho" }: { id?: string; titulo: string; itens: Item[]; tituloClasse?: string }) {
  return (
    <section id={id} className="scroll-mt-28 pb-16 md:pb-24">
      <div className="a-container grid gap-8 md:grid-cols-12 md:gap-x-6">
        <h2 className={`${tituloClasse} md:col-span-4`}>{titulo}</h2>
        <div className="border-b border-[var(--color-gray-250)] md:col-span-7 md:col-start-6">
          {itens.map((it) => (
            <details key={it.titulo} className="s-faq">
              <summary className="s-pg-h3">{it.titulo}</summary>
              <p className="s-pg-texto max-w-[52ch] pb-5">{it.texto}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Página de contato: canais em tipo grande, preparo da conversa e imagem. */
/** Os canais são a página: cada um em uma linha grande, tocável. */
export function ContatoEd({ titulo, apoio, cta, ctaLink, canais, preparo, fatos, imagem, legenda }: { titulo: string; apoio: string; cta: string; ctaLink: SiteLinkDef; canais: Item[]; preparo: { titulo: string; itens: string[] }; fatos: Item[]; imagem: string; legenda: string }) {
  return (
    <section className="a-container pb-20 pt-10 md:pb-28 md:pt-16">
      <h1 className="s-pg-h1 max-w-[14em] !text-[clamp(44px,2rem+4.4vw,104px)]">{titulo}</h1>
      <div className="mt-8 md:mt-12 md:grid md:grid-cols-12 md:gap-x-6">
        <div className="md:col-span-7 md:col-start-6">
          <p className="s-pg-apoio">{apoio}</p>
          <SiteLink to={ctaLink} className="s-botao-escuro mt-6">{cta}</SiteLink>
        </div>
      </div>
      <ul className="mt-12 border-b border-[var(--color-gray-250)] md:mt-20">
        {canais.map((c) => (
          <li key={c.id} id={c.id} className="scroll-mt-28">
            <a href={c.href} className="s-canal" target={c.href?.startsWith("http") ? "_blank" : undefined} rel={c.href?.startsWith("http") ? "noopener noreferrer" : undefined}>
              <span className="s-rotulo-ed md:col-span-4">{c.titulo}</span>
              <span className="s-canal-valor md:col-span-7 md:col-start-6">{c.texto}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-14 grid gap-8 md:mt-24 md:grid-cols-12 md:gap-x-6">
        <div className="self-start md:sticky md:top-28 md:col-span-4"><ListaServico titulo={preparo.titulo} itens={preparo.itens} serifa nivel="h2" /></div>
        <div className="md:col-span-7 md:col-start-6"><Prancha src={imagem} legenda={legenda} /></div>
      </div>
      <dl className="mt-14 grid gap-6 sm:grid-cols-3 sm:gap-x-6 md:mt-20">
        {fatos.map((f) => (<div key={f.id} id={f.id} className="scroll-mt-28 border-t border-[var(--color-gray-250)] pt-4"><dt className="s-pg-h3">{f.titulo}</dt><dd className="s-pg-texto mt-1">{f.texto}</dd></div>))}
      </dl>
    </section>
  );
}
