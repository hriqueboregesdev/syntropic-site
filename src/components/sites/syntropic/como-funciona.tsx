"use client";

import { SiteLink } from "./site-link";
import { IconeV6, type IconeNome } from "./icones-v6";
import { DesenhoGoogle, DesenhoSite, useRevelar } from "./servicos-nitro";
import { waComTexto, type SiteLinkDef } from "@/config/links";
import { FaqLd } from "./faq-ld";

/**
 * /como-trabalhamos (18/11/2026, publicado em 19/11/2026, refeito): "Como funciona" na mesma linguagem do site novo. Mesmas peças das páginas
 * aprovadas (abertura com céu em degradê e estrelas, vitrines em painel Blurple com desenhos, ícones da marca, cartões de
 * vidro, perguntas e chamada final). Fundo próprio desta aba (18/11/2026): a página inteira em Blurple vivo, o inverso das
 * outras (escuras com céu), com painéis claros e chamada final branca. Só cores da especificação v6; sem verde; ícones
 * sempre brancos ou azuis (regras do Henrique).
 * Sem prazo em dias, sem preço e sem citar uma pessoa; o WhatsApp aparece pelo nome quando combina e pelo símbolo nas cores da marca nos botões (decisão do Henrique, 19/11/2026, que substitui a de 17/11).
 */
const conversa = (id: string, texto: string): SiteLinkDef => { const u = waComTexto(texto); return { id, label: "", original: u, local: u, kind: "externo", status: "implementada" }; };
const ctaOrcamento = conversa("cf-orcamento", "Olá! Vim pelo site da Syntropic e quero começar o site da minha empresa.");

/* ───── desenhos desta página, no mesmo traço plano das vitrines de Serviço ───── */

/** Conversa: o pedido do cliente, a nossa pergunta e a proposta que sai dali */
function DesenhoConversa() {
  return (
    <div className="sn-desenho cf-d cf-d-conversa" aria-hidden="true">
      <div className="cf-bolha cf-bolha-cli">Quero um site para a minha loja.</div>
      <div className="cf-bolha cf-bolha-nos">Conta pra gente: o que vocês vendem e para quem?</div>
      <div className="cf-cartao cf-proposta">
        <span className="cf-cartao-topo"><IconeV6 nome="documento" className="cf-cartao-ic" />Proposta</span>
        {["O que entra", "Prazo", "Valor"].map((t) => (<span key={t} className="cf-linha"><IconeV6 nome="revisao" className="cf-ok" />{t}</span>))}
      </div>
    </div>
  );
}

/** Briefing: um questionário curto, com cada informação no seu campo */
function DesenhoBriefing() {
  return (
    <div className="sn-desenho cf-d cf-d-briefing" aria-hidden="true">
      <div className="cf-cartao cf-form">
        <span className="cf-cartao-topo"><IconeV6 nome="como-funciona" className="cf-cartao-ic" />Briefing</span>
        {["Serviços", "Horários", "Contatos"].map((t, i) => (
          <span key={t} className="cf-campo"><em>{t}</em><b style={{ width: `${[72, 54, 64][i]}%` }} /><IconeV6 nome="revisao" className="cf-ok" /></span>
        ))}
        <span className="cf-campo cf-campo-fotos"><em>Fotos</em><span className="cf-fotos"><i /><i /><i /></span><IconeV6 nome="revisao" className="cf-ok" /></span>
      </div>
    </div>
  );
}

/** Revisão: a página com as marcações do que mudar */
function DesenhoRevisao() {
  return (
    <div className="sn-desenho cf-d cf-d-revisao" aria-hidden="true">
      <div className="cf-pagina-mock">
        <div className="sn-d-topo"><i /><span /><span /><span /></div>
        <div className="sn-d-hero"><b /><b className="curta" /><em /></div>
        <div className="sn-d-grade"><span /><span /><span /></div>
      </div>
      <span className="cf-pino cf-pino-1"><IconeV6 nome="revisao" className="cf-pino-ic" /></span>
      <span className="cf-nota cf-nota-1">Trocar a foto do topo</span>
      <span className="cf-pino cf-pino-2"><IconeV6 nome="revisao" className="cf-pino-ic" /></span>
      <span className="cf-nota cf-nota-2">Incluir o sábado</span>
    </div>
  );
}

const etapas: { icone: IconeNome; nome: string; titulo: string; texto: string; voce: string; nos: string; desenho: () => React.ReactElement }[] = [
  { icone: "whatsapp", nome: "Conversa", titulo: "Tudo começa entendendo a sua empresa.", texto: "Você conta o que faz, para quem e o que precisa. Respondemos com uma proposta clara: o que entra no projeto, o prazo e o valor.", voce: "Conta o que a empresa faz", nos: "Mandamos a proposta", desenho: DesenhoConversa },
  { icone: "documento", nome: "Briefing", titulo: "O que estava espalhado ganha ordem.", texto: "Um questionário curto, que dá para responder pelo celular, reúne serviços, horários, contatos e fotos. Cada informação ganha o seu lugar.", voce: "Responde e envia as fotos", nos: "Organizamos tudo", desenho: DesenhoBriefing },
  { icone: "servico", nome: "Criação", titulo: "Desenhamos o site com a cara da sua marca.", texto: "O que o cliente precisa ver primeiro vem primeiro. Escrevemos os textos, montamos as páginas e deixamos tudo pronto para o celular.", voce: "Acompanha", nos: "Desenhamos e escrevemos", desenho: DesenhoSite },
  { icone: "revisao", nome: "Revisão", titulo: "Você vê antes de todo mundo.", texto: "Você abre o site, marca o que quer mudar e nós ajustamos. Só seguimos quando estiver do jeito combinado.", voce: "Marca o que mudar", nos: "Ajustamos e mostramos", desenho: DesenhoRevisao },
  { icone: "publicar", nome: "No ar", titulo: "Pronto para quem procura encontrar você.", texto: "Publicamos o site no endereço da sua empresa e ligamos ao seu perfil no Google. Quem procura acha, entende o que você faz e chama.", voce: "Recebe os clientes", nos: "Publicamos e ligamos ao Google", desenho: DesenhoGoogle },
];

const perguntas = [
  { p: "Preciso ter tudo pronto para começar?", r: "Não. Comece com o que você tem: fotos no celular, o cartão, o jeito que atende. O briefing ajuda a organizar o resto." },
  { p: "Quanto do meu tempo o projeto vai tomar?", r: "Pouco. Você conversa no começo, responde o briefing, envia as fotos e aprova na revisão. O resto fica com a gente." },
  { p: "Posso pedir mudanças?", r: "Pode. A revisão existe para isso: você marca o que quer mudar e ajustamos antes de publicar." },
  { p: "E depois que o site é publicado?", r: "Ele já está ligado ao seu perfil no Google. Se quiser, a assistência mensal cuida de hospedagem, renovações e atualizações." },
];

export function ComoFunciona() {
  useRevelar();
  return (
    <div className="sn-pagina cf-pagina">
      {/* 1. abertura */}
      <FaqLd perguntas={perguntas} />
      <section className="sn-topo" aria-labelledby="cf-titulo">
        <span className="sn-brilho a" aria-hidden="true" /><span className="sn-brilho b" aria-hidden="true" /><span className="sn-brilho c" aria-hidden="true" />
        <div className="a-container sn-topo-dentro">
          <p className="sn-rotulo" data-revela>Como funciona</p>
          <h1 id="cf-titulo" className="sn-h1" data-revela>Ordem que cresce, passo a passo.</h1>
          <p className="sn-apoio" data-revela>Você traz o que já tem. A gente organiza, desenha e publica, em cinco etapas claras, com você acompanhando cada uma.</p>
          <div className="sn-acoes" data-revela>
            <SiteLink to={ctaOrcamento} className="sn-botao sn-botao-blurple"><IconeV6 nome="whatsapp" className="sn-botao-ic" />Começar pelo WhatsApp</SiteLink>
          </div>
        </div>
      </section>

      {/* 2. as cinco etapas num relance */}
      <section className="sn-secao cf-secao-mapa" aria-label="As cinco etapas">
        <div className="a-container">
          <ol className="cf-mapa">
            {etapas.map((e, i) => (
              <li key={e.nome} data-revela style={{ transitionDelay: `${i * 70}ms` }}>
                <a href={`#etapa-${i + 1}`}>
                  <span className="sn-ramo-ic"><IconeV6 nome={e.icone} className="sn-ramo-svg" /></span>
                  <span className="cf-mapa-num">{String(i + 1).padStart(2, "0")}</span>
                  <strong>{e.nome}</strong>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. cada etapa em vitrine */}
      <section className="sn-secao cf-secao-etapas" aria-labelledby="cf-etapas">
        <div className="a-container">
          <div className="sn-cabeca sn-centro" data-revela>
            <p className="sn-rotulo">As etapas</p>
            <h2 id="cf-etapas" className="sn-titulo">Da primeira conversa ao site publicado.</h2>
          </div>
          <div className="sn-vitrines">
            {etapas.map((e, i) => (
              <article key={e.nome} id={`etapa-${i + 1}`} className={`sn-vitrine cf-vitrine cf-v${i + 1} ${i % 2 ? "inverte" : ""}`} data-revela>
                <div className="sn-vitrine-midia">{e.desenho()}</div>
                <div className="sn-vitrine-texto">
                  <span className="sn-papel"><IconeV6 nome={e.icone} className="sn-papel-ic" />Etapa {String(i + 1).padStart(2, "0")} · {e.nome}</span>
                  <h3 className="sn-vitrine-titulo">{e.titulo}</h3>
                  <p className="sn-texto">{e.texto}</p>
                  <dl className="cf-papeis">
                    <div><dt>Você</dt><dd>{e.voce}</dd></div>
                    <div><dt>Nós</dt><dd>{e.nos}</dd></div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. perguntas */}
      <section className="sn-secao" aria-labelledby="cf-faq">
        <div className="a-container sn-faq-grade">
          <div data-revela>
            <p className="sn-rotulo">Perguntas frequentes</p>
            <h2 id="cf-faq" className="sn-titulo">O que perguntam sobre o processo.</h2>
          </div>
          <div className="sn-faq">
            {perguntas.map((q) => (<details key={q.p} data-revela><summary>{q.p}<span aria-hidden="true" className="sn-mais" /></summary><p>{q.r}</p></details>))}
          </div>
        </div>
      </section>

      {/* 5. chamada final */}
      <section className="sn-secao sn-secao-fim" aria-labelledby="cf-fim">
        <div className="a-container">
          <div className="sn-fim" data-revela>
            <p className="sn-rotulo">Começar</p>
            <h2 id="cf-fim" className="sn-fim-titulo">Vamos dar o primeiro passo?</h2>
            <p className="sn-fim-apoio">Conte o que a sua empresa faz. Mandamos uma proposta clara, com o que entra, o prazo e o valor, antes de começar.</p>
            <SiteLink to={ctaOrcamento} className="sn-botao sn-botao-branco sn-botao-g"><IconeV6 nome="whatsapp" className="sn-botao-ic" />Começar pelo WhatsApp</SiteLink>
          </div>
        </div>
      </section>
    </div>
  );
}
