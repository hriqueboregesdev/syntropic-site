"use client";

import { useEffect, useRef, useState } from "react";
import { ligaPensando } from "./pensando";
import { ligaPlano } from "./plano";
import { ASSISTENCIA, NOTA_PRECOS, PACOTES, SERVICOS, calculaPlano, reais, type ServicoId } from "@/config/precos";
import { SiteLink } from "./site-link";
import { IconeV6, type IconeNome } from "./icones-v6";
import { waComTexto, type SiteLinkDef } from "@/config/links";
import { FaqLd } from "./faq-ld";

/**
 * /servicos (18/11/2026, publicado em 19/11/2026): página de Serviço refeita do zero no jeito da página Nitro da Discord, com a paleta
 * escolhida pelo Henrique (opção 2): fundo preto e degradê Blurple → violeta → lilás, o rosa só como um toque no fim.
 * Estrutura aprovada: abertura, o que você recebe (3 vitrines), tudo o que vem no site, criação × assistência,
 * como funciona (curto), para quem é, perguntas e chamada final. Sem preço. O WhatsApp aparece pelo nome quando combina e pelo símbolo nas cores da marca nos botões (decisão do Henrique, 19/11/2026, que substitui a de 17/11).
 * Textos novos (18/11/2026, pedido do Henrique: nada copiado do site antigo), só com fatos decididos; desenhos únicos desta página.
 */
const conversa = (id: string, texto: string): SiteLinkDef => { const u = waComTexto(texto); return { id, label: "", original: u, local: u, kind: "externo", status: "implementada" }; };
const ctaOrcamento = conversa("sn-orcamento", "Olá! Vim pelo site da Syntropic e quero começar o site da minha empresa.");
const ctaLista = conversa("sn-lista", "Olá! Quero entrar na lista dos novos serviços da Syntropic e receber o aviso quando abrir.");

/* Em breve (19/11/2026): serviços que já funcionam em pequenos negócios lá fora, vindos do radar de tendências
   (syntropic-studio, contexto/prospeccao-passos/tendencias-ia-2026-11-13.md) e da página "Em breve" da apresentação.
   Sem data e sem valor: só anunciamos depois de testar com clientes reais. Cada cartão "pensa" com as bolinhas dos modelos. */
const emBreve: { dots: string; selo: string; titulo: string; texto: string; frases: string }[] = [
  /* decisão do Henrique (19/11/2026): este cartão pode citar o Claude, que será o atendente; ele ajuda e não substitui pessoas */
  { dots: "luz", selo: "Em piloto", titulo: "Atendimento no WhatsApp com o Claude", texto: "O Claude, a IA da Anthropic, atende seus clientes a qualquer hora: tira dúvidas com as informações do seu negócio, agenda, anota cada pedido na sua planilha e confirma na véspera. Ajuda a sua equipe, não substitui: o que precisa de gente, passa para você.", frases: "Ensinando o Claude sobre o negócio…|Marcando na agenda…|Anotando na planilha…|Testando com os primeiros clientes…" },
  { dots: "gangorra", selo: "Em preparação", titulo: "Ligação perdida vira conversa", texto: "Ninguém pôde atender? Na mesma hora o cliente recebe uma mensagem no WhatsApp para continuar dali. Depois, atendimento por voz que anota o pedido.", frases: "Ligando os pontos…|Escrevendo a primeira mensagem…|Testando as chamadas…" },
  { dots: "onda", selo: "Em preparação", titulo: "Avaliações e retorno", texto: "Depois do atendimento, um pedido de avaliação no Google. No tempo certo, o lembrete da próxima visita e uma mensagem para quem sumiu há meses.", frases: "Contando as estrelas…|Marcando os lembretes…|Chamando quem sumiu…" },
  { dots: "conta", selo: "Próxima etapa", titulo: "Pronto para a busca com IA", texto: "O Google e os assistentes de IA já comparam, recomendam e até agendam pelo cliente. Deixamos horários, preços e agenda prontos para isso, com um resumo todo mês do que dizem de você.", frases: "Lendo o que o Google diz…|Organizando os horários…|Preparando o resumo do mês…" },
  { dots: "respira", selo: "Próxima etapa", titulo: "Sinal por Pix no agendamento", texto: "Para quem sofre com falta: o cliente garante o horário com um sinal por Pix, sem sair da conversa.", frases: "Conferindo o Pix na conversa…|Desenhando o passo a passo…|Pensando na agenda…" },
];

/* preços (19/11/2026): a escolha inicial do "monte o seu plano" é o pacote Essencial; o script (plano.ts) parte do mesmo estado */
const ESCOLHA_INICIAL: ServicoId[] = ["site", "google"];
const PACOTES_DOM = JSON.stringify(PACOTES.map((p) => ({ nome: p.nome, servicos: p.servicos, valor: p.valor })));
const BASE_WHATS = waComTexto("").replace(/\?text=$/, "");

const linkProcesso: SiteLinkDef = { id: "sn-processo", label: "Ver o processo completo", original: "/como-trabalhamos", local: "/como-trabalhamos", kind: "interno", status: "implementada" };


const site: { icone: IconeNome; titulo: string; texto: string; tecnico: string }[] = [
  { icone: "paginas", titulo: "Uma página por serviço", texto: "Quem procura algo específico chega direto na explicação certa, com fotos e o próximo passo.", tecnico: "Páginas próprias por serviço, cada uma com título, descrição e endereço." },
  { icone: "celular", titulo: "Feito para o celular", texto: "É no telefone que a maioria dos clientes vai abrir o seu site. Tudo cabe na tela e funciona no toque.", tecnico: "Layout responsivo desde 320 px e áreas de toque confortáveis." },
  { icone: "raio", titulo: "Rápido de abrir", texto: "A página carrega depressa, mesmo com o sinal fraco.", tecnico: "Site estático servido por CDN, imagens otimizadas e fontes leves." },
  { icone: "antena", titulo: "Fácil de achar no Google", texto: "O Google entende o que você faz, onde atende e em que horário.", tecnico: "Títulos e descrições por página, dados estruturados, sitemap e robots." },
  { icone: "cadeado", titulo: "Protegido", texto: "O cadeado no navegador mostra ao cliente que é seguro deixar o contato.", tecnico: "HTTPS com certificado renovado automaticamente." },
  { icone: "whatsapp", titulo: "Conversa em um toque", texto: "Em qualquer página, um botão abre o WhatsApp da sua empresa, já com a mensagem escrita.", tecnico: "Link do WhatsApp com texto pronto, presente em todas as páginas." },
  { icone: "globo", titulo: "Com o nome da sua empresa", texto: "Um endereço próprio, curto e fácil de passar adiante, no cartão ou nas redes.", tecnico: "Registro do domínio e configuração do DNS." },
];

const noProjeto = [
  { titulo: "Domínio", texto: "Registro e configuração do endereço do site." },
  { titulo: "Publicação", texto: "Site no ar com certificado de segurança." },
  { titulo: "Google", texto: "Perfil da Empresa revisado e ligado ao site." },
  { titulo: "Ajustes", texto: "Duas rodadas de revisão antes de publicar." },
];
const naAssistencia = [
  { titulo: "Hospedagem", texto: "O site sempre no ar, sem você pensar em servidor." },
  { titulo: "Renovações", texto: "Domínio e certificado renovados antes de vencer." },
  { titulo: "Atualizações", texto: "Textos, fotos, horários e preços trocados quando você pedir." },
  { titulo: "Google", texto: "Perfil atualizado junto com o site." },
  { titulo: "Atendimento", texto: "Você fala direto com a equipe que cuida do seu site." },
];

const passos = ["Conversa", "Briefing", "Criação", "Revisão", "No ar"];

const ramos: { icone: IconeNome; titulo: string; exemplos: string }[] = [
  { icone: "saude", titulo: "Saúde", exemplos: "Clínicas, consultórios, dentistas, academias" },
  { icone: "tesoura", titulo: "Beleza e estética", exemplos: "Salões, barbearias, estética, manicure" },
  { icone: "hamburguer", titulo: "Alimentação", exemplos: "Restaurantes, lanchonetes, cafés, delivery" },
  { icone: "loja", titulo: "Comércio", exemplos: "Lojas e comércios de todos os tipos" },
  { icone: "ferramenta", titulo: "Serviços", exemplos: "Advocacia, contabilidade, reformas, assistência técnica" },
  { icone: "carro", titulo: "Automotivo", exemplos: "Oficinas, autopeças, lava-jatos, revendas" },
  { icone: "tijolos", titulo: "Construção e imóveis", exemplos: "Construtoras, imobiliárias, arquitetura" },
  { icone: "broto", titulo: "Agronegócio", exemplos: "Produtores, cooperativas, laticínios, revendas" },
  { icone: "mala", titulo: "Turismo e hospedagem", exemplos: "Pousadas, passeios, chalés, eventos" },
  { icone: "capelo", titulo: "Educação", exemplos: "Escolas, cursos, idiomas, reforço" },
  { icone: "fabrica", titulo: "Indústria", exemplos: "Fábricas, confecções, distribuidoras" },
  { icone: "foguete", titulo: "Startups e empresas digitais", exemplos: "Produtos, plataformas e lançamentos" },
];

const perguntas = [
  { p: "Preciso entender de tecnologia?", r: "Não. Você responde algumas perguntas pelo celular, manda as fotos e aprova. O resto fica com a gente." },
  { p: "Em quanto tempo o site fica pronto?", r: "Depende do tamanho do projeto. O prazo fica combinado na proposta, antes de começar, e você acompanha cada etapa." },
  { p: "Sou obrigado a contratar a assistência mensal?", r: "Não, ela é opcional. Com ela, hospedagem, renovações e mudanças ficam por nossa conta. Sem ela, cada ajuste recebe um orçamento antes." },
  { p: "Já tenho Instagram. Ainda preciso de site?", r: "O Instagram fala com quem já segue você. O site e o Google são o que aparece para quem ainda não conhece a sua empresa e está procurando agora." },
  { p: "Vocês colocam a minha empresa em primeiro no Google?", r: "Ninguém pode prometer posição. O que fazemos é deixar o site e o perfil completos e corretos, que é o que o Google avalia." },
  { p: "Atendem empresas de outras cidades?", r: "Sim. Começamos por Passos e região, e atendemos todo o Brasil a distância." },
];

export function useRevelar() {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-revela]")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach((e) => e.classList.add("is-in")); return; }
    document.documentElement.classList.add("v6-js");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

/* ───── desenhos desta página (únicos no site) ───── */

/** Site: notebook e celular mostrando o mesmo site, para dizer "em qualquer tela" */
export function DesenhoSite() {
  const tela = (
    <>
      <div className="sn-d-topo"><i /><span /><span /><span /></div>
      <div className="sn-d-hero"><b /><b className="curta" /><em /></div>
      <div className="sn-d-grade"><span /><span /><span /></div>
    </>
  );
  return (
    <div className="sn-desenho sn-desenho-site" aria-hidden="true">
      <div className="sn-note"><div className="sn-note-tela">{tela}</div><div className="sn-note-base" /></div>
      <div className="sn-cel"><span className="sn-cel-ilha" /><div className="sn-cel-tela">{tela}</div></div>
    </div>
  );
}

/** Google: os resultados com mapa, no formato do Google, com as cores e os ícones da Syntropic (empresas fictícias) */
export function DesenhoGoogle() {
  const outro = (n: number) => (
    <li key={n} className="sn-res">
      <div className="sn-res-txt"><span className="barra" /><span className="sn-res-nota"><b>4,{n === 2 ? "6" : "3"}</b><span className="sn-res-estrelas cinza" />({n === 2 ? "41" : "17"})</span><span className="barra curta" /></div>
      <div className="sn-res-acoes"><span><IconeV6 nome="globo" className="sn-res-ic" /></span><span><IconeV6 nome="rota" className="sn-res-ic" /></span></div>
    </li>
  );
  return (
    <div className="sn-desenho sn-desenho-busca" aria-hidden="true">
      <div className="sn-busca">
        <div className="sn-busca-campo"><IconeV6 nome="busca" className="sn-busca-lupa" /><span>loja de materiais perto de mim</span></div>
        <div className="sn-busca-mapa"><i className="um" /><i className="dois" /><i className="tres" /></div>
        <ul className="sn-busca-lista">
          <li className="sn-res sua">
            <div className="sn-res-txt">
              <strong>Sua Empresa</strong>
              <span className="sn-res-nota"><b>4,9</b><span className="sn-res-estrelas" />(128)</span>
              <span className="sn-res-linha">Loja de materiais · Passos, MG</span>
              <span className="sn-res-linha"><em>Aberto</em> · Fecha às 18:00</span>
            </div>
            <div className="sn-res-acoes"><span><IconeV6 nome="globo" className="sn-res-ic" /><small>Site</small></span><span><IconeV6 nome="rota" className="sn-res-ic" /><small>Rotas</small></span></div>
          </li>
          {outro(2)}{outro(3)}
        </ul>
      </div>
    </div>
  );
}

/** Domínio e publicação: a barra de endereço com o nome da empresa e a lista do que fica pronto */
function DesenhoNoAr() {
  return (
    <div className="sn-desenho sn-desenho-noar" aria-hidden="true">
      <div className="sn-endereco"><IconeV6 nome="cadeado" className="sn-endereco-cad" /><span>suaempresa.com.br</span></div>
      <ul className="sn-checklist">
        <li style={{ ["--n" as string]: 0 }}><i />Domínio registrado</li>
        <li style={{ ["--n" as string]: 1 }}><i />Certificado de segurança</li>
        <li style={{ ["--n" as string]: 2 }}><i />Perfil no Google ligado ao site</li>
        <li style={{ ["--n" as string]: 3 }}><i />Site publicado</li>
      </ul>
    </div>
  );
}

/* ───── abas de "Dentro do site": cada uma com uma cena animada ───── */
function Cena({ i }: { i: number }) {
  switch (i) {
    case 0: return (<div className="sn-cena sn-cena-paginas"><span className="pg a"><b /><i /><i /></span><span className="pg b"><b /><i /><i /></span><span className="pg c"><b /><i /><i /></span></div>);
    case 1: return (<div className="sn-cena sn-cena-celular"><div className="tela"><b /><i /><i className="curta" /><div className="cards"><span /><span /><span /></div></div></div>);
    case 2: return (<div className="sn-cena sn-cena-rapido"><div className="barra-end"><span className="carga" /></div><div className="conteudo"><b /><i /><i className="curta" /><em /></div></div>);
    case 3: return (<div className="sn-cena sn-cena-busca"><div className="campo"><IconeV6 nome="busca" className="lupa" /><span className="digita">dentista em Passos</span></div><div className="resultado"><strong>Sua Empresa</strong><span>Dentista · Aberto agora</span></div></div>);
    case 4: return (<div className="sn-cena sn-cena-seguro"><div className="endereco"><span className="cad"><IconeV6 nome="cadeado" className="cad-ic" /></span><span>https://suaempresa.com.br</span></div><span className="selo">Conexão segura</span></div>);
    case 5: return (<div className="sn-cena sn-cena-conversa"><div className="pagina"><b /><i /><i className="curta" /><span className="botao">Conversar</span><span className="dedo" /></div><div className="balao">Olá! Vim pelo site e quero um orçamento.</div></div>);
    default: return (<div className="sn-cena sn-cena-dominio"><div className="endereco"><span className="digita">suaempresa.com.br</span><span className="cursor" /></div><div className="cartao"><b>Sua Empresa</b><span>suaempresa.com.br</span></div></div>);
  }
}

function AbasSite() {
  const [ativa, setAtiva] = useState(0);
  const [parou, setParou] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  /* troca sozinha a cada 6 s até a pessoa escolher uma aba; parada com prefers-reduced-motion e fora da tela */
  useEffect(() => {
    if (parou || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visivel = false;
    const io = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }, { threshold: .3 });
    if (raiz.current) io.observe(raiz.current);
    const t = window.setInterval(() => { if (visivel) setAtiva((a) => (a + 1) % site.length); }, 6000);
    return () => { window.clearInterval(t); io.disconnect(); };
  }, [parou]);
  const escolhe = (i: number) => { setParou(true); setAtiva(i); };
  return (
    <div ref={raiz} className="sn-abas" data-parou={parou || undefined} data-revela data-abas>
      <div className="sn-abas-lista" role="tablist" aria-label="O que vem no site">
        {site.map((s, i) => (
          <button key={s.titulo} type="button" role="tab" id={`sn-aba-${i}`} aria-controls={`sn-painel-${i}`} aria-selected={ativa === i} tabIndex={ativa === i ? 0 : -1} className="sn-aba" onClick={() => escolhe(i)}
            onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); escolhe((i + 1) % site.length); } if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); escolhe((i - 1 + site.length) % site.length); } }}>
            <span className="sn-aba-ic"><IconeV6 nome={s.icone} className="sn-aba-svg" /></span>
            <span className="sn-aba-nome">{s.titulo}</span>
            <span className="sn-aba-tempo" aria-hidden="true" />
          </button>
        ))}
      </div>
      {site.map((s, i) => (
        <div key={s.titulo} role="tabpanel" id={`sn-painel-${i}`} aria-labelledby={`sn-aba-${i}`} hidden={ativa !== i} className="sn-painel">
          <div className="sn-painel-cena" aria-hidden="true"><Cena i={i} /></div>
          <div className="sn-painel-texto">
            <h3>{s.titulo}</h3>
            <p>{s.texto}</p>
            <p className="sn-tecnico"><span>Por dentro</span>{s.tecnico}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const vitrines: { icone: IconeNome; rotulo: string; titulo: string; texto: string; desenho: () => React.ReactElement }[] = [
  { icone: "servico", rotulo: "Site", titulo: "Um site que convence em poucos segundos.", texto: "Páginas claras para cada serviço, rápido no celular e com um botão de conversa em todas elas. Quem chega entende o que você faz e sabe como falar com você.", desenho: DesenhoSite },
  { icone: "pino", rotulo: "Google", titulo: "Seu perfil no Google, completo e em dia.", texto: "Categoria, horários, endereço, fotos e serviços revisados e ligados ao site, para a sua empresa aparecer com as informações certas na busca e no mapa.", desenho: DesenhoGoogle },
  { icone: "globo", rotulo: "Domínio e publicação", titulo: "O endereço com o seu nome, no ar e protegido.", texto: "Registramos o domínio, publicamos o site com certificado de segurança e deixamos tudo funcionando. Nenhuma parte técnica fica com você.", desenho: DesenhoNoAr },
];

/** "Monte o seu plano": na página de Serviço leva à /briefing; na /briefing, direto ao formulário. */
export function PlanoMontavel({ destino = "/briefing", rotulo = "Começar com esse plano" }: { destino?: string; rotulo?: string }) {
  useEffect(() => ligaPlano(), []);
  const inicial = calculaPlano(ESCOLHA_INICIAL);
  return (
    <div className="sn-preco" data-plano data-pacotes={PACOTES_DOM} data-revela>
      <div className="sn-preco-escolha">
        <p className="sn-preco-passo"><span>1</span>Comece por um pacote</p>
        <div className="sn-preco-pacotes">
          {PACOTES.map((p) => {
            const soma = SERVICOS.filter((s) => p.servicos.includes(s.id)).reduce((t, s) => t + s.valor, 0);
            const ativo = p.servicos.length === ESCOLHA_INICIAL.length && p.servicos.every((id) => ESCOLHA_INICIAL.includes(id));
            return (
              <button key={p.id} type="button" className="sn-preco-pacote" data-plano-preset={p.servicos.join(",")} aria-pressed={ativo}>
                <span className="sn-preco-pacote-topo"><strong>{p.nome}</strong>{p.id === "completo" && <em>Recomendado</em>}</span>
                <span className="sn-preco-pacote-valor">{reais(p.valor)}</span>
                <span className="sn-preco-pacote-frase">{p.frase}</span>
                <span className="sn-preco-pacote-eco">Economia de {reais(soma - p.valor)}</span>
              </button>
            );
          })}
        </div>

        <p className="sn-preco-passo"><span>2</span>Ou marque só o que você quer</p>
        <fieldset className="sn-preco-servicos">
          <legend className="sr-only">Serviços</legend>
          {SERVICOS.map((s) => (
            <label key={s.id} className="sn-preco-servico">
              <input type="checkbox" name="servico" value={s.id} data-valor={s.valor} data-nome={s.nome} defaultChecked={ESCOLHA_INICIAL.includes(s.id)} />
              <span className="sn-preco-caixa" aria-hidden="true" />
              <span className="sn-preco-servico-corpo">
                <span className="sn-preco-servico-topo"><strong>{s.nome}</strong><b>{reais(s.valor)}</b></span>
                <span className="sn-preco-servico-resumo">{s.resumo}</span>
                <ul>{s.inclui.map((i) => (<li key={i}>{i}</li>))}</ul>
              </span>
            </label>
          ))}
          <label className="sn-preco-servico sn-preco-mensal">
            <input type="checkbox" name="mensal" value="1" data-valor={ASSISTENCIA.valor} />
            <span className="sn-preco-caixa" aria-hidden="true" />
            <span className="sn-preco-servico-corpo">
              <span className="sn-preco-servico-topo"><strong>{ASSISTENCIA.nome}</strong><b>{reais(ASSISTENCIA.valor)}/mês</b></span>
              <span className="sn-preco-servico-resumo">Opcional. Depois que o site estiver no ar, cuidamos dele para você.</span>
              <ul>{ASSISTENCIA.inclui.map((i) => (<li key={i}>{i}</li>))}</ul>
              <span className="sn-preco-aviso" data-plano-nota-mensal hidden>A assistência acompanha o site. Marque o site para incluí-la.</span>
            </span>
          </label>
        </fieldset>
        {/* no celular o resumo fica lá embaixo: esta barra acompanha a rolagem e mostra o total enquanto a pessoa escolhe */}
        <a className="sn-preco-barra" href="#sn-plano-resumo">
          <span>Total <strong data-plano-total-barra>{reais(inicial.total)}</strong></span>
          <span className="sn-preco-barra-ver">Ver meu plano</span>
        </a>
      </div>

      <aside id="sn-plano-resumo" className="sn-preco-resumo" aria-label="Seu plano">
        <p className="sn-preco-resumo-rotulo">Seu plano</p>
        <ul className="sn-preco-itens" data-plano-itens>
          {inicial.itens.map((s) => (<li key={s.id}><span>{s.nome}</span><span>{reais(s.valor)}</span></li>))}
        </ul>
        <p className="sn-preco-vazio" data-plano-vazio hidden>Marque pelo menos um serviço.</p>
        <p className="sn-preco-economia" data-plano-pacote hidden={!inicial.pacote}>{inicial.pacote ? `Pacote ${inicial.pacote.nome}: você economiza ${reais(inicial.economia)}` : ""}</p>
        <div className="sn-preco-total">
          <span>Total</span>
          <strong data-plano-total aria-live="polite">{reais(inicial.total)}</strong>
          <small>pagamento único</small>
        </div>
        <p className="sn-preco-mes" data-plano-mensal hidden />
        <div className="sn-preco-acoes">
          <a className="sn-botao sn-botao-branco" href={`${destino}?servicos=${ESCOLHA_INICIAL.join(",")}`} data-plano-briefing data-destino={destino}>
            <IconeV6 nome="documento" className="sn-botao-ic" />{rotulo}
          </a>
          <a className="sn-botao sn-preco-whats" href={BASE_WHATS} data-plano-whats data-base={BASE_WHATS} target="_blank" rel="noopener noreferrer">
            <IconeV6 nome="whatsapp" className="sn-botao-ic" />Tirar dúvidas no WhatsApp
          </a>
        </div>
        <p className="sn-preco-nota">{NOTA_PRECOS}</p>
      </aside>
    </div>
  );
}

export function ServicosNitro() {
  useRevelar();
  useEffect(() => ligaPensando(), []);
  return (
    <div className="sn-pagina">
      {/* 1. abertura */}
      <FaqLd perguntas={perguntas} />
      <section className="sn-topo" aria-labelledby="sn-titulo">
        <span className="sn-brilho a" aria-hidden="true" /><span className="sn-brilho b" aria-hidden="true" /><span className="sn-brilho c" aria-hidden="true" />
        <div className="a-container sn-topo-dentro">
          <p className="sn-rotulo" data-revela>Serviço</p>
          <h1 id="sn-titulo" className="sn-h1" data-revela>Tudo pronto para o cliente chegar até você.</h1>
          <p className="sn-apoio" data-revela>Criamos o site, configuramos o seu perfil no Google e cuidamos do domínio e da publicação. Você responde algumas perguntas, envia as fotos e aprova.</p>
          <div className="sn-acoes" data-revela>
            <SiteLink to={ctaOrcamento} className="sn-botao sn-botao-blurple"><IconeV6 nome="whatsapp" className="sn-botao-ic sn-ic-branco" />Começar pelo WhatsApp</SiteLink>
          </div>
        </div>
      </section>

      {/* 2. o que você recebe */}
      <section className="sn-secao" aria-labelledby="sn-recebe">
        <div className="a-container">
          <div className="sn-cabeca sn-centro" data-revela>
            <p className="sn-rotulo">O que você recebe</p>
            <h2 id="sn-recebe" className="sn-titulo">O que fica pronto para a sua empresa.</h2>
          </div>
          <div className="sn-vitrines">
            {vitrines.map((v, i) => (
              <article key={v.rotulo} id={["site", "google", "dominio"][i]} className={`sn-vitrine sn-v${i + 1} ${i % 2 ? "inverte" : ""}`} data-revela>
                <div className="sn-vitrine-midia">{v.desenho()}</div>
                <div className="sn-vitrine-texto">
                  <span className="sn-papel"><IconeV6 nome={v.icone} className="sn-papel-ic" />{v.rotulo}</span>
                  <h3 className="sn-vitrine-titulo">{v.titulo}</h3>
                  <p className="sn-texto">{v.texto}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. dentro do site: abas interativas e animadas */}
      <section className="sn-secao" aria-labelledby="sn-tudo">
        <div className="a-container">
          <div className="sn-cabeca" data-revela>
            <p className="sn-rotulo">Dentro do site</p>
            <h2 id="sn-tudo" className="sn-titulo">Cada detalhe pensado para virar contato.</h2>
            <p className="sn-apoio-2">Em linguagem simples, com o detalhe técnico para quem quiser conferir.</p>
          </div>
          <AbasSite />
        </div>
      </section>

      {/* 4. criação × assistência (como o "escolha seu plano" do Nitro, sem preço) */}
      <section id="assistencia" className="sn-secao" aria-labelledby="sn-planos">
        <div className="a-container">
          <div className="sn-cabeca sn-centro" data-revela>
            <p className="sn-rotulo">Criação e assistência</p>
            <h2 id="sn-planos" className="sn-titulo">A entrega é completa. O cuidado depois é opcional.</h2>
          </div>
          <div className="sn-planos">
            <div className="sn-plano" data-revela>
              <span className="sn-plano-selo">Na criação</span>
              <h3 className="sn-plano-nome">Já vem incluído</h3>
              <ul>{noProjeto.map((c) => (<li key={c.titulo}><i aria-hidden="true" /><div><strong>{c.titulo}</strong><span>{c.texto}</span></div></li>))}</ul>
            </div>
            <div className="sn-plano sn-plano-destaque" data-revela style={{ transitionDelay: "100ms" }}>
              <span className="sn-plano-selo">Opcional</span>
              <h3 className="sn-plano-nome">Assistência mensal</h3>
              <ul>{naAssistencia.map((c) => (<li key={c.titulo}><i aria-hidden="true" /><div><strong>{c.titulo}</strong><span>{c.texto}</span></div></li>))}</ul>
              <p className="sn-plano-nota">Sem a assistência, cada ajuste é orçado antes de ser feito.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4b. preços: pacotes e "monte o seu plano" (decisão do Henrique, 19/11/2026: preços no site, na página de Serviço) */}
      <section id="precos" className="sn-secao sn-secao-precos" aria-labelledby="sn-precos">
        <div className="a-container">
          <div className="sn-cabeca sn-centro" data-revela>
            <p className="sn-rotulo">Preços</p>
            <h2 id="sn-precos" className="sn-titulo">Escolha um pacote ou monte o seu.</h2>
            <p className="sn-apoio-2">Valor fechado, pago uma vez. Marque o que a sua empresa precisa e veja o total na hora.</p>
          </div>
          <PlanoMontavel />
        </div>
      </section>

      {/* 5. como funciona (curto) */}
      <section className="sn-secao" aria-labelledby="sn-como">
        <div className="a-container">
          <div className="sn-como" data-revela>
            <div>
              <p className="sn-rotulo">Como funciona</p>
              <h2 id="sn-como" className="sn-titulo">Cinco passos, da conversa ao site no ar.</h2>
              <SiteLink to={linkProcesso} className="sn-link">Ver o processo completo <span aria-hidden="true">→</span></SiteLink>
            </div>
            <ol className="sn-passos">
              {passos.map((p, i) => (<li key={p} style={{ ["--n" as string]: i }}><span>{String(i + 1).padStart(2, "0")}</span>{p}</li>))}
            </ol>
          </div>
        </div>
      </section>

      {/* 6. para quem é */}
      <section id="ramos" className="sn-secao" aria-labelledby="sn-ramos">
        <div className="a-container">
          <div className="sn-cabeca" data-revela>
            <p className="sn-rotulo">Para quem é</p>
            <h2 id="sn-ramos" className="sn-titulo">Feito sob medida para cada ramo.</h2>
            <p className="sn-apoio-2">Cada site é desenhado a partir do que a sua empresa faz e de quem você quer atender.</p>
          </div>
          <ul className="sn-ramos">
            {ramos.map((r, i) => (
              <li key={r.titulo} data-revela style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
                <span className="sn-ramo-ic"><IconeV6 nome={r.icone} className="sn-ramo-svg" /></span>
                <div><strong>{r.titulo}</strong><span>{r.exemplos}</span></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6b. em breve: o que estamos construindo, no mesmo jeito dos próximos modelos (bolinhas "pensando") */}
      <section id="em-breve" className="sn-secao sn-secao-breve" aria-labelledby="sn-breve">
        <div className="a-container">
          <div className="sn-cabeca" data-revela>
            <p className="sn-rotulo">Em breve</p>
            <h2 id="sn-breve" className="sn-titulo">O que estamos construindo.</h2>
            <p className="sn-apoio-2">Serviços que já funcionam em pequenos negócios dos Estados Unidos, da Europa e da Ásia, e quase ninguém oferece no Brasil. Só anunciamos data e valor depois de testar com clientes reais.</p>
          </div>
          <ul className="sn-breve">
            {emBreve.map((b, i) => (
              <li key={b.titulo} className="smo-item smo-item-breve sn-breve-item" data-pensa={b.dots} data-frases={b.frases} data-revela style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <span className="smo-item-capa" aria-hidden="true"><span className={`smo-dots smo-dots-${b.dots}`}><i /><i /><i /></span></span>
                <span className="smo-item-corpo">
                  <span className="smo-selo">{b.selo}</span>
                  <strong>{b.titulo}</strong>
                  <span className="sn-breve-texto">{b.texto}</span>
                  <span className="smo-pensa" data-pensa-frase aria-hidden="true">{b.frases.split("|")[0]}</span>
                </span>
              </li>
            ))}
            <li className="sn-breve-lista" data-revela>
              <p className="sn-breve-lista-titulo">Quer ser um dos primeiros?</p>
              <p>Os pilotos começam com poucos negócios. Entre na lista e avisamos quando abrir.</p>
              <SiteLink to={ctaLista} className="sn-botao sn-botao-branco"><IconeV6 nome="whatsapp" className="sn-botao-ic" />Entrar na lista</SiteLink>
            </li>
          </ul>
        </div>
      </section>

      {/* 7. perguntas */}
      <section className="sn-secao" aria-labelledby="sn-faq">
        <div className="a-container sn-faq-grade">
          <div data-revela>
            <p className="sn-rotulo">Perguntas frequentes</p>
            <h2 id="sn-faq" className="sn-titulo">Perguntas que sempre aparecem.</h2>
          </div>
          <div className="sn-faq">
            {perguntas.map((q) => (<details key={q.p} data-revela><summary>{q.p}<span aria-hidden="true" className="sn-mais" /></summary><p>{q.r}</p></details>))}
          </div>
        </div>
      </section>

      {/* 8. chamada final */}
      <section className="sn-secao sn-secao-fim" aria-labelledby="sn-fim">
        <div className="a-container">
          <div className="sn-fim" data-revela>
            <p className="sn-rotulo">Começar</p>
            <h2 id="sn-fim" className="sn-fim-titulo">Vamos montar o site da sua empresa?</h2>
            <p className="sn-fim-apoio">Conte o que você faz e quem quer atender. Mandamos uma proposta com tudo o que entra, o prazo e o valor, antes de começar.</p>
            <SiteLink to={ctaOrcamento} className="sn-botao sn-botao-branco sn-botao-g"><IconeV6 nome="whatsapp" className="sn-botao-ic" />Começar pelo WhatsApp</SiteLink>
          </div>
        </div>
      </section>
    </div>
  );
}
