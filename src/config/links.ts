/**
 * Navegação e conteúdo do site oficial da Syntropic Studio. A estrutura segue a home de anthropic.com,
 * que serve de referência editorial (preservada nas tags `referencia-anthropic-home*`).
 * Textos tirados de syntropic-studio: TEXTOS-RASCUNHO.md (hero, bio e proposta v5 aprovados; "Sobre o estúdio" v3)
 * e VOZ-DA-MARCA.md (CTAs). Nada inventado: sem clientes, números ou notícias.
 *
 * Rotas internas PREPARADAS (ainda não implementadas, aguardam aprovação do Henrique):
 * /sobre · /servicos · /como-trabalhamos · /contato · /privacidade · /termos.
 * `original` guarda o destino previsto; enquanto `local` estiver vazio, o link abre /destino-pendente.
 */
export type LinkStatus = "implementada" | "pendente";
export type LinkKind = "interno" | "externo";

export interface SiteLinkDef {
  id: string;
  label: string;
  kind: LinkKind;
  original: string;
  local?: string;
  status: LinkStatus;
}

const link = (id: string, label: string, original: string): SiteLinkDef => ({
  id,
  label,
  original,
  kind: /^(https?:|mailto:)/.test(original) ? "externo" : "interno",
  local: original === "/" ? "/" : undefined,
  status: original === "/" ? "implementada" : "pendente",
});

export function resolveHref(def: Pick<SiteLinkDef, "local" | "original">): string {
  if (def.local) return def.local;
  return `/destino-pendente?ref=${encodeURIComponent(def.original)}`;
}

export interface NavColumn { heading: string; items: SiteLinkDef[] }
export interface NavContact { icon: "press" | "support" | "download"; label: string; detail: string; link: SiteLinkDef }
export interface NavGroup {
  id: string;
  label: string;
  align: "left" | "right";
  /** onde o grupo aparece no header: à esquerda do nome ou à direita */
  side: "left" | "right";
  items: SiteLinkDef[];
  columns?: NavColumn[];
  contacts?: NavContact[];
  split?: number;
}

/* ───────── fatos reais (TEXTOS-RASCUNHO.md · DESIGN-SYSTEM.md) ───────── */
export const WHATSAPP = "+55 35 98403-8390";
const WA = "https://wa.me/5535984038390";

export const home = link("home", "Syntropic Studio", "/");
export const newsLink = link("sobre", "Sobre", "/sobre");

/* Seis frentes da proposta v5 (aprovada em 30/10/2026). Ficam na página /servicos, não na home. */
export const servicos = [
  link("sv-sites", "Sites e experiências web", "/servicos#sites"),
  link("sv-sistemas", "Sistemas e plataformas", "/servicos#sistemas"),
  link("sv-saas", "SaaS e CRM", "/servicos#saas-crm"),
  link("sv-integracoes", "Integrações e dados", "/servicos#integracoes"),
  link("sv-ia", "IA e automação", "/servicos#ia"),
  link("sv-motion", "Motion, WebGL e 3D", "/servicos#motion"),
];

const navGroupsRaw: NavGroup[] = [
  {
    id: "servicos", label: "Serviços", align: "left", side: "left", split: 3,
    items: [link("sv-todos", "Todos os serviços", "/servicos"), ...servicos],
  },
  {
    id: "como-trabalhamos", label: "Como trabalhamos", align: "left", side: "left",
    items: [
      link("ct-processo", "Do conceito ao produto no ar", "/como-trabalhamos"),
      link("ct-diagnostico", "Diagnóstico grátis", "/como-trabalhamos#diagnostico"),
    ],
  },
  {
    id: "contato", label: "Contato", align: "right", side: "right",
    items: [],
    columns: [
      { heading: "Estúdio", items: [link("co-sobre", "Sobre o estúdio", "/sobre"), link("co-fundador", "Fundador", "/sobre#fundador")] },
      { heading: "Fale com a gente", items: [link("co-whatsapp", "WhatsApp", WA), link("co-contato", "Contato", "/contato")] },
      { heading: "Redes", items: [link("co-instagram", "Instagram", "/contato#instagram")] },
    ],
    contacts: [
      { icon: "support", label: "WhatsApp", detail: WHATSAPP, link: link("co-wa-card", "WhatsApp", WA) },
      { icon: "press", label: "Onde estamos", detail: "Passos, MG", link: link("co-base", "Onde estamos", "/contato#onde-estamos") },
      { icon: "download", label: "Agenda", detail: "Recebendo novos projetos", link: link("co-agenda", "Agenda", "/contato") },
    ],
  },
];

export const navGroups: NavGroup[] = navGroupsRaw.map((g) => (g.columns ? { ...g, items: g.columns.flatMap((c) => c.items) } : g));

/* Idiomas: PT é o principal; EN e ES ficam preparados (traduções a validar com o Henrique). */
export const idiomas = [
  { code: "pt", label: "Português", link: link("lang-pt", "Português", "/") },
  { code: "en", label: "English", link: link("lang-en", "English", "/en") },
  { code: "es", label: "Español", link: link("lang-es", "Español", "/es") },
];

/* ───────── home ───────── */
export const hero = {
  titulo: "Design e tecnologia com propósito.",
  apoio: "Construímos o produto inteiro: estratégia, marca, interface e código, com tecnologia e inteligência artificial a serviço das pessoas.",
};

export const sintropia = {
  titulo: "Sintropia",
  texto: "Sintropia é a tendência de um sistema a se organizar. É o nosso critério: menos ruído, mais sentido, com tecnologia e inteligência artificial a serviço das pessoas.",
};
export const heroCta = link("sintropia-cta", "Conheça o estúdio", "/sobre");

export interface DestaqueLinha { label: string; valor: string; link?: SiteLinkDef }
export interface Destaque { eyebrow: string; titulo: string; texto: string; link: SiteLinkDef; linhas: DestaqueLinha[]; cta: string }
export const destaques: Destaque[] = [
  {
    eyebrow: "O estúdio", titulo: "Construímos o produto inteiro.",
    texto: "Estratégia, marca, interface e código. Sites, plataformas, SaaS e CRMs que carregam rápido, escalam com o negócio e têm o acabamento de quem pensa em produto.",
    link: link("d-estudio", "Construímos o produto inteiro.", "/sobre"),
    linhas: [{ label: "Base", valor: "Passos, MG" }, { label: "Idiomas", valor: "PT · EN · ES" }],
    cta: "Sobre o estúdio",
  },
  {
    eyebrow: "Fundador", titulo: "Henrique Borges",
    texto: "Henrique Borges criou o Syntropic Studio para trabalhar onde código, marca e inteligência artificial se encontram. Cursa Ciência da Computação no Instituto Federal de Educação, Ciência e Tecnologia do Sul de Minas Gerais e conduz cada projeto de ponta a ponta.",
    link: link("d-fundador", "Henrique Borges", "/sobre#fundador"),
    linhas: [{ label: "Formação", valor: "Ciência da Computação" }, { label: "Projetos", valor: "De ponta a ponta" }],
    cta: "Conheça o fundador",
  },
  {
    eyebrow: "Agenda", titulo: "Recebendo novos projetos.",
    texto: "Atendemos a partir de Passos, MG, em português, inglês e espanhol. Conte o que você precisa e a gente responde com clareza.",
    link: link("d-agenda", "Recebendo novos projetos.", "/contato"),
    linhas: [{ label: "WhatsApp", valor: WHATSAPP, link: link("d-wa", WHATSAPP, WA) }, { label: "Atendimento", valor: "PT · EN · ES" }],
    cta: "Me chama no WhatsApp",
  },
];

/**
 * "Conheça": as outras páginas. Arte do catálogo de syntropic-studio (codex/consolidar-arte-original @ 2da9e00),
 * copiada sem alteração; `estado` vem do catalogo.json e aparece no card enquanto não houver aprovação do Henrique.
 */
export interface LearnCard { category: SiteLinkDef; link: SiteLinkDef; title: string; body: string; image: string; alt: string; estado: "referencia-aprovada" | "estudo-em-revisao" }
const ART = "/syntropic/ilustracao";
export const learnMore: LearnCard[] = [
  { category: link("lm-servicos-cat", "Serviços", "/servicos"), link: link("lm-servicos", "O que fazemos", "/servicos"), title: "O que fazemos", body: "Sites, sistemas, SaaS e CRMs com inteligência artificial: da arquitetura ao deploy, em um único estúdio.", image: `${ART}/03_estrutura_para_crescer.png`, alt: "", estado: "estudo-em-revisao" },
  { category: link("lm-processo-cat", "Como trabalhamos", "/como-trabalhamos"), link: link("lm-processo", "Do conceito ao produto no ar", "/como-trabalhamos"), title: "Do conceito ao produto no ar", body: "Um único estúdio conduz estratégia, marca, interface e código, de ponta a ponta.", image: `${ART}/01_criacao_em_conjunto.png`, alt: "", estado: "estudo-em-revisao" },
  { category: link("lm-diag-cat", "Diagnóstico", "/como-trabalhamos#diagnostico"), link: link("lm-diag", "Quero ver o que dá para melhorar", "/como-trabalhamos#diagnostico"), title: "Quero ver o que dá para melhorar", body: "Um diagnóstico grátis: o que já funciona e o que vale fazer primeiro, sem compromisso.", image: `${ART}/02_clareza_para_decidir.png`, alt: "", estado: "estudo-em-revisao" },
  { category: link("lm-contato-cat", "Contato", "/contato"), link: link("lm-contato", "Me chama no WhatsApp", "/contato"), title: "Me chama no WhatsApp", body: "Uma conversa direta, em português, inglês ou espanhol.", image: `${ART}/02_resposta_na_hora_estudo_v01.png`, alt: "", estado: "estudo-em-revisao" },
];

/* ───────── footer e menu ───────── */
export interface FooterGroup { id: string; label: string; items: SiteLinkDef[]; privacy?: boolean }
export const footerGroups: FooterGroup[] = [
  { id: "servicos", label: "Serviços", items: [link("f-sv-todos", "Todos os serviços", "/servicos"), ...servicos.map((s) => ({ ...s, id: `f-${s.id}` }))] },
  { id: "como-trabalhamos", label: "Como trabalhamos", items: [link("f-ct-processo", "Do conceito ao produto no ar", "/como-trabalhamos"), link("f-ct-diag", "Diagnóstico grátis", "/como-trabalhamos#diagnostico")] },
  { id: "estudio", label: "Estúdio", items: [link("f-sobre", "Sobre o estúdio", "/sobre"), link("f-fundador", "Fundador", "/sobre#fundador"), link("f-contato", "Contato", "/contato")] },
  { id: "termos", label: "Termos e políticas", privacy: true, items: [link("f-privacidade", "Política de privacidade", "/privacidade"), link("f-termos", "Termos de uso", "/termos")] },
];

export interface MenuGroup { id: string; label: string; columns: SiteLinkDef[][]; privacy?: boolean }
const half = (items: SiteLinkDef[]) => [items.filter((_, i) => i % 2 === 0), items.filter((_, i) => i % 2 === 1)];
export const menuGroups: MenuGroup[] = footerGroups.map((g) => ({ id: g.id, label: g.label, privacy: g.privacy, columns: g.items.length > 3 ? half(g.items) : [g.items] }));

export const footerMissionTitle = "Design e tecnologia com propósito.";
export const footerMission = sintropia.texto;
export const footerContactTitle = "Fale com a gente";
export const footerLogin = [link("ft-wa", "WhatsApp", WA), link("ft-instagram", "Instagram", "/contato#instagram")];
export const socials: SiteLinkDef[] = [];
export const cookiePolicy = link("cookie-policy", "aqui", "/privacidade");

/** Cards da coluna lateral do menu em tela cheia: as mesmas páginas de "Conheça" (não há notícias inventadas). */
export interface MenuNewsItem { date: string; title: string; category?: SiteLinkDef; link: SiteLinkDef; image: string }
export const menuNews: MenuNewsItem[] = learnMore.map((c) => ({ date: c.category.label, title: c.title, link: { ...c.link, id: `menu-${c.link.id}` }, image: c.image }));
export const menuActions = [link("menu-whatsapp", "Me chama no WhatsApp", WA)];
