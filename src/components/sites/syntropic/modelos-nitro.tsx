"use client";

import Image from "next/image";
import { SiteLink } from "./site-link";
import { IconeV6 } from "./icones-v6";
import { useEffect } from "react";
import { useRevelar } from "./servicos-nitro";
import { ligaPensando } from "./pensando";
import { waComTexto, type SiteLinkDef } from "@/config/links";

/**
 * /modelos (teste 18/11/2026): aba refeita no mesmo jeito da página de Serviço (referência Discord), com a mesma paleta
 * (fundo preto, degradê Blurple → violeta → lilás). Pedido do Henrique: só o modelo Caixa Quente Smash, como está no site,
 * e a coleção com os próximos modelos "pensando" (outros ramos, na mesma linha). O modelo mantém as cores dele dentro da moldura.
 * O WhatsApp aparece pelo nome quando combina e pelo símbolo nas cores da marca nos botões (decisão do Henrique, 19/11/2026, que substitui a de 17/11); o botão de orçamento abre a conversa com o texto pronto.
 */
const conversa = (id: string, texto: string): SiteLinkDef => { const u = waComTexto(texto); return { id, label: "", original: u, local: u, kind: "externo", status: "implementada" }; };
const ctaOrcamento = conversa("smo-orcamento", "Olá! Vi o modelo da Caixa Quente no site e quero um site nesse estilo para a minha empresa.");
const linkModelo: SiteLinkDef = { id: "demo-caixa-quente", label: "Caixa Quente Smash", original: "/modelos-demo/caixa-quente/", local: "/modelos-demo/caixa-quente/", kind: "interno", status: "implementada" };
const linkVer: SiteLinkDef = { id: "smo-ver", label: "Ver o modelo", original: "#caixa-quente", local: "#caixa-quente", kind: "interno", status: "implementada" };

const MOD = "/syntropic/modelos";
const destaques = [
  "Pedido em destaque, sempre à vista",
  "Desenho próprio para o celular",
  "Tipografia e cores com cara de marca",
];

export function ModelosNitro() {
  useRevelar();
  useEffect(() => ligaPensando(), []);
  return (
    <div className="sn-pagina smo-pagina">
      {/* 1. abertura */}
      <section className="sn-topo" aria-labelledby="smo-titulo">
        <span className="sn-brilho a" aria-hidden="true" /><span className="sn-brilho b" aria-hidden="true" /><span className="sn-brilho c" aria-hidden="true" />
        <div className="a-container sn-topo-dentro">
          <p className="sn-rotulo" data-revela>Modelos</p>
          <h1 id="smo-titulo" className="sn-h1" data-revela>Veja até onde o site da sua empresa pode ir.</h1>
          <p className="sn-apoio" data-revela>Modelos criados pelo nosso estúdio para empresas fictícias, com o mesmo cuidado que levamos a cada projeto de verdade.</p>
          <div className="sn-acoes" data-revela>
            <SiteLink to={linkVer} className="sn-botao sn-botao-blurple"><IconeV6 nome="modelos" className="sn-botao-ic sn-ic-branco" />Ver o modelo</SiteLink>
          </div>
        </div>
      </section>

      {/* 2. o modelo */}
      <section id="caixa-quente" className="sn-secao smo-secao-modelo" aria-labelledby="smo-modelo">
        <div className="a-container">
          <article className="smo-palco" data-revela>
            <div className="smo-midia">
              <span className="smo-brilho" aria-hidden="true" />
              <div className="smo-note">
                <div className="smo-note-tela">
                  <Image src={`${MOD}/caixa-quente-capa-1280.jpg`} alt="Abertura do site da Caixa Quente Smash no computador: o smash numa caixa azul, céu aberto e os títulos Smash feito na chapa e Chega quente na sua porta." width={1280} height={800}  sizes="(max-width: 900px) 92vw, 760px" />
                </div>
                <div className="smo-note-base" />
              </div>
              <div className="smo-cel">
                <span className="smo-cel-ilha" aria-hidden="true" />
                <div className="smo-cel-tela">
                  <Image src={`${MOD}/caixa-quente-celular-tela-480.jpg`} alt="O mesmo site no celular, com desenho próprio para a tela pequena." width={480} height={1039}  sizes="(max-width: 560px) 34vw, 220px" />
                </div>
              </div>
            </div>
            <div className="smo-texto">
              <span className="sn-papel"><IconeV6 nome="hamburguer" className="sn-papel-ic" />Hamburgueria e delivery</span>
              <h2 id="smo-modelo" className="smo-nome">Caixa Quente Smash</h2>
              <p className="sn-texto">O smash no centro da tela, céu aberto e letras condensadas em azul. Quem chega sente a fome e encontra o pedido na hora. No celular, o site ganha um desenho próprio, pensado para o polegar.</p>
              <ul className="smo-lista">
                {destaques.map((d) => (<li key={d}><IconeV6 nome="revisao" className="smo-lista-ic" />{d}</li>))}
              </ul>
              <div className="smo-acoes">
                <SiteLink to={linkModelo} className="sn-botao sn-botao-branco"><IconeV6 nome="modelos" className="sn-botao-ic" />Abrir o modelo</SiteLink>
              </div>
              <p className="smo-nota">Empresa fictícia, criada pela Syntropic para mostrar o estilo.</p>
            </div>
          </article>

        </div>
      </section>

      {/* 3. a coleção: a Caixa Quente e os próximos modelos "pensando" (sem nome de ramo, para não prometer o que não existe) */}
      <section className="sn-secao smo-secao-colecao" aria-labelledby="smo-colecao">
        <div className="a-container">
          <div className="sn-cabeca" data-revela>
            <p className="sn-rotulo">A coleção</p>
            <h2 id="smo-colecao" className="sn-titulo">Uma coleção que está só começando.</h2>
            <p className="sn-apoio-2">A Caixa Quente é o primeiro. Os próximos modelos, para outros ramos e na mesma linha, já estão sendo desenhados.</p>
          </div>
          <ul className="smo-colecao">
            <li className="smo-item smo-item-pronto" data-revela>
              <SiteLink to={linkModelo} className="smo-item-link">
                <span className="smo-item-capa"><Image src={`${MOD}/caixa-quente-capa-1280.jpg`} alt="" width={1280} height={800} sizes="(max-width: 560px) 92vw, 300px" /></span>
                <span className="smo-item-corpo">
                  <span className="smo-selo smo-selo-pronto">Disponível</span>
                  <strong>Caixa Quente Smash</strong>
                  <span className="smo-item-tipo">Hamburgueria e delivery</span>
                </span>
              </SiteLink>
            </li>
            {(["luz", "gangorra", "onda"] as const).map((v, i) => (
              <li key={v} className="smo-item smo-item-breve" data-pensa={v} data-revela style={{ transitionDelay: `${(i + 1) * 80}ms` }}>
                <span className="smo-item-capa" aria-hidden="true">
                  <span className={`smo-dots smo-dots-${v}`}><i /><i /><i /></span>
                </span>
                <span className="smo-item-corpo">
                  <span className="smo-selo">Em breve</span>
                  <strong>Próximo modelo</strong>
                  <span className="smo-pensa" data-pensa-frase aria-hidden="true">{["Escolhendo as cores…", "Desenhando a abertura…", "Testando no celular…"][i]}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. chamada final */}
      <section className="sn-secao sn-secao-fim" aria-labelledby="smo-fim">
        <div className="a-container">
          <div className="sn-fim" data-revela>
            <p className="sn-rotulo">Orçamento</p>
            <h2 id="smo-fim" className="sn-fim-titulo">Quer um site nesse nível para a sua empresa?</h2>
            <p className="sn-fim-apoio">Conte o que você faz. Desenhamos um site com a cara da sua marca e mandamos uma proposta com o que entra, o prazo e o valor, antes de começar.</p>
            <SiteLink to={ctaOrcamento} className="sn-botao sn-botao-branco sn-botao-g"><IconeV6 nome="whatsapp" className="sn-botao-ic" />Pedir orçamento</SiteLink>
          </div>
        </div>
      </section>
    </div>
  );
}
