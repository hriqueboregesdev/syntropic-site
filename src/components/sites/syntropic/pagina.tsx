import Image from "next/image";
import { SiteLink } from "../anthropic-com/site-link";
import type { SiteLinkDef } from "@/config/links";
import type { Item } from "@/config/paginas";

/**
 * Blocos das páginas internas, no molde da página "Company" de anthropic.com (conferida em 07/11/2026):
 * abertura em 2 colunas, rótulo em caixa alta + grade 2×2 com fio no topo, bloco cinza, lista, faixa escura final.
 */
export function Abertura({ titulo, apoio, cta, ctaLink }: { titulo: string; apoio: string; cta?: string; ctaLink?: SiteLinkDef }) {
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

export function BlocoCinza({ id, titulo, texto, nome, bio, imagem, posicao }: { id?: string; titulo: string; texto: string; nome: string; bio: string; imagem?: string; posicao?: string }) {
  return (
    <section id={id} className="scroll-mt-28 pb-16 md:pb-24">
      <div className="a-container">
        <div className="grid gap-8 rounded-2xl bg-[var(--color-gray-100)] p-6 md:grid-cols-[1fr_1.2fr_1fr] md:p-10">
          <div>
            <h2 className="s-pg-h2">{titulo}</h2>
            <p className="s-pg-texto mt-3">{texto}</p>
          </div>
          {imagem ? (
            <div className="relative aspect-[4/5] overflow-hidden bg-[var(--s-ivory)]">
              <Image src={imagem} alt="" fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover" style={{ objectPosition: posicao }} />
            </div>
          ) : <div aria-hidden className="hidden md:block" />}
          <div>
            <h3 className="s-pg-h2">{nome}</h3>
            <p className="s-pg-texto mt-3">{bio}</p>
          </div>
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
    <section className="pb-16 md:pb-24">
      <div className="a-container">
      <div className="grid gap-8 border-t border-[var(--color-gray-250)] pt-8 md:grid-cols-2">
        <div>
          <h2 className="s-pg-h2">{titulo}</h2>
          <p className="s-pg-texto mt-3 max-w-[48ch]">{texto}</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          {grupos.map((g) => (
            <div key={g.rotulo}>
              <h3 className="s-pg-h3">{g.rotulo}</h3>
              <ul className="s-pg-lista mt-3">{g.itens.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}

export function Fechamento({ titulo, cta, ctaLink, apoio }: { titulo: string; cta: string; ctaLink: SiteLinkDef; apoio?: string }) {
  /* fechamento claro (molde: fim das páginas de anthropic.com, conferido em 08/11/2026): sem faixa escura antes do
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

/** Abertura da /modelos (molde: anthropic.com/research, conferido em 08/11/2026): rótulo, frase grande em largura
 *  generosa e uma fileira de itens com fio fino no topo. */
export function AberturaModelos({ rotulo, frase, apoio, itens }: { rotulo: string; frase: string; apoio?: string; itens: { titulo: string; texto: string }[] }) {
  return (
    <section className="pb-14 pt-12 md:pb-20 md:pt-20">
      <div className="a-container">
        <p className="s-pg-rotulo">{rotulo}</p>
        <h1 className="s-pg-frase mt-4 max-w-[23ch]">{frase}</h1>
        {apoio && <p className="s-pg-texto mt-6 max-w-[52ch] text-[17px]">{apoio}</p>}
        <ul className="mt-12 grid gap-x-4 gap-y-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {itens.map((it) => (
            <li key={it.titulo} className="border-t border-[var(--color-gray-250)] pt-4">
              <h2 className="s-pg-h3">{it.titulo}</h2>
              <p className="s-pg-texto mt-2 max-w-[34ch] text-[15px]">{it.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Vitrine de heros lado a lado: tela real 16:10 de cada template; a última vaga vira "em breve" para não deixar buraco. */
export function ModelosVitrine({ itens, etiqueta, links, breve }: {
  itens: import("@/config/paginas").Modelo[]; etiqueta: string; links: Record<string, SiteLinkDef>;
  breve: { titulo: string; texto: string; cta: string; link: SiteLinkDef };
}) {
  return (
    <section className="pb-20 md:pb-28">
      <div className="a-container">
        <ul className="grid gap-x-4 gap-y-12 md:grid-cols-2 md:gap-y-16">
          {itens.map((m) => (
            <li key={m.id} id={m.id} className="a-card group relative scroll-mt-28">
              {/* celular: a tela do template no celular (4:5); a partir de 768 px, a tela do computador (16:10) */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-[var(--color-gray-250)] bg-[var(--s-ivory)] md:hidden">
                <Image src={m.celular} alt={`Abertura do template ${m.nome} no celular`} fill sizes="92vw" className="object-cover object-top" />
              </div>
              <div className="relative hidden aspect-[16/10] overflow-hidden rounded-xl border border-[var(--color-gray-250)] bg-[var(--s-ivory)] md:block">
                <Image src={m.computador} alt={`Abertura do template ${m.nome}`} fill sizes="46vw" className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.015]" />
              </div>
              <div className="mt-5 flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <p className="a-meta text-[var(--s-texto-2)]">{m.tipo}</p>
                  <h2 className="a-h3 a-card-title mt-1"><SiteLink to={links[m.id]} className="a-card-link">{m.nome}</SiteLink></h2>
                  <p className="a-meta a-card-desc mt-2 max-w-[52ch] text-[var(--s-texto-2)]">{m.texto}</p>
                </div>
                <span aria-hidden className="mt-1 hidden size-9 shrink-0 place-items-center rounded-full border border-[var(--color-gray-250)] text-[var(--s-dark)] transition-colors duration-150 group-hover:bg-[var(--s-dark)] group-hover:text-[var(--s-ivory)] sm:grid">↗</span>
              </div>
              <p className="s-estado mt-4 inline-block">{etiqueta}</p>
            </li>
          ))}
          {itens.length % 2 === 1 && (
            <li className="flex flex-col">
              <div className="flex flex-col justify-between gap-10 rounded-xl bg-[var(--color-gray-100)] p-6 md:aspect-[16/10] md:p-8">
                <p className="s-pg-rotulo !text-[var(--s-texto-2)]">Em breve</p>
                <div>
                  <h2 className="s-pg-fecho max-w-[18ch] !text-[clamp(24px,1.2rem+1vw,34px)]">{breve.titulo}</h2>
                  <p className="s-pg-texto mt-3 max-w-[40ch]">{breve.texto}</p>
                  <SiteLink to={breve.link} className="s-botao-escuro mt-6">{breve.cta}</SiteLink>
                </div>
              </div>
            </li>
          )}
        </ul>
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
            <article key={s.titulo} className="border-t border-[var(--color-gray-250)] pb-8 pt-4">
              <h2 className="s-pg-h3">{i + 1}. {s.titulo}</h2>
              {s.paragrafos.map((p) => <p key={p.slice(0, 40)} className="s-pg-texto mt-3">{p}</p>)}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
