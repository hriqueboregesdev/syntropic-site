import Link from "next/link";
import { SiteLink } from "./site-link";
import { IconeV6 } from "./icones-v6";
import { waComTexto, type SiteLinkDef } from "@/config/links";
import type { PaginaConteudo } from "@/config/conteudo";

/**
 * Páginas de conteúdo para a busca (21/11/2026): serviços, Passos e região e o guia de preços.
 * Mesmo visual das páginas de documento (céu escuro e folha branca), com perguntas frequentes e o caminho para começar.
 * Leva os dados estruturados da página (Service, FAQPage e BreadcrumbList), só com fatos que já estão no texto.
 */
const SITE = "https://syntropicstudio.com.br";

function dadosEstruturados(p: PaginaConteudo) {
  const url = `${SITE}${p.caminho}`;
  const itens: object[] = [
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: p.perguntas.map((q) => ({ "@type": "Question", name: q.p, acceptedAnswer: { "@type": "Answer", text: q.r } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
      ...(p.caminho.startsWith("/servicos/") ? [{ "@type": "ListItem", position: 2, name: "Serviço", item: `${SITE}/servicos` }] : []),
      { "@type": "ListItem", position: p.caminho.startsWith("/servicos/") ? 3 : 2, name: p.titulo.replace(/\.$/, ""), item: url },
    ] },
  ];
  if (p.servico) {
    itens.push({
      "@context": "https://schema.org", "@type": "Service", name: p.servico.nome, description: p.descricao, url, areaServed: "BR",
      provider: { "@type": "ProfessionalService", name: "Syntropic Studio", url: SITE },
      offers: { "@type": "Offer", price: p.servico.valor, priceCurrency: "BRL", url },
    });
  }
  return itens;
}

export function ConteudoNitro({ pagina: p }: { pagina: PaginaConteudo }) {
  const id = (i: number) => `secao-${i + 1}`;
  const zap: SiteLinkDef = { id: "cn-whatsapp", label: "WhatsApp", original: waComTexto(p.mensagem), local: waComTexto(p.mensagem), kind: "externo", status: "implementada" };
  const plano = p.plano?.length ? `/briefing/preencher?servicos=${p.plano.join(",")}` : "/briefing";
  const secoes = [...p.secoes.map((s) => s.titulo), "Perguntas frequentes"];
  return (
    <div className="sn-pagina dc-pagina">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados(p)) }} />
      <section className="sn-topo dc-topo" aria-labelledby="dc-titulo">
        <span className="sn-brilho a" aria-hidden="true" /><span className="sn-brilho b" aria-hidden="true" />
        <div className="a-container sn-topo-dentro">
          <p className="sn-rotulo">{p.rotulo}</p>
          <h1 id="dc-titulo" className="sn-h1 dc-h1">{p.titulo}</h1>
          <p className="sn-apoio">{p.apoio}</p>
          {p.destaque && <p className="dc-data">{p.destaque}</p>}
          <div className="cn-acoes">
            <Link href={plano} className="sn-botao sn-botao-branco"><IconeV6 nome="documento" className="sn-botao-ic" />Montar meu plano</Link>
            <SiteLink to={zap} className="sn-botao sn-botao-branco"><IconeV6 nome="whatsapp" className="sn-botao-ic" />Conversar no WhatsApp</SiteLink>
          </div>
        </div>
      </section>

      <section className="dc-corpo" aria-label="Conteúdo">
        <div className="a-container dc-grade">
          <nav className="dc-indice" aria-label="Nesta página">
            <p className="dc-indice-rotulo">Nesta página</p>
            <ol>
              {secoes.map((t, i) => (<li key={t}><a href={`#${id(i)}`}><span>{String(i + 1).padStart(2, "0")}</span>{t}</a></li>))}
            </ol>
          </nav>
          <article className="dc-folha">
            {p.secoes.map((s, i) => (
              <section key={s.titulo} id={id(i)} className="dc-secao" aria-labelledby={`${id(i)}-t`}>
                <h2 id={`${id(i)}-t`}><span>{String(i + 1).padStart(2, "0")}</span>{s.titulo}</h2>
                {s.paragrafos?.map((t) => (<p key={t}>{t}</p>))}
                {s.lista && (
                  <ul className="cn-lista">
                    {s.lista.map((t) => (<li key={t}><IconeV6 nome="revisao" className="cn-lista-ic" />{t}</li>))}
                  </ul>
                )}
              </section>
            ))}
            <section id={id(p.secoes.length)} className="dc-secao" aria-labelledby={`${id(p.secoes.length)}-t`}>
              <h2 id={`${id(p.secoes.length)}-t`}><span>{String(p.secoes.length + 1).padStart(2, "0")}</span>Perguntas frequentes</h2>
              <div className="cn-faq">
                {p.perguntas.map((q) => (
                  <details key={q.p}>
                    <summary>{q.p}</summary>
                    <p>{q.r}</p>
                  </details>
                ))}
              </div>
            </section>
          </article>
        </div>
      </section>

      <section className="dc-duvida-secao" aria-labelledby="dc-duvida">
        <div className="a-container">
          <div className="dc-duvida">
            <div>
              <h2 id="dc-duvida" className="dc-duvida-titulo">Vamos começar?</h2>
              <p>Monte o seu plano e veja o total na hora, ou fale com a equipe. A primeira conversa é sem compromisso.</p>
            </div>
            <div className="dc-duvida-acoes">
              <Link href={plano} className="sn-botao sn-botao-branco"><IconeV6 nome="documento" className="sn-botao-ic" />Montar meu plano</Link>
              <SiteLink to={zap} className="sn-botao sn-botao-branco"><IconeV6 nome="whatsapp" className="sn-botao-ic" />WhatsApp</SiteLink>
            </div>
          </div>
        </div>
      </section>

      <nav className="dc-corpo cn-mais" aria-label="Veja também">
        <div className="a-container">
          <p className="dc-indice-rotulo">Veja também</p>
          <ul>
            {[["/servicos", "Serviço e preços"], ["/servicos/site", "Site"], ["/servicos/perfil-no-google", "Perfil no Google"], ["/servicos/whatsapp-business", "WhatsApp Business"], ["/quanto-custa-um-site", "Quanto custa um site"], ["/modelos", "Modelos"]]
              .filter(([h]) => h !== p.caminho)
              .map(([h, t]) => (<li key={h}><Link href={h}>{t}</Link></li>))}
          </ul>
        </div>
      </nav>
    </div>
  );
}
