import Image from "next/image";
import { SiteLink } from "./site-link";
import type { SiteLinkDef } from "@/config/links";
import type { Item } from "@/config/paginas";

/**
 * Blocos no molde da página Company da referência (conferida em 10/11/2026, 1440 px):
 * rótulo em caixa alta + fileira de colunas com fio no topo ("Our purpose"), valores com título à esquerda e grade 2×2
 * à direita ("What we value"), lista de fatos ("Governance") e faixa escura centralizada antes do rodapé.
 * Usados em /sobre e /negocios-locais.
 */

/** Fileira de 3 ou 4 colunas com fio fino no topo. `numerado` troca a lista por <ol> com 01, 02, 03. */
export function Fileira({ id, rotulo, itens, numerado, colunas = 4 }: { id?: string; rotulo: string; itens: Item[]; numerado?: boolean; colunas?: 3 | 4 }) {
  const Lista = numerado ? "ol" : "ul";
  return (
    <section id={id} className="a-container scroll-mt-28 pb-16 md:pb-28">
      <h2 className="s-ref-rotulo">{rotulo}</h2>
      <Lista className={`mt-5 grid gap-x-4 gap-y-8 ${colunas === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"}`}>
        {itens.map((it, i) => (
          <li key={it.titulo} id={it.id} className="scroll-mt-28 border-t border-[var(--color-gray-250)] pt-4">
            {numerado && <span className="s-dado mb-3 block" aria-hidden>{String(i + 1).padStart(2, "0")}</span>}
            <h3 className="s-pg-h3 !text-[17px]">{it.href ? <a href={it.href} className="s-ref-link" {...(it.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{it.titulo}</a> : it.titulo}</h3>
            <p className="s-pg-texto mt-2 max-w-[44ch] !text-[16px] [overflow-wrap:anywhere]">{it.texto}</p>
          </li>
        ))}
      </Lista>
    </section>
  );
}

/** Título e apoio à esquerda, itens em grade 2×2 à direita. */
export function Valores({ id, titulo, texto, itens }: { id?: string; titulo: string; texto?: string; itens: Item[] }) {
  return (
    <section id={id} className="a-container scroll-mt-28 pb-16 md:pb-28">
      <div className="grid gap-8 border-t border-[var(--color-gray-250)] pt-10 md:pt-14 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-4">
          <h2 className="s-ref-h2">{titulo}</h2>
          {texto && <p className="s-ref-corpo mt-4 max-w-[42ch]">{texto}</p>}
        </div>
        <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
          {itens.map((it) => (
            <li key={it.titulo} id={it.id} className="scroll-mt-28">
              <h3 className="a-h3">{it.titulo}</h3>
              <p className="s-ref-corpo mt-2">{it.texto}</p>
              {it.lista?.map((l) => <ListaRef key={l.rotulo} rotulo={l.rotulo} itens={l.itens} className="mt-5" />)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Fatos do estúdio em colunas de lista simples. */
export function Fatos({ titulo, texto, grupos }: { titulo: string; texto?: string; grupos: { id?: string; rotulo: string; itens: string[] }[] }) {
  return (
    <section id="estudio" className="a-container scroll-mt-28 pb-16 md:pb-28">
      <div className="grid gap-8 border-t border-[var(--color-gray-250)] pt-10 md:pt-14 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-4">
          <h2 className="s-ref-h2">{titulo}</h2>
          {texto && <p className="s-ref-corpo mt-4 max-w-[40ch]">{texto}</p>}
        </div>
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-x-8 lg:col-span-6 lg:col-start-7">
          {grupos.map((g) => (
            <div key={g.rotulo} id={g.id} className="scroll-mt-28">
              <h3 className="a-h3">{g.rotulo}</h3>
              <ul className="mt-2 grid gap-2">{g.itens.map((x) => <li key={x} className="s-ref-corpo">{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Lista curta com rótulo e fio entre os itens (entregas, o que você recebe, situações). */
export function ListaRef({ rotulo, itens, className = "" }: { rotulo: string; itens: string[]; className?: string }) {
  return (
    <div className={className}>
      <h3 className="s-pg-h3 !text-[15px]">{rotulo}</h3>
      <ul className="s-ref-lista mt-2">{itens.map((x) => <li key={x}>{x}</li>)}</ul>
    </div>
  );
}

/**
 * Painel bege de uma frente ou etapa (molde do painel "The Team" da referência, sem carrossel):
 * rótulo, título e texto à esquerda; imagem no centro; listas à direita.
 */
export function PainelDetalhe({ id, rotulo, titulo, texto, imagem, legenda, listas, mais, ultimo, nivel: Titulo = "h2" }: {
  id?: string; rotulo?: string; titulo: string; texto?: string; imagem: string; legenda?: string;
  listas: { rotulo: string; itens: string[] }[]; mais?: { texto: string; href: string }; /** último painel da sequência: respiro grande depois */ ultimo?: boolean; nivel?: "h1" | "h2";
}) {
  return (
    <section id={id} className={`a-container scroll-mt-28 ${ultimo ? "pb-16 md:pb-28" : "pb-4 md:pb-6"}`}>
      <div className="s-ref-painel grid gap-8 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-4">
          {rotulo && <p className="s-ref-rotulo">{rotulo}</p>}
          <Titulo className={`s-ref-h2-g ${rotulo ? "mt-3" : ""}`}>{titulo}</Titulo>
          {texto && <p className="s-ref-corpo mt-4 max-w-[40ch]">{texto}</p>}
          {mais && <p className="s-ref-corpo mt-6"><a href={mais.href} className="s-ref-link underline decoration-1 underline-offset-4">{mais.texto}</a></p>}
        </div>
        <figure className="lg:col-span-5 lg:col-start-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-[var(--s-soft-gray)]">
            <Image src={imagem} alt="" fill sizes="(min-width: 1024px) 36vw, 92vw" className="object-cover" />
          </div>
          {legenda && <figcaption className="s-legenda-ed">{legenda}</figcaption>}
        </figure>
        <div className="grid content-start gap-8 sm:grid-cols-2 lg:col-span-3 lg:col-start-10 lg:grid-cols-1">
          {listas.map((l) => <ListaRef key={l.rotulo} rotulo={l.rotulo} itens={l.itens} />)}
        </div>
      </div>
    </section>
  );
}

/** Documento longo (privacidade, termos…): índice preso à esquerda e coluna de leitura à direita. */
export function DocumentoRef({ atualizado, secoes }: { atualizado: string; secoes: { titulo: string; paragrafos: string[] }[] }) {
  return (
    <section className="a-container pb-16 md:pb-28">
      <div className="grid gap-10 border-t border-[var(--color-gray-250)] pt-10 lg:grid-cols-12 lg:gap-x-6 lg:pt-14">
        <nav aria-label="Seções do documento" className="self-start lg:sticky lg:top-28 lg:col-span-3">
          <p className="s-ref-rotulo">Atualizado em {atualizado}</p>
          <ol className="mt-5 hidden gap-1 lg:grid">
            {secoes.map((s, i) => <li key={s.titulo}><a href={`#secao-${i + 1}`} className="s-ref-indice">{i + 1}. {s.titulo}</a></li>)}
          </ol>
        </nav>
        <div className="max-w-[68ch] lg:col-span-7 lg:col-start-5">
          {secoes.map((s, i) => (
            <article key={s.titulo} id={`secao-${i + 1}`} className="scroll-mt-28 pb-10 first:pt-0">
              <h2 className="a-h3">{i + 1}. {s.titulo}</h2>
              {s.paragrafos.map((p) => <p key={p.slice(0, 40)} className="s-ref-corpo mt-3">{p}</p>)}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Imagem larga logo depois da abertura, com legenda. */
export function FiguraLarga({ src, legenda }: { src: string; legenda: string }) {
  return (
    <figure className="a-container pb-16 md:pb-28">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-[var(--s-soft-gray)] sm:aspect-[16/9] lg:aspect-[21/9]">
        <Image src={src} alt="" fill priority sizes="(min-width: 1920px) 1760px, 92vw" className="object-cover" />
      </div>
      <figcaption className="s-legenda-ed">{legenda}</figcaption>
    </figure>
  );
}

/** Faixa escura centralizada antes do rodapé (molde "Want to help us build…" da referência). */
export function FechamentoEscuro({ titulo, apoio, cta, ctaLink }: { titulo: string; apoio?: string; cta: string; ctaLink: SiteLinkDef }) {
  return (
    <section data-escuro className="s-ref-faixa">
      <div className="a-container flex flex-col items-center py-20 text-center md:py-28">
        <h2 className="s-ref-faixa-titulo max-w-[22em]">{titulo}</h2>
        {apoio && <p className="mt-4 max-w-[48ch] text-[16px] leading-[1.55] text-[var(--color-gray-400)]">{apoio}</p>}
        <SiteLink to={ctaLink} className="s-botao-claro mt-8">{cta}</SiteLink>
      </div>
    </section>
  );
}

/* ───────── Negócios locais: o que o cliente encontra, desenhado ───────── */

/** Celular com a página do negócio. */
function MockPagina() {
  return (
    <div className="s-mock-cel">
      <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-[var(--color-gray-300)]" />
      <div className="aspect-[16/10] shrink-0 rounded-[6px] bg-[linear-gradient(135deg,#E8C9B4,#D97757)]" />
      <p className="mt-2 a-serif text-[13px] font-medium leading-tight whitespace-nowrap text-[var(--s-dark)]">Padaria Aurora</p>
      <p className="text-[9px] leading-snug text-[var(--color-gray-600)]">Pães de fermentação natural, todo dia desde as 7h.</p>
      <div className="mt-2 grid grid-cols-3 gap-1">
        <span className="aspect-square rounded-[3px] bg-[#C9D2B8]" /><span className="aspect-square rounded-[3px] bg-[#E8E6DC]" /><span className="aspect-square rounded-[3px] bg-[#C8D7E6]" />
      </div>
      <span className="mt-auto block rounded-full bg-[var(--s-dark)] py-1.5 text-center text-[9px] font-semibold text-[var(--s-ivory)]">Chamar no WhatsApp</span>
    </div>
  );
}

/** Perfil da empresa no Google. */
function MockGoogle() {
  return (
    <div className="s-mock-cartao">
      <div className="grid grid-cols-3 gap-1">
        <span className="col-span-2 row-span-2 aspect-[4/3] rounded-[4px] bg-[linear-gradient(135deg,#E8C9B4,#D97757)]" />
        <span className="rounded-[4px] bg-[#C9D2B8]" /><span className="rounded-[4px] bg-[#C8D7E6]" />
      </div>
      <p className="mt-3 text-[14px] font-semibold leading-tight text-[var(--s-dark)]">Padaria Aurora</p>
      <p className="mt-0.5 text-[11px] text-[var(--color-gray-600)]">Padaria · Centro</p>
      <p className="mt-1 text-[11px] text-[var(--color-gray-700)]"><span className="font-semibold text-[#4F6338]">Aberto</span> · fecha às 19h</p>
      <div className="mt-3 flex gap-1.5">
        {["Rota", "Ligar", "Site"].map((x) => <span key={x} className="rounded-full border border-[var(--color-gray-250)] px-2.5 py-1 text-[10px] font-medium text-[var(--color-gray-700)]">{x}</span>)}
      </div>
    </div>
  );
}

/** Conversa no WhatsApp Business com resposta rápida. */
function MockWhatsApp() {
  return (
    <div className="s-mock-cartao flex flex-col gap-2 !bg-[var(--color-gray-100)]">
      <p className="text-[11px] font-semibold text-[var(--s-dark)]">Padaria Aurora <span className="font-normal text-[var(--color-gray-600)]">· conta comercial</span></p>
      <p className="max-w-[85%] self-start rounded-[10px] rounded-tl-[2px] bg-[var(--color-gray-000)] px-2.5 py-1.5 text-[11px] leading-snug text-[var(--s-dark)]">Bom dia! Vocês abrem no sábado?</p>
      <p className="max-w-[85%] self-end rounded-[10px] rounded-tr-[2px] bg-[#DDE5CF] px-2.5 py-1.5 text-[11px] leading-snug text-[var(--s-dark)]">Abrimos sim, das 7h às 13h. Quer reservar uma fornada?</p>
      <span className="self-end text-[9px] font-medium text-[var(--color-gray-600)]">Resposta rápida</span>
    </div>
  );
}

const MOCKS: Record<string, { el: () => React.JSX.Element; alt: string }> = {
  pagina: { el: MockPagina, alt: "Ilustração: página de uma padaria fictícia no celular, com fotos e botão para chamar no WhatsApp." },
  google: { el: MockGoogle, alt: "Ilustração: perfil da padaria fictícia no Google, com fotos, horário e botões de rota, ligar e site." },
  whatsapp: { el: MockWhatsApp, alt: "Ilustração: conversa no WhatsApp Business em que a padaria fictícia responde o horário de sábado." },
};

/** Três cartões bege, cada um com a cena que responde a pergunta do cliente. */
export function CartoesLocais({ id, rotulo, titulo, itens, nota }: { id?: string; rotulo: string; titulo: string; itens: Item[]; nota: string }) {
  return (
    <section id={id} className="a-container scroll-mt-28 pb-16 md:pb-28">
      <div className="grid gap-4 md:grid-cols-12 md:gap-x-6">
        <h2 className="s-ref-rotulo md:col-span-12">{rotulo}</h2>
        <p className="s-ref-h2 md:col-span-8 lg:col-span-6">{titulo}</p>
      </div>
      <ul className="mt-8 grid gap-4 md:mt-12 lg:grid-cols-3">
        {itens.map((it) => {
          const m = it.id ? MOCKS[it.id] : undefined;
          return (
            <li key={it.titulo} id={it.id} className="flex scroll-mt-28 flex-col overflow-hidden rounded-[8px] bg-[var(--color-gray-150)] sm:max-lg:flex-row">
              {m && <div role="img" aria-label={m.alt} className="s-mock-palco sm:max-lg:w-1/2 sm:max-lg:shrink-0"><m.el /></div>}
              <div className="p-6 pt-5 sm:max-lg:self-center md:p-7 md:pt-6">
                <h3 className="a-h3">{it.titulo}</h3>
                <p className="s-ref-corpo mt-2">{it.texto}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="s-legenda-ed">{nota}</p>
    </section>
  );
}
