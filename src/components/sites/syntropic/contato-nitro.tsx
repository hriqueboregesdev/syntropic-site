"use client";

import { useEffect } from "react";
import { SiteLink } from "./site-link";
import { IconeV6, type IconeNome } from "./icones-v6";
import { Instagram, TikTok } from "./icons";
import { useRevelar } from "./servicos-nitro";
import { ligaMensagem, textoDaMensagem } from "./mensagem";
import { WHATSAPP, linkEmail, linkInstagram, linkTiktok, waComTexto, type SiteLinkDef } from "@/config/links";

/**
 * /contato (19/11/2026, publicado em 19/11/2026): a aba Contato na linguagem do site novo. A página é a própria conversa: no centro, um painel
 * em que a pessoa monta a mensagem clicando em opções, vê o texto pronto num balão e abre a conversa com ele.
 * Fundo próprio desta aba: quase preto (#111214) com uma luz Blurple atrás do painel, como um holofote: a única coisa acesa
 * é a conversa. Só cores da especificação v6; sem verde; ícones sempre brancos ou azuis.
 * Sem preço, sem prazo em dias e sem citar uma pessoa. O canal principal aparece como WhatsApp, com o símbolo nas cores da
 * marca (pedido do Henrique, 19/11/2026).
 */
const BASE_CONVERSA = waComTexto("").replace(/\?text=$/, "");
const linkWhats: SiteLinkDef = { id: "ct-whatsapp", label: "WhatsApp", original: waComTexto(textoDaMensagem()), local: waComTexto(textoDaMensagem()), kind: "externo", status: "implementada" };

const precisa = [
  { v: "site-novo", t: "Site novo" },
  { v: "melhorar", t: "Melhorar o site atual" },
  { v: "google", t: "Aparecer no Google" },
  { v: "whatsapp", t: "WhatsApp Business" },
  { v: "outra", t: "Outra coisa" },
];
const ramos = [
  { v: "alimentacao", t: "Alimentação" },
  { v: "saude", t: "Saúde" },
  { v: "beleza", t: "Beleza" },
  { v: "servicos", t: "Serviços" },
  { v: "comercio", t: "Comércio" },
  { v: "outro", t: "Outro" },
];

type Canal = { nome: string; texto: string; link: SiteLinkDef; icone: IconeNome | "instagram" | "tiktok" };
const canais: Canal[] = [
  { nome: "WhatsApp", texto: WHATSAPP, link: linkWhats, icone: "whatsapp" },
  { nome: "E-mail", texto: "contato@syntropicstudio.com.br", link: linkEmail, icone: "envelope" },
  { nome: "Instagram", texto: "@syntropicstudio", link: linkInstagram, icone: "instagram" },
  { nome: "TikTok", texto: "@syntropic.studio", link: linkTiktok, icone: "tiktok" },
];
const IconeCanal = ({ nome }: { nome: Canal["icone"] }) =>
  nome === "instagram" ? <Instagram className="ct-ic-svg" /> : nome === "tiktok" ? <TikTok className="ct-ic-svg" /> : <IconeV6 nome={nome} className="ct-ic-svg" />;

const dicas: { icone: IconeNome; texto: string }[] = [
  { icone: "loja", texto: "O que a sua empresa faz e para quem" },
  { icone: "aviso", texto: "O que está travando hoje" },
  { icone: "rota", texto: "Onde você gostaria de chegar" },
];
const fatos: { icone: IconeNome; rotulo: string; texto: string }[] = [
  { icone: "globo", rotulo: "Atendimento", texto: "Todo o Brasil, a distância" },
  { icone: "contato", rotulo: "Idiomas", texto: "Português, inglês e espanhol" },
  { icone: "relogio", rotulo: "Agenda", texto: "Recebendo novos projetos" },
];

export function ContatoNitro() {
  useRevelar();
  useEffect(() => ligaMensagem(), []);
  const inicial = textoDaMensagem();
  return (
    <div className="sn-pagina ct-pagina">
      {/* 1. abertura */}
      <section className="sn-topo" aria-labelledby="ct-titulo">
        <span className="sn-brilho a" aria-hidden="true" /><span className="sn-brilho b" aria-hidden="true" /><span className="sn-brilho c" aria-hidden="true" />
        <div className="a-container sn-topo-dentro">
          <p className="sn-rotulo" data-revela>Contato</p>
          <h1 id="ct-titulo" className="sn-h1" data-revela>Vamos conversar sobre a sua empresa.</h1>
          <p className="sn-apoio" data-revela>Conte o que você precisa. Respondemos com clareza, sem formulário e sem compromisso.</p>
        </div>
      </section>

      {/* 2. a conversa: monte a sua mensagem */}
      <section className="ct-secao-painel" aria-labelledby="ct-monte">
        <div className="a-container">
          <div className="ct-painel" data-mensagem data-revela>
            <div className="ct-escolhas">
              <h2 id="ct-monte" className="ct-painel-titulo">Monte a sua mensagem</h2>
              <fieldset className="ct-grupo">
                <legend><span>1</span>O que você precisa?</legend>
                <div className="ct-chips">
                  {precisa.map((o) => (
                    <label key={o.v} className="ct-chip"><input type="radio" name="precisa" value={o.v} /><span>{o.t}</span></label>
                  ))}
                </div>
              </fieldset>
              <fieldset className="ct-grupo">
                <legend><span>2</span>Qual o seu ramo?</legend>
                <div className="ct-chips">
                  {ramos.map((o) => (
                    <label key={o.v} className="ct-chip"><input type="radio" name="ramo" value={o.v} /><span>{o.t}</span></label>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="ct-conversa">
              <div className="ct-conversa-topo">
                <span className="ct-avatar"><IconeV6 nome="whatsapp" className="ct-avatar-ic" /></span>
                <div><strong>Syntropic Studio</strong><span>WhatsApp</span></div>
              </div>
              <div className="ct-conversa-corpo">
                <div className="ct-balao" data-mensagem-balao aria-live="polite">
                  <span className="ct-balao-texto" data-mensagem-texto>{inicial}</span>
                  <span className="ct-digitando" aria-hidden="true"><i /><i /><i /></span>
                </div>
              </div>
              <a className="sn-botao sn-botao-branco ct-enviar" href={waComTexto(inicial)} data-mensagem-link data-base={BASE_CONVERSA} target="_blank" rel="noopener noreferrer">
                <IconeV6 nome="whatsapp" className="sn-botao-ic" />Enviar no WhatsApp
              </a>
              <p className="ct-nota">Abre o WhatsApp com o texto pronto. Você pode mudar o que quiser antes de enviar.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. outros canais */}
      <section className="sn-secao ct-secao-canais" aria-labelledby="ct-canais">
        <div className="a-container">
          <div className="sn-cabeca" data-revela>
            <p className="sn-rotulo">Canais</p>
            <h2 id="ct-canais" className="sn-titulo">Prefere outro caminho?</h2>
          </div>
          <ul className="ct-canais">
            {canais.map((c, i) => (
              <li key={c.nome} data-revela style={{ transitionDelay: `${i * 70}ms` }}>
                <SiteLink to={c.link} className="ct-canal">
                  <span className="ct-ic"><IconeCanal nome={c.icone} /></span>
                  <span className="ct-canal-nome">{c.nome}</span>
                  <span className="ct-canal-texto">{c.texto}</span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. para a conversa render + o estúdio */}
      <section className="sn-secao ct-secao-extra" aria-label="Antes de conversar">
        <div className="a-container ct-extra">
          <div className="ct-bloco" data-revela>
            <p className="sn-rotulo">Para a conversa render</p>
            <h2 className="ct-bloco-titulo">Vale contar</h2>
            <ul className="ct-lista">
              {dicas.map((d) => (<li key={d.texto}><span className="ct-ic"><IconeV6 nome={d.icone} className="ct-ic-svg" /></span>{d.texto}</li>))}
            </ul>
          </div>
          <div className="ct-bloco" data-revela>
            <p className="sn-rotulo">O estúdio</p>
            <h2 className="ct-bloco-titulo">Onde e como atendemos</h2>
            <dl className="ct-fatos">
              {fatos.map((f) => (<div key={f.rotulo}><span className="ct-ic"><IconeV6 nome={f.icone} className="ct-ic-svg" /></span><dt>{f.rotulo}</dt><dd>{f.texto}</dd></div>))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
