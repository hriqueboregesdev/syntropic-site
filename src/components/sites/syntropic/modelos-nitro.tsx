"use client";

import Image from "next/image";
import { SiteLink } from "./site-link";
import { IconeV6 } from "./icones-v6";
import { useEffect } from "react";
import { useRevelar } from "./servicos-nitro";
import { ligaPensando } from "./pensando";
import { waComTexto, type SiteLinkDef } from "@/config/links";

/**
 * /modelos (18/11/2026, publicado em 19/11/2026): aba refeita no mesmo jeito da página de Serviço (referência Discord), com a mesma paleta
 * (fundo preto, degradê Blurple → violeta → lilás). Pedido do Henrique: só o modelo Caixa Quente Smash, como está no site,
 * e a coleção com os próximos modelos "pensando" (outros ramos, na mesma linha). O modelo mantém as cores dele dentro da moldura.
 * 19/11/2026: entra o segundo modelo, a Fruvi (vitaminas em garrafa), com a mesma vitrine e um card "Disponível" na coleção.
 * O WhatsApp aparece pelo nome quando combina e pelo símbolo nas cores da marca nos botões (decisão do Henrique, 19/11/2026, que substitui a de 17/11); o botão de orçamento abre a conversa com o texto pronto.
 */
const conversa = (id: string, texto: string): SiteLinkDef => { const u = waComTexto(texto); return { id, label: "", original: u, local: u, kind: "externo", status: "implementada" }; };
const ctaOrcamento = conversa("smo-orcamento", "Olá! Vi os modelos no site e quero um site nesse estilo para a minha empresa.");
const linkVer: SiteLinkDef = { id: "smo-ver", label: "Ver o modelo", original: "#caixa-quente", local: "#caixa-quente", kind: "interno", status: "implementada" };
const demo = (id: string, label: string): SiteLinkDef => ({ id: `demo-${id}`, label, original: `/modelos-demo/${id}/`, local: `/modelos-demo/${id}/`, kind: "interno", status: "implementada" });

const MOD = "/syntropic/modelos";
type IconeModelo = Parameters<typeof IconeV6>[0]["nome"];
interface ModeloVitrine { id: string; nome: string; tipo: string; icone: IconeModelo; texto: string; destaques: string[]; altComputador: string; altCelular: string }
const modelosVitrine: ModeloVitrine[] = [
  {
    id: "caixa-quente", nome: "Caixa Quente Smash", tipo: "Hamburgueria e delivery", icone: "hamburguer",
    texto: "O smash no centro da tela, céu aberto e letras condensadas em azul. Quem chega sente a fome e encontra o pedido na hora. No celular, o site ganha um desenho próprio, pensado para o polegar.",
    destaques: ["Pedido em destaque, sempre à vista", "Desenho próprio para o celular", "Tipografia e cores com cara de marca"],
    altComputador: "Abertura do site da Caixa Quente Smash no computador: o smash numa caixa azul, céu aberto e os títulos Smash feito na chapa e Chega quente na sua porta.",
    altCelular: "O mesmo site no celular, com desenho próprio para a tela pequena.",
  },
  {
    /* marca, sabores e contato fictícios; o pedido de demonstração chega no WhatsApp do estúdio marcado como demonstração */
    id: "fruvi", nome: "Fruvi", tipo: "Vitaminas e sucos em garrafa", icone: "broto",
    texto: "Quatro sabores numa vitrine que troca a cor da página inteira. A garrafa, as frutas e o nome do sabor entram em camadas, e o pedido sai pronto no WhatsApp com o sabor escolhido.",
    destaques: ["Uma cor e um clima para cada sabor", "Rótulo da embalagem em português", "Pedido no WhatsApp já com o sabor"],
    altComputador: "Abertura do site da Fruvi no computador: a garrafa da vitamina Silvestre entre amoras, mirtilos e framboesas, com o nome do sabor em letras gigantes sobre fundo lilás.",
    altCelular: "O mesmo site no celular, com as abas dos quatro sabores no topo e a garrafa no centro.",
  },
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

      {/* 2. os modelos, cada um no seu palco */}
      {modelosVitrine.map((m) => (
      <section key={m.id} id={m.id} className="sn-secao smo-secao-modelo" aria-labelledby={`smo-modelo-${m.id}`}>
        <div className="a-container">
          <article className="smo-palco" data-revela>
            <div className="smo-midia">
              <span className="smo-brilho" aria-hidden="true" />
              <div className="smo-note">
                <div className="smo-note-tela">
                  <Image src={`${MOD}/${m.id}-capa-1280.jpg`} alt={m.altComputador} width={1280} height={800}  sizes="(max-width: 900px) 92vw, 760px" />
                </div>
                <div className="smo-note-base" />
              </div>
              <div className="smo-cel">
                <span className="smo-cel-ilha" aria-hidden="true" />
                <div className="smo-cel-tela">
                  <Image src={`${MOD}/${m.id}-celular-tela-480.jpg`} alt={m.altCelular} width={480} height={1039}  sizes="(max-width: 560px) 34vw, 220px" />
                </div>
              </div>
            </div>
            <div className="smo-texto">
              <span className="sn-papel"><IconeV6 nome={m.icone} className="sn-papel-ic" />{m.tipo}</span>
              <h2 id={`smo-modelo-${m.id}`} className="smo-nome">{m.nome}</h2>
              <p className="sn-texto">{m.texto}</p>
              <ul className="smo-lista">
                {m.destaques.map((d) => (<li key={d}><IconeV6 nome="revisao" className="smo-lista-ic" />{d}</li>))}
              </ul>
              <div className="smo-acoes">
                <SiteLink to={demo(m.id, m.nome)} className="sn-botao sn-botao-branco"><IconeV6 nome="modelos" className="sn-botao-ic" />Abrir o modelo</SiteLink>
              </div>
              <p className="smo-nota">Empresa fictícia, criada pela Syntropic para mostrar o estilo.</p>
            </div>
          </article>

        </div>
      </section>
      ))}

      {/* 3. a coleção: os modelos prontos e os próximos modelos "pensando" (sem nome de ramo, para não prometer o que não existe) */}
      <section className="sn-secao smo-secao-colecao" aria-labelledby="smo-colecao">
        <div className="a-container">
          <div className="sn-cabeca" data-revela>
            <p className="sn-rotulo">A coleção</p>
            <h2 id="smo-colecao" className="sn-titulo">Uma coleção que está só começando.</h2>
            <p className="sn-apoio-2">A Caixa Quente e a Fruvi são os primeiros. Os próximos modelos, para outros ramos e na mesma linha, já estão sendo desenhados.</p>
          </div>
          <ul className="smo-colecao">
            {modelosVitrine.map((m, i) => (
            <li key={m.id} className="smo-item smo-item-pronto" data-revela style={i ? { transitionDelay: `${i * 80}ms` } : undefined}>
              <SiteLink to={demo(m.id, m.nome)} className="smo-item-link">
                <span className="smo-item-capa"><Image src={`${MOD}/${m.id}-capa-1280.jpg`} alt="" width={1280} height={800} sizes="(max-width: 560px) 92vw, 300px" /></span>
                <span className="smo-item-corpo">
                  <span className="smo-selo smo-selo-pronto">Disponível</span>
                  <strong>{m.nome}</strong>
                  <span className="smo-item-tipo">{m.tipo}</span>
                </span>
              </SiteLink>
            </li>
            ))}
            {(["gangorra", "onda"] as const).map((v, i) => (
              <li key={v} className="smo-item smo-item-breve" data-pensa={v} data-revela style={{ transitionDelay: `${(i + modelosVitrine.length) * 80}ms` }}>
                <span className="smo-item-capa" aria-hidden="true">
                  <span className={`smo-dots smo-dots-${v}`}><i /><i /><i /></span>
                </span>
                <span className="smo-item-corpo">
                  <span className="smo-selo">Em breve</span>
                  <strong>Próximo modelo</strong>
                  <span className="smo-pensa" data-pensa-frase aria-hidden="true">{["Desenhando a abertura…", "Testando no celular…"][i]}</span>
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
            <p className="sn-rotulo">Começar</p>
            <h2 id="smo-fim" className="sn-fim-titulo">Quer um site nesse nível para a sua empresa?</h2>
            <p className="sn-fim-apoio">Conte o que você faz. Desenhamos um site com a cara da sua marca e mandamos uma proposta com o que entra, o prazo e o valor, antes de começar.</p>
            <SiteLink to={ctaOrcamento} className="sn-botao sn-botao-branco sn-botao-g"><IconeV6 nome="whatsapp" className="sn-botao-ic" />Começar pelo WhatsApp</SiteLink>
          </div>
        </div>
      </section>
    </div>
  );
}
