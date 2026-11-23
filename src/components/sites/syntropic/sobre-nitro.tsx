"use client";

import { useEffect } from "react";
import { SiteLink } from "./site-link";
import { IconeV6, type IconeNome } from "./icones-v6";
import { useRevelar } from "./servicos-nitro";
import { ligaSintropia } from "./sintropia-campo";
import { waComTexto, type SiteLinkDef } from "@/config/links";

/**
 * /sobre (19/11/2026, publicado em 19/11/2026): a aba Sobre na linguagem do site novo. Fundo próprio desta aba: a página CLARA (#F2F3F5 com
 * cartões brancos), a única clara entre as abas. A abertura é o mesmo céu com estrelas, que amanhece de cima para baixo
 * (noite → Blurple → claro): é a ideia do nome, a desordem que ganha ordem. O desenho que marca a aba são os pontos soltos
 * que se alinham numa grade conforme a pessoa rola, de "Ruído" para "Sentido".
 * Só cores da especificação v6; sem verde; ícones sempre brancos ou azuis. Sem preço, sem prazo em dias, sem citar uma
 * pessoa; o WhatsApp aparece pelo nome quando combina e pelo símbolo nas cores da marca nos botões (decisão do Henrique, 19/11/2026, que substitui a de 17/11).
 */
const conversa = (id: string, texto: string): SiteLinkDef => { const u = waComTexto(texto); return { id, label: "", original: u, local: u, kind: "externo", status: "implementada" }; };
const ctaOrcamento = conversa("sb-orcamento", "Olá! Vim pelo site da Syntropic e quero começar o site da minha empresa.");

/* ───── o campo: 7 × 7 pontos, cada um com a posição solta e a posição na grade ───── */
const N = 7;
const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const pontos = Array.from({ length: N * N }, (_, i) => ({
  x1: 12 + (i % N) * (76 / (N - 1)), y1: 12 + Math.floor(i / N) * (76 / (N - 1)),
  x0: 6 + rnd(i + 1) * 88, y0: 6 + rnd(i + 101) * 88,
  d: +(rnd(i + 201) * 0.3).toFixed(3),
  s: [6, 9, 12, 15][Math.floor(rnd(i + 301) * 4)],
  c: ["a", "b", "c"][Math.floor(rnd(i + 401) * 3)],
  sw: +((rnd(i + 501) - 0.5) * 0.7).toFixed(3),                    // curva do caminho, para um lado ou para o outro
  f1: +(0.5 + rnd(i + 601) * 0.7).toFixed(3), f2: +(0.4 + rnd(i + 701) * 0.7).toFixed(3), ph: +(rnd(i + 801) * 6.28).toFixed(3), // flutuação
  onda: (i % N) + Math.floor(i / N),                                // posição na diagonal, para a onda de brilho
}));

function CampoSintropia() {
  return (
    <div className="sb-campo" data-sintropia aria-hidden="true">
      <div className="sb-campo-area">
        {Array.from({ length: N }, (_, k) => (
          <span key={`l${k}`} className="sb-fio sb-fio-h" style={{ "--k": k, top: `${12 + k * (76 / (N - 1))}%` } as React.CSSProperties} />
        ))}
        {Array.from({ length: N }, (_, k) => (
          <span key={`c${k}`} className="sb-fio sb-fio-v" style={{ "--k": k, left: `${12 + k * (76 / (N - 1))}%` } as React.CSSProperties} />
        ))}
        {pontos.map((p, i) => (
          <i key={i} className={`sb-ponto sb-ponto-${p.c}`}
            data-x0={p.x0.toFixed(2)} data-y0={p.y0.toFixed(2)} data-x1={p.x1.toFixed(2)} data-y1={p.y1.toFixed(2)}
            data-d={p.d} data-s0={p.s} data-sw={p.sw} data-f1={p.f1} data-f2={p.f2} data-ph={p.ph}
            style={{ "--x1": p.x1.toFixed(2), "--y1": p.y1.toFixed(2), "--onda": p.onda } as React.CSSProperties} />
        ))}
      </div>
      <div className="sb-campo-barra">
        <span>Ruído</span>
        <span className="sb-campo-trilho"><b /></span>
        <span>Sentido</span>
      </div>
    </div>
  );
}

const principios: { icone: IconeNome; titulo: string; texto: string }[] = [
  { icone: "camadas", titulo: "Produto inteiro", texto: "Estratégia, marca, interface e código nascem na mesma mesa. Quem desenha sabe como vai ser construído, e quem constrói sabe por que foi desenhado assim." },
  { icone: "tijolos", titulo: "Feito para durar", texto: "Estrutura antes de enfeite. O que entregamos carrega rápido, aguenta o crescimento e continua fazendo sentido quando a moda passar." },
  { icone: "lampada", titulo: "Clareza antes de tudo", texto: "Cada escolha é explicada em linguagem simples, sem jargão. Você decide sabendo o que está decidindo, e o resultado também fala claro com quem usa." },
  { icone: "globo", titulo: "Para todo o Brasil", texto: "Atendemos a distância, com o mesmo cuidado de quem está na sala ao lado. A distância até o estúdio nunca é um problema do projeto." },
];

const combinado = [
  { titulo: "Valor e prazo antes de começar", texto: "A proposta diz o que está incluído, quanto custa e quando fica pronto." },
  { titulo: "Aprovação em cada etapa", texto: "Nada avança sem você ver e concordar." },
  { titulo: "Uma equipe que conhece o seu projeto", texto: "Do primeiro contato à entrega, você sabe com quem falar." },
  { titulo: "Conversa também depois", texto: "A entrega não encerra a relação. Se algo precisar de ajuste, o caminho é conhecido." },
];

const fatos: { icone: IconeNome; rotulo: string; texto: string }[] = [
  { icone: "globo", rotulo: "Atendimento", texto: "Todo o Brasil, a distância" },
  { icone: "contato", rotulo: "Idiomas", texto: "Português, inglês e espanhol" },
  { icone: "relogio", rotulo: "Agenda", texto: "Recebendo novos projetos" },
];

export function SobreNitro() {
  useRevelar();
  useEffect(() => ligaSintropia(), []);
  return (
    <div className="sn-pagina sb-pagina">
      {/* 1. abertura: o céu que amanhece */}
      <section className="sn-topo" aria-labelledby="sb-titulo">
        <span className="sn-brilho a" aria-hidden="true" /><span className="sn-brilho b" aria-hidden="true" /><span className="sn-brilho c" aria-hidden="true" />
        <div className="a-container sn-topo-dentro">
          <p className="sn-rotulo" data-revela>Sobre</p>
          <h1 id="sb-titulo" className="sn-h1" data-revela>Damos ordem ao que é complexo.</h1>
          <p className="sn-apoio" data-revela>A Syntropic Studio é uma startup brasileira de tecnologia e inovação. Entramos onde o negócio cresceu mais rápido do que a forma de apresentá-lo e de operá-lo.</p>
          <div className="sn-acoes" data-revela>
            <SiteLink to={ctaOrcamento} className="sn-botao sn-botao-branco"><IconeV6 nome="whatsapp" className="sn-botao-ic" />Falar com o estúdio</SiteLink>
          </div>
        </div>
      </section>

      {/* 2. por que esse nome */}
      <section className="sn-secao sb-secao-nome" aria-labelledby="sb-nome">
        <div className="a-container">
          <article className="sb-nome" data-revela>
            <div className="sb-nome-texto">
              <p className="sn-rotulo">Por que esse nome</p>
              <h2 id="sb-nome" className="sn-titulo">Sintropia é a tendência de um sistema a se organizar.</h2>
              <p className="sn-texto">Deixadas sozinhas, as coisas caminham para a desordem. Sintropia é o movimento contrário: intenção e energia colocadas para que um sistema ganhe forma. É o nosso critério em cada decisão: menos ruído, mais sentido, com tecnologia a serviço das pessoas.</p>
            </div>
            <CampoSintropia />
          </article>
        </div>
      </section>

      {/* 3. como pensamos */}
      <section className="sn-secao sb-secao-principios" aria-labelledby="sb-principios">
        <div className="a-container">
          <div className="sn-cabeca" data-revela>
            <p className="sn-rotulo">Como pensamos</p>
            <h2 id="sb-principios" className="sn-titulo">Quatro convicções em cada projeto.</h2>
            <p className="sn-apoio-2">Elas aparecem do primeiro esboço à entrega.</p>
          </div>
          <ul className="sb-principios">
            {principios.map((p, i) => (
              <li key={p.titulo} data-revela style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="sb-ic"><IconeV6 nome={p.icone} className="sb-ic-svg" /></span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. o combinado */}
      <section className="sn-secao sb-secao-combinado" aria-labelledby="sb-combinado">
        <div className="a-container sb-combinado-grade">
          <div data-revela>
            <p className="sn-rotulo">O combinado</p>
            <h2 id="sb-combinado" className="sn-titulo">O que você pode esperar do estúdio.</h2>
          </div>
          <ol className="sb-combinado" data-revela>
            {combinado.map((c) => (
              <li key={c.titulo}>
                <span className="sb-check"><IconeV6 nome="revisao" className="sb-check-svg" /></span>
                <div><strong>{c.titulo}</strong><p>{c.texto}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. o estúdio */}
      <section className="sn-secao sb-secao-estudio" aria-labelledby="sb-estudio">
        <div className="a-container">
          <div className="sn-cabeca sn-centro" data-revela>
            <p className="sn-rotulo">O estúdio</p>
            <h2 id="sb-estudio" className="sn-titulo">Uma equipe pronta para o seu projeto.</h2>
          </div>
          <dl className="sb-fatos">
            {fatos.map((f, i) => (
              <div key={f.rotulo} data-revela style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="sb-ic"><IconeV6 nome={f.icone} className="sb-ic-svg" /></span>
                <dt>{f.rotulo}</dt>
                <dd>{f.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 6. chamada final */}
      <section className="sn-secao sn-secao-fim" aria-labelledby="sb-fim">
        <div className="a-container">
          <div className="sn-fim" data-revela>
            <p className="sn-rotulo">Começar</p>
            <h2 id="sb-fim" className="sn-fim-titulo">Quer ver o que dá para melhorar na sua empresa?</h2>
            <p className="sn-fim-apoio">Uma conversa curta, sem compromisso, para entender o momento do seu negócio.</p>
            <SiteLink to={ctaOrcamento} className="sn-botao sn-botao-branco sn-botao-g"><IconeV6 nome="whatsapp" className="sn-botao-ic" />Começar pelo WhatsApp</SiteLink>
          </div>
        </div>
      </section>
    </div>
  );
}
