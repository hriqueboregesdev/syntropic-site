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
              <p className="s-pg-texto mt-2 max-w-[52ch]">{it.texto}</p>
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

export function Fechamento({ titulo, cta, ctaLink }: { titulo: string; cta: string; ctaLink: SiteLinkDef }) {
  return (
    <section className="theme-slate bg-[var(--color-gray-950)] py-16 text-[var(--color-gray-050)] md:py-20">
      <div className="a-container flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <h2 className="s-pg-h2 max-w-[24ch] !text-[var(--color-gray-050)]">{titulo}</h2>
        <SiteLink to={ctaLink} className="s-botao-claro">{cta}</SiteLink>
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
