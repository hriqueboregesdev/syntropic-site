/**
 * Conteúdo das páginas internas, no molde da página "Company" de anthropic.com (conferida em 07/11/2026):
 * abertura em duas colunas → rótulo + grade de itens → bloco cinza → lista → faixa escura com chamada final.
 * Textos tirados de syntropic-studio (TEXTOS-RASCUNHO.md, VOZ-DA-MARCA.md), sem IA e sem cidade (decisões do Henrique).
 * Onde o texto foi adaptado, há nota `adaptado`.
 */
import { WHATSAPP } from "./links";

export interface Item { id?: string; titulo: string; texto: string; lista?: { rotulo: string; itens: string[] }[] }

export const sobre = {
  titulo: "Design e tecnologia com propósito.",
  apoio: "A Syntropic Studio é um estúdio brasileiro que constrói o produto inteiro: estratégia, marca, interface e código.",
  cta: "Fale com a gente",
  rotuloPrincipios: "Como pensamos",
  principios: [
    { id: "produto-inteiro", titulo: "Produto inteiro", texto: "Estratégia, marca, interface e código pensados juntos, no mesmo estúdio." },
    { id: "feito-para-durar", titulo: "Feito para durar", texto: "Sites e sistemas que carregam rápido, crescem com o negócio e têm o acabamento de quem pensa em produto." },
    { id: "clareza", titulo: "Clareza antes de tudo", texto: "Um jeito simples e direto de explicar cada escolha, sem jargão, para você decidir com segurança." },
    { id: "todo-o-brasil", titulo: "Para todo o Brasil", texto: "Atendimento a distância, para negócios de qualquer lugar do país." },
  ] as Item[],
  quem: {
    titulo: "Quem conduz",
    texto: "Cada projeto é conduzido de ponta a ponta pela mesma pessoa, do primeiro contato à entrega.",
    nome: "Henrique Borges",
    /* adaptado da bio aprovada em 30/10/2026: retirada a menção a inteligência artificial (decisão de 07/11/2026) */
    bio: "Henrique Borges criou a Syntropic Studio para trabalhar onde código e marca se encontram. Cursa Ciência da Computação no Instituto Federal de Educação, Ciência e Tecnologia do Sul de Minas Gerais e conduz cada projeto de ponta a ponta.",
    /* carta náutica de Guillaume Brouscon, 1543 (domínio público; escolha do Henrique, Q5): conduzir = navegar de um ponto a outro */
    imagem: "/syntropic/editorial/quem-conduz.jpg" as string | undefined,
    posicao: "20% 50%",
  },
  sintropia: {
    titulo: "Sintropia",
    texto: "Sintropia é a tendência de um sistema a se organizar. É o nosso critério: menos ruído, mais sentido, com tecnologia a serviço das pessoas.",
  },
  fatos: {
    titulo: "O estúdio",
    texto: "Um estúdio pequeno, com atendimento direto e um único responsável por projeto.",
    grupos: [
      { rotulo: "Atendimento", itens: ["Todo o Brasil, a distância", "Português, English, Español"] },
      { rotulo: "Agenda", itens: ["Recebendo novos projetos"] },
    ],
  },
  fechamento: { titulo: "Quer ver o que dá para melhorar no seu projeto?", cta: "Me chama no WhatsApp" },
};

/* Proposta v5 (aprovada em 30/10/2026), sem a frente "IA & automação" e sem ferramentas de IA (decisão de 07/11/2026). */
export const servicos = {
  titulo: "Serviços",
  apoio: "Sites, sistemas, SaaS e CRMs: da arquitetura ao deploy, em um único estúdio.",
  cta: "Fale com a gente",
  rotulo: "O que fazemos",
  frentes: [
    { id: "sites", titulo: "Sites e experiências web", texto: "Sites institucionais, e-commerce, landing pages de alta conversão e experiências de marca com motion e 3D.",
      lista: [{ rotulo: "Capacidades", itens: ["Next.js e SEO técnico", "Design systems", "Performance medida (Core Web Vitals)", "Acessibilidade"] }, { rotulo: "Ferramentas", itens: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Three.js", "Vercel"] }] },
    { id: "sistemas", titulo: "Sistemas e plataformas", texto: "ERPs leves, portais de cliente, painéis administrativos, sistemas de gestão e agendamento.",
      lista: [{ rotulo: "Capacidades", itens: ["Arquitetura multiusuário", "Perfis e permissões", "Dashboards e relatórios", "Fluxos de aprovação"] }, { rotulo: "Ferramentas", itens: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "Supabase", "Docker"] }] },
    { id: "saas-crm", titulo: "SaaS e CRM", texto: "Produtos por assinatura e CRMs com funil, automações e cobrança.",
      lista: [{ rotulo: "Capacidades", itens: ["Planos e cobrança recorrente", "Multi-tenant", "Funis e pipelines de vendas", "Métricas de produto"] }, { rotulo: "Ferramentas", itens: ["Stripe", "Mercado Pago", "Pix", "PostgreSQL", "Redis", "PostHog"] }] },
    { id: "integracoes", titulo: "Integrações e dados", texto: "APIs, webhooks, autenticação e conexão com WhatsApp, pagamentos, ERPs e serviços de terceiros.",
      lista: [{ rotulo: "Capacidades", itens: ["APIs REST e GraphQL", "OAuth e SSO", "Filas e webhooks", "Observabilidade"] }, { rotulo: "Ferramentas", itens: ["Node.js", "tRPC", "WhatsApp Business API", "Auth.js", "Sentry"] }] },
    { id: "motion", titulo: "Motion, WebGL e 3D", texto: "Scroll storytelling, shaders e cenas em tempo real com orçamento de desempenho.",
      lista: [{ rotulo: "Ferramentas", itens: ["GSAP", "ScrollTrigger", "Three.js", "React Three Fiber", "GLSL", "Blender"] }] },
  ] as Item[],
  fechamento: { titulo: "Quer ver o que dá para melhorar no seu projeto?", cta: "Me chama no WhatsApp" },
};

export const contato = {
  titulo: "Contato",
  apoio: "Uma conversa direta pelo WhatsApp. Conte o que você precisa e a gente responde com clareza.",
  cta: "Me chama no WhatsApp",
  rotulo: "Fale com a gente",
  canais: [
    { id: "whatsapp", titulo: "WhatsApp", texto: WHATSAPP },
    { id: "atendimento", titulo: "Atendimento", texto: "Todo o Brasil, a distância." },
    { id: "idiomas", titulo: "Idiomas", texto: "Português, English, Español." },
    { id: "agenda", titulo: "Agenda", texto: "Recebendo novos projetos." },
  ] as Item[],
};

/**
 * /como-trabalhamos — molde: seções "How we hire" e "Frequently asked questions" da página Careers de anthropic.com.
 * RASCUNHO PARA APROVAÇÃO DO HENRIQUE: os 3 passos foram escritos por Claude 02 na voz da marca (VOZ-DA-MARCA.md);
 * as respostas usam só fatos do repositório (diagnóstico grátis e sem compromisso, todo o Brasil, PT/EN/ES, condução de ponta a ponta)
 * e não mostram preço (BRIEF-PAGINA-EMPRESA.md: sem preços até aprovação).
 */
export const comoTrabalhamos = {
  titulo: "Como trabalhamos",
  apoio: "Do conceito ao produto no ar. Uma pessoa acompanha o seu projeto do primeiro contato à entrega.",
  cta: "Fazer o diagnóstico grátis",
  rotulo: "O processo",
  passos: [
    { id: "diagnostico", titulo: "Diagnóstico", texto: "Você conta como o negócio funciona hoje. A gente mostra o que já funciona e o que vale fazer primeiro. É grátis e sem compromisso." },
    { id: "projeto", titulo: "Projeto", texto: "Estratégia, marca, interface e código pensados juntos. Você acompanha cada etapa e aprova antes de seguir." },
    { id: "no-ar", titulo: "No ar", texto: "O site ou sistema vai ao ar rápido, abre bem no celular e cresce com o negócio. Depois da entrega, você sabe com quem falar." },
  ] as Item[],
  perguntas: {
    titulo: "Perguntas frequentes",
    itens: [
      { titulo: "O diagnóstico é pago?", texto: "Não. É grátis e sem compromisso." },
      { titulo: "Vocês atendem a minha cidade?", texto: "Sim. Atendemos todo o Brasil, a distância." },
      { titulo: "Quem cuida do meu projeto?", texto: "Henrique Borges conduz cada projeto de ponta a ponta." },
      { titulo: "Em que idiomas posso ser atendido?", texto: "Português, inglês e espanhol." },
      { titulo: "Quanto custa?", texto: "Depende do projeto. O valor vem na proposta, antes de começar, junto com o que está incluído e o prazo." },
    ] as Item[],
  },
  fechamento: { titulo: "Me fala o nome do seu negócio que eu te mostro o que dá para melhorar.", cta: "Me chama no WhatsApp" },
};

/**
 * /modelos — molde: claude.com/customers (conferido em 07/11/2026): título → um destaque grande → grade "mais" → chamada final.
 * Modelos = templates do Henrique em "Acervo Syntropic Studio/Templates" (negócios fictícios). Capturas reais, sem tratamento
 * de cor (REGRAS-FOTO 5: print verdadeiro do trabalho feito). BRIEF-PAGINA-EMPRESA: modelo identificado como fictício.
 * Textos tirados dos READMEs dos modelos; aguardam a aprovação do Henrique.
 */
export interface Modelo { id: string; nome: string; tipo: string; texto: string; computador: string; celular: string; linhas: { label: string; valor: string }[]; /** página do modelo já construída e servida pelo site */ demo?: string }
const MOD = "/syntropic/modelos";
export const modelos = {
  titulo: "Modelos",
  apoio: "Templates de site criados pelo estúdio para negócios fictícios. São pontos de partida: no seu projeto, cada um ganha a sua marca, os seus textos e as suas imagens.",
  cta: "Fale com a gente",
  etiqueta: "Template · negócio fictício",
  destaque: {
    id: "caixa-quente", nome: "Caixa Quente Smash", tipo: "Hamburgueria e delivery",
    texto: "Template completo de hamburgueria, com abertura, cardápio, preparo, entrega e chamada final. Pensado primeiro para o celular.",
    computador: `${MOD}/caixa-quente-computador.jpg`, celular: `${MOD}/caixa-quente-celular.jpg`,
    linhas: [{ label: "Seções", valor: "Abertura, cardápio, preparo, entrega" }, { label: "Testado em", valor: "360 a 1600 px" }],
  } as Modelo,
  rotuloMais: "Mais templates",
  outros: [
    {
      id: "climatizacao", nome: "Climatização", tipo: "Instalação e manutenção de ar-condicionado",
      texto: "Template para empresas de climatização, com serviços, aplicações, dúvidas frequentes e área de contato.",
      computador: `${MOD}/climatizacao-computador.jpg`, celular: `${MOD}/climatizacao-celular.jpg`,
      linhas: [{ label: "Seções", valor: "Serviços, aplicações, dúvidas" }],
    },
    {
      /* construído pela Syntropic a partir do prompt "Curved VHS Archive" do Henrique; diretor e filmes fictícios */
      id: "acervo-leon-vasari", nome: "Acervo Leon Vasari", tipo: "Acervo de cinema",
      texto: "Fitas VHS numa prateleira curva em 3D. A capa abre uma ficha do filme que surge como tinta, com linha do tempo de 1955 a 1990.",
      computador: `${MOD}/acervo-vhs-computador.jpg`, celular: `${MOD}/acervo-vhs-computador.jpg`,
      linhas: [{ label: "Destaque", valor: "Prateleira 3D e ficha em tinta" }], demo: "/modelos-demo/acervo-vhs/index.html",
    },
    {
      /* construído pela Syntropic a partir do prompt "Lumen Roof" do Henrique; empresa, números e casos fictícios */
      id: "lume-solar", nome: "Lume Telhados Solares", tipo: "Energia solar",
      texto: "Abertura que troca a casa entre manhã e noite atrás de uma névoa, telemetria ao vivo, calculadora de economia e cotação em 3 passos.",
      computador: `${MOD}/solar-computador.jpg`, celular: `${MOD}/solar-computador.jpg`,
      linhas: [{ label: "Destaque", valor: "Dia e noite com névoa em WebGL" }], demo: "/modelos-demo/solar/index.html",
    },
    {
      /* pacote "Maison Vell" do Henrique, traduzido e rebatizado; marca, peças e preços fictícios */
      id: "casa-vell", nome: "Casa Vell", tipo: "Moda e lookbook",
      texto: "Passarela em profundidade: seis looks em fila e, a cada arraste, o próximo vem para a frente com as peças sincronizadas ao lado.",
      computador: `${MOD}/casa-vell-computador.jpg`, celular: `${MOD}/casa-vell-computador.jpg`,
      linhas: [{ label: "Destaque", valor: "Passarela com looks em fila" }], demo: "/modelos-demo/casa-vell/index.html",
    },
  ] as Modelo[],
  fechamento: { titulo: "Me fala o nome do seu negócio que eu te mostro o que dá para melhorar.", cta: "Me chama no WhatsApp" },
};
