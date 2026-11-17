"use client";

import { useEffect } from "react";
import { SiteLink } from "./site-link";
import { IconeV6, type IconeNome } from "./icones-v6";
import { waComTexto, type SiteLinkDef } from "@/config/links";

/**
 * /servicos (v6, 17/11/2026, rascunho a aprovar). Serviço único: site completo + Google, com assistência mensal opcional.
 * Cada item tem um texto para quem não é da área e uma linha "Por dentro" com o termo técnico. A palavra "WhatsApp" não
 * aparece no site (pedido do Henrique); os botões levam ao número com mensagem pronta. Sem preço na página.
 * Fatos: até 7 dias úteis; duas rodadas de ajustes; domínio, publicação e Google por nossa conta; assistência opcional
 * (hospedagem, ajustes, suporte; sem ela, cada ajuste tem orçamento antes); atendimento em todo o Brasil.
 */
const conversa = (texto: string): SiteLinkDef => { const u = waComTexto(texto); return { id: `sv6-${texto.length}`, label: "", original: u, local: u, kind: "externo", status: "implementada" }; };
const ctaTopo = conversa("Olá! Vi a página de serviços da Syntropic e quero começar o site da minha empresa.");
const ctaFim = conversa("Olá! Quero um diagnóstico gratuito do que o meu cliente encontra hoje quando procura a minha empresa.");
const linkModelos: SiteLinkDef = { id: "sv6-modelos", label: "Ver modelos", original: "/modelos", local: "/modelos", kind: "interno", status: "implementada" };

const numeros = [
  { valor: "7", unidade: "dias úteis", texto: "do envio das fotos e informações ao site no ar" },
  { valor: "2", unidade: "rodadas de ajustes", texto: "incluídas, antes de publicar" },
  { valor: "1", unidade: "responsável", texto: "do primeiro contato à entrega" },
];

const site: { icone: IconeNome; titulo: string; texto: string; tecnico: string }[] = [
  { icone: "paginas", titulo: "Uma página para cada serviço", texto: "Quem procura por um serviço específico cai direto na página certa, com explicação, fotos e o próximo passo.", tecnico: "Arquitetura de páginas por serviço, cada uma com título, descrição e endereço próprios." },
  { icone: "celular", titulo: "Pensado primeiro para o celular", texto: "A maioria dos seus clientes vai abrir o site pelo telefone. Ele fica bonito e fácil de usar em qualquer tela.", tecnico: "Layout responsivo, desenhado a partir de 320 px, com alvos de toque confortáveis." },
  { icone: "raio", titulo: "Abre rápido", texto: "Ninguém espera página carregando. O site abre em poucos segundos, até em internet fraca.", tecnico: "Site estático em CDN, imagens otimizadas e fontes carregadas sob demanda." },
  { icone: "antena", titulo: "Pronto para ser encontrado", texto: "O Google entende o que você faz, onde você está e quando você abre.", tecnico: "Títulos e descrições por página, dados estruturados (schema.org), sitemap e robots configurados." },
  { icone: "contato", titulo: "Conversa a um toque", texto: "Em qualquer página, o cliente toca em um botão e já começa a falar com a sua empresa, com uma mensagem pronta.", tecnico: "Link de conversa com mensagem pré-preenchida, visível em todas as páginas." },
  { icone: "cadeado", titulo: "Seguro", texto: "Seu cliente vê o cadeado no navegador e confia em deixar o contato.", tecnico: "HTTPS com certificado renovado automaticamente." },
  { icone: "globo", titulo: "Endereço com o nome da sua empresa", texto: "Seu site com um endereço próprio, fácil de lembrar e de colocar no cartão e no Instagram.", tecnico: "Registro e configuração do domínio e do DNS." },
];

const google = [
  { titulo: "Categoria certa", texto: "Para aparecer quando procuram exatamente o que você faz.", tecnico: "Categoria principal e secundárias do Perfil da Empresa." },
  { titulo: "Horários, endereço e área de atendimento", texto: "Sem cliente batendo na porta fechada ou indo ao lugar errado.", tecnico: "Horário regular e especial, endereço verificado ou área de serviço." },
  { titulo: "Fotos e serviços", texto: "O cliente vê o seu espaço e o que você oferece antes de chamar.", tecnico: "Fotos de capa, interior e equipe; lista de serviços ou produtos." },
  { titulo: "Ligado ao site", texto: "Do Google para o seu site em um toque, com as mesmas informações nos dois.", tecnico: "Link do site e informações consistentes entre site e perfil (NAP)." },
];

const noProjeto = [
  { titulo: "Domínio", texto: "Registramos e configuramos o endereço do seu site." },
  { titulo: "Publicação", texto: "Colocamos o site no ar, com certificado de segurança ativo." },
  { titulo: "Perfil no Google", texto: "Configuramos e ligamos ao site." },
  { titulo: "Revisão", texto: "Duas rodadas de ajustes antes de publicar." },
];
const naAssistencia = [
  { titulo: "Hospedagem", texto: "O site no ar, rápido e seguro, sem você se preocupar com servidor." },
  { titulo: "Renovações", texto: "Domínio e certificado de segurança renovados no prazo." },
  { titulo: "Mudanças do dia a dia", texto: "Textos, fotos, horários e preços atualizados quando você precisar." },
  { titulo: "Google em dia", texto: "Perfil da Empresa atualizado junto com o site." },
  { titulo: "Suporte direto", texto: "Fale com quem cuida do seu site, sem central de atendimento." },
];

const ramos: { icone: IconeNome; titulo: string; exemplos: string }[] = [
  { icone: "saude", titulo: "Saúde e bem-estar", exemplos: "Clínicas, consultórios, estética, academias" },
  { icone: "sacola", titulo: "Comércio", exemplos: "Lojas, agropecuárias, materiais, moda" },
  { icone: "ferramenta", titulo: "Serviços", exemplos: "Oficinas, advocacia, contabilidade, reformas" },
  { icone: "prato", titulo: "Alimentação", exemplos: "Restaurantes, hamburguerias, cafés, delivery" },
  { icone: "broto", titulo: "Agronegócio", exemplos: "Produtores, cooperativas, revendas" },
  { icone: "foguete", titulo: "Startups e empresas digitais", exemplos: "Produtos, plataformas e lançamentos" },
];

const perguntas = [
  { p: "Preciso entender de tecnologia?", r: "Não. Você responde algumas perguntas pelo celular, envia fotos e aprova o resultado. A parte técnica é com a gente." },
  { p: "Quanto tempo leva?", r: "Até 7 dias úteis, contados a partir do envio das fotos e das informações." },
  { p: "A assistência mensal é obrigatória?", r: "Não, ela é opcional. Com ela, a hospedagem, as renovações e as mudanças do dia a dia ficam por nossa conta. Sem ela, cada ajuste tem orçamento antes." },
  { p: "Já tenho Instagram. Preciso de site?", r: "O Instagram fala com quem já segue você. O site e o Google recebem quem ainda não conhece a sua empresa e está procurando agora." },
  { p: "Vocês garantem o primeiro lugar no Google?", r: "Ninguém pode garantir. Deixamos o site e o perfil completos e corretos, que é o que o Google leva em conta." },
  { p: "Vocês atendem fora da minha cidade?", r: "Sim. Atendemos empresas de todo o Brasil, a distância, com o mesmo cuidado." },
];

function useRevelar() {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-revela]")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach((e) => e.classList.add("is-in")); return; }
    document.documentElement.classList.add("v6-js");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

export function ServicosV6() {
  useRevelar();
  return (
    <>
      <section className="sv6-topo" aria-labelledby="sv6-titulo">
        <div className="a-container">
          <p className="v6-rotulo" data-revela>Serviço</p>
          <h1 id="sv6-titulo" className="sv6-h1" data-revela>Do primeiro clique à primeira conversa.</h1>
          <p className="sv6-apoio" data-revela>Criamos o site da sua empresa e cuidamos da sua presença no Google para que cada pessoa que procura por você encontre o que precisa e chegue até uma conversa.</p>
          <div className="sv6-acoes" data-revela>
            <SiteLink to={ctaTopo} className="v6-botao sv6-botao-blurple v6-botao-g"><IconeV6 nome="contato" className="sv6-botao-ic" />Começar meu projeto</SiteLink>
            <SiteLink to={linkModelos} className="v6-botao v6-botao-claro v6-botao-g">Ver modelos</SiteLink>
          </div>
          <ul className="sv6-numeros">
            {numeros.map((n, i) => (
              <li key={n.unidade} data-revela style={{ transitionDelay: `${i * 90}ms` }}>
                <strong>{n.valor}</strong><span className="sv6-unidade">{n.unidade}</span><span className="sv6-num-texto">{n.texto}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="site" className="v6-secao" aria-labelledby="sv6-site">
        <div className="a-container">
          <div className="sv6-cabeca" data-revela>
            <p className="v6-rotulo">O site</p>
            <h2 id="sv6-site" className="v6-titulo">Tudo o que um site precisa para trazer clientes.</h2>
            <p className="v6-apoio">Explicado do jeito simples. Para quem é da área, cada item mostra também o que fazemos por dentro.</p>
          </div>
          <ul className="sv6-grade">
            {site.map((s, i) => (
              <li key={s.titulo} className="sv6-item" data-revela style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <span className="sv6-item-ic"><IconeV6 nome={s.icone} className="sv6-item-svg" /></span>
                <h3>{s.titulo}</h3>
                <p>{s.texto}</p>
                <p className="sv6-tecnico"><span>Por dentro</span>{s.tecnico}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="google" className="v6-secao" aria-labelledby="sv6-google">
        <div className="a-container sv6-google">
          <div className="sv6-google-lado" data-revela>
            <span className="sv6-google-ic"><IconeV6 nome="pino" className="sv6-google-svg" /></span>
            <p className="v6-rotulo">O Google</p>
            <h2 id="sv6-google" className="v6-titulo">Presente na hora da procura.</h2>
            <p className="v6-apoio">Quando alguém procura o que você faz, o Perfil da Empresa no Google é a primeira coisa que aparece. Deixamos ele completo, certo e ligado ao seu site.</p>
          </div>
          <ol className="sv6-lista">
            {google.map((g, i) => (
              <li key={g.titulo} data-revela style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="sv6-lista-n">{String(i + 1).padStart(2, "0")}</span>
                <div><h3>{g.titulo}</h3><p>{g.texto}</p><p className="sv6-tecnico"><span>Por dentro</span>{g.tecnico}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="assistencia" className="v6-secao" aria-labelledby="sv6-cuidado">
        <div className="a-container">
          <div className="sv6-cabeca" data-revela>
            <p className="v6-rotulo">O que fica por nossa conta</p>
            <h2 id="sv6-cuidado" className="v6-titulo">Você cuida da empresa. A parte técnica é com a gente.</h2>
          </div>
          <div className="sv6-cuidado">
            <div className="sv6-coluna" data-revela>
              <p className="sv6-coluna-rotulo">No projeto</p>
              <h3 className="sv6-coluna-titulo">Incluído na criação</h3>
              <ul>{noProjeto.map((c) => (<li key={c.titulo}><strong>{c.titulo}</strong><span>{c.texto}</span></li>))}</ul>
            </div>
            <div className="sv6-coluna sv6-coluna-destaque" data-revela style={{ transitionDelay: "100ms" }}>
              <p className="sv6-coluna-rotulo">Opcional</p>
              <h3 className="sv6-coluna-titulo">Assistência mensal</h3>
              <ul>{naAssistencia.map((c) => (<li key={c.titulo}><strong>{c.titulo}</strong><span>{c.texto}</span></li>))}</ul>
              <p className="sv6-coluna-nota">Sem a assistência, cada ajuste tem orçamento antes.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="ramos" className="v6-secao" aria-labelledby="sv6-ramos">
        <div className="a-container">
          <div className="sv6-cabeca" data-revela>
            <p className="v6-rotulo">Para quem é</p>
            <h2 id="sv6-ramos" className="v6-titulo">Do comércio do bairro à startup.</h2>
            <p className="v6-apoio">Cada projeto é feito do zero para o ramo, o público e o jeito de cada empresa.</p>
          </div>
          <ul className="sv6-ramos">
            {ramos.map((r, i) => (
              <li key={r.titulo} data-revela style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <IconeV6 nome={r.icone} className="sv6-ramo-svg" />
                <strong>{r.titulo}</strong>
                <span>{r.exemplos}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="v6-secao" aria-labelledby="sv6-faq">
        <div className="a-container sv6-faq-grade">
          <div data-revela>
            <span className="sv6-faq-ic"><IconeV6 nome="pergunta" className="sv6-faq-svg" /></span>
            <p className="v6-rotulo">Perguntas frequentes</p>
            <h2 id="sv6-faq" className="v6-titulo">Antes de começar.</h2>
          </div>
          <div className="sv6-faq">
            {perguntas.map((q) => (<details key={q.p} data-revela><summary>{q.p}<span aria-hidden="true" className="sv6-mais" /></summary><p>{q.r}</p></details>))}
          </div>
        </div>
      </section>

      <section className="v6-secao v6-secao-fim" aria-labelledby="sv6-fim">
        <div className="a-container">
          <div className="sv6-fim" data-revela>
            <div className="sv6-fim-texto">
              <p className="sv6-fim-rotulo">Diagnóstico gratuito</p>
              <h2 id="sv6-fim" className="sv6-fim-titulo">Vamos ver o que o seu cliente encontra hoje?</h2>
              <p className="sv6-fim-apoio">Mande o nome da sua empresa. Mostramos o que aparece quando alguém procura por você e o que dá para melhorar, sem compromisso.</p>
              <div className="sv6-acoes">
                <SiteLink to={ctaFim} className="v6-botao v6-botao-branco v6-botao-g"><IconeV6 nome="contato" className="sv6-botao-ic sv6-ic-blurple" />Pedir diagnóstico gratuito</SiteLink>
              </div>
            </div>
            <ul className="sv6-fim-lista">
              <li><strong>Sem custo</strong><span>O diagnóstico é gratuito.</span></li>
              <li><strong>Sem compromisso</strong><span>Você decide depois de ver.</span></li>
              <li><strong>Todo o Brasil</strong><span>Atendimento a distância.</span></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
