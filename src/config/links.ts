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

/** Rotas internas já construídas: o link vai direto para elas (com âncora, se houver). As demais seguem para /destino-pendente. */
export const ROTAS_IMPLEMENTADAS = ["/", "/sobre", "/servicos", "/contato", "/como-trabalhamos", "/modelos", "/privacidade", "/termos"];
const implementada = (original: string) => ROTAS_IMPLEMENTADAS.includes(original.split("#")[0]);
/** Links externos liberados para o site publicado (08/11/2026): só o WhatsApp do estúdio. */
const externoLiberado = (original: string) => /^https:\/\/wa\.me\//.test(original);
const link = (id: string, label: string, original: string): SiteLinkDef => ({
  id,
  label,
  original,
  kind: /^(https?:|mailto:)/.test(original) ? "externo" : "interno",
  local: implementada(original) || externoLiberado(original) ? original : undefined,
  status: implementada(original) || externoLiberado(original) ? "implementada" : "pendente",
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
/** WhatsApp real: abre o wa.me em nova aba no site publicado. */
export const linkWhatsApp = link("pg-whatsapp", "WhatsApp", WA);

export const home = link("home", "Syntropic Studio", "/");
export const newsLink = link("sobre", "Sobre", "/sobre");
export const linkContato = link("pg-contato", "Contato", "/contato");
/** Cada modelo aberto em página própria: rota preparada (/modelos/<id>), não implementada até o Henrique aprovar publicar o modelo. */
export const linkModelo = (id: string, nome: string) => link(`modelo-${id}`, nome, `/modelos/${id}`);
/** Modelo já construído e servido pelo próprio site (página estática em public/modelos-demo). */
export const linkDemo = (id: string, nome: string, caminho: string): SiteLinkDef => ({ id: `demo-${id}`, label: nome, original: caminho, kind: "interno", local: caminho, status: "implementada" });

/* Seis frentes da proposta v5 (aprovada em 30/10/2026). Ficam na página /servicos, não na home. */
export const servicos = [
  link("sv-sites", "Sites e experiências web", "/servicos#sites"),
  link("sv-sistemas", "Sistemas e plataformas", "/servicos#sistemas"),
  link("sv-saas", "SaaS e CRM", "/servicos#saas-crm"),
  link("sv-integracoes", "Integrações e dados", "/servicos#integracoes"),
  link("sv-motion", "Motion, WebGL e 3D", "/servicos#motion"),
];

const navGroupsRaw: NavGroup[] = [
  {
    id: "servicos", label: "Serviços", align: "left", side: "left", split: 3,
    items: [link("sv-todos", "Todos os serviços", "/servicos"), ...servicos, link("sv-modelos", "Modelos de sites", "/modelos")],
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
      { icon: "press", label: "Atendimento", detail: "Todo o Brasil", link: link("co-base", "Atendimento", "/contato#atendimento") },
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
  apoio: "A Syntropic Studio é um estúdio brasileiro que constrói o produto inteiro: estratégia, marca, interface e código.",
};

export const sintropia = {
  titulo: "Sintropia",
  texto: "Sintropia é a tendência de um sistema a se organizar. É o nosso critério: menos ruído, mais sentido, com tecnologia a serviço das pessoas.",
};
export const heroCta = link("sintropia-cta", "Conheça o estúdio", "/sobre");

export interface DestaqueLinha { label: string; valor: string; link?: SiteLinkDef }
export interface Destaque { eyebrow: string; titulo: string; texto: string; link: SiteLinkDef; linhas: DestaqueLinha[]; cta: string }
/** Novidades (função dos "Announcements" da referência): vazio até existirem anúncios reais com data. Com a lista vazia a seção não aparece. */
/* 08/11/2026 (Henrique pediu que a home diga o que o estúdio faz): as três frentes de /servicos, no lugar dos anúncios da referência. Sem preço. */
const conversa = (id: string, assunto: string) => link(id, "Conversar no WhatsApp", `${WA}?text=${encodeURIComponent(`Olá! Quero conversar sobre ${assunto}.`)}`);
export const destaques: Destaque[] = [
  { eyebrow: "Sites", titulo: "Sites que trazem clientes", texto: "Site institucional, loja virtual ou página de campanha, rápido no celular e pronto para aparecer no Google.",
    link: link("dq-sites", "Sites", "/servicos#sites"), cta: "Ver o que inclui",
    linhas: [{ label: "Para", valor: "Negócios locais e marcas" }, { label: "Orçamento", valor: "Sem compromisso", link: conversa("dq-sites-wa", "um site") }] },
  { eyebrow: "Sistemas", titulo: "Sistemas sob medida", texto: "Agendamento, portal do cliente, painel de gestão e relatórios, desenhados para o jeito que a sua empresa trabalha.",
    link: link("dq-sistemas", "Sistemas", "/servicos#sistemas"), cta: "Ver o que inclui",
    linhas: [{ label: "Para", valor: "Rotinas que vivem em planilha" }, { label: "Orçamento", valor: "Sem compromisso", link: conversa("dq-sistemas-wa", "um sistema") }] },
  { eyebrow: "SaaS e CRM", titulo: "Produtos e CRM", texto: "Produtos por assinatura e CRMs com funil, automações e cobrança, da primeira versão ao crescimento.",
    link: link("dq-saas", "SaaS e CRM", "/servicos#saas-crm"), cta: "Ver o que inclui",
    linhas: [{ label: "Para", valor: "Quem vende e acompanha clientes" }, { label: "Orçamento", valor: "Sem compromisso", link: conversa("dq-saas-wa", "um SaaS ou CRM") }] },
];

/**
 * "Como pensamos" (função do "Learn more" da referência: páginas permanentes de valores, sem tom de venda). Arte do catálogo de syntropic-studio (codex/consolidar-arte-original @ 2da9e00),
 * copiada sem alteração; `estado` vem do catalogo.json e aparece no card enquanto não houver aprovação do Henrique.
 */
export interface LearnCard { category: SiteLinkDef; link: SiteLinkDef; title: string; body: string; image?: string; alt: string; estado?: "referencia-aprovada" | "estudo-em-revisao" }
/**
 * Imagens editoriais (estilo da referência: colagem de arquivo, blocos de cor, 4:5 em sangria) pedidas ao Codex na issue #59.
 * Decisão do Henrique em 07/11/2026: sem desenhos de traço na home; imagens REAIS de domínio público pesquisadas por Claude 02
 * (Wikimedia Commons) e escolhidas por ele. Fonte, autor, licença e SHA-256 em public/syntropic/editorial/creditos.json.
 */
const ED = "/syntropic/editorial";
/** Peças do mosaico do palco, na ordem de leitura (mistura cor, gravura, foto e objeto, como a grade da referência). */
/**
 * Palco: 17 peças de temas misturados (escolha do Henrique, 07/11/2026: "diversifique, não tudo de um sentido"),
 * mais 2 de reserva que entram nas trocas. As 14 primeiras aparecem também no celular.
 */
/* 07/11/2026: Byrne (8), estojo (12) e prumos (13) trocados por Chevreul (30), Haeckel Phaeodaria (24) e Blossfeldt (21), a pedido do Henrique */
export const palco = [30, 26, 18, 6, 28, 24, 3, 23, 19, 17, 25, 5, 22, 27, 21, 29, 20].map((n) => `${ED}/palco-${n}.jpg`);
/* reserva das trocas: Haeckel Spumellaria e Blossfeldt Acanthus */
export const palcoReserva = [2, 4].map((n) => `${ED}/palco-${n}.jpg`);
export const learnMore: LearnCard[] = [
  { category: link("lm-produto-cat", "Método", "/sobre#produto-inteiro"), link: link("lm-produto", "Produto inteiro", "/sobre#produto-inteiro"), title: "Produto inteiro", body: "Estratégia, marca, interface e código pensados juntos, no mesmo estúdio.", image: `${ED}/produto-inteiro.jpg`, alt: "" },
  { category: link("lm-durar-cat", "Qualidade", "/sobre#feito-para-durar"), link: link("lm-durar", "Feito para durar", "/sobre#feito-para-durar"), title: "Feito para durar", body: "Sites e sistemas que carregam rápido, crescem com o negócio e têm o acabamento de quem pensa em produto.", image: `${ED}/feito-para-durar.jpg`, alt: "" },
  { category: link("lm-clareza-cat", "Comunicação", "/sobre#clareza"), link: link("lm-clareza", "Clareza antes de tudo", "/sobre#clareza"), title: "Clareza antes de tudo", body: "Um jeito simples e direto de explicar cada escolha, sem jargão, para você decidir com segurança.", image: `${ED}/clareza.jpg`, alt: "" },
  { category: link("lm-brasil-cat", "Atendimento", "/sobre#todo-o-brasil"), link: link("lm-brasil", "Para todo o Brasil", "/sobre#todo-o-brasil"), title: "Para todo o Brasil", body: "Atendimento a distância, para negócios de qualquer lugar do país.", image: `${ED}/todo-o-brasil.jpg`, alt: "" },
];

/* ───────── footer e menu ───────── */
export interface FooterGroup { id: string; label: string; items: SiteLinkDef[]; privacy?: boolean }
export const footerGroups: FooterGroup[] = [
  { id: "servicos", label: "Serviços", items: [link("f-sv-todos", "Todos os serviços", "/servicos"), ...servicos.map((s) => ({ ...s, id: `f-${s.id}` }))] },
  { id: "como-trabalhamos", label: "Como trabalhamos", items: [link("f-ct-processo", "Do conceito ao produto no ar", "/como-trabalhamos"), link("f-ct-diag", "Diagnóstico grátis", "/como-trabalhamos#diagnostico")] },
  { id: "estudio", label: "Estúdio", items: [link("f-modelos", "Modelos", "/modelos"), link("f-sobre", "Sobre o estúdio", "/sobre"), link("f-fundador", "Fundador", "/sobre#fundador"), link("f-contato", "Contato", "/contato")] },
  { id: "termos", label: "Termos e políticas", items: [link("f-privacidade", "Política de privacidade", "/privacidade"), link("f-termos", "Termos de uso", "/termos")] },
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
export interface MenuNewsItem { date: string; title: string; category?: SiteLinkDef; link: SiteLinkDef; image?: string }
export const menuNews: MenuNewsItem[] = learnMore.map((c) => ({ date: c.category.label, title: c.title, link: { ...c.link, id: `menu-${c.link.id}` }, image: c.image }));
export const menuActions = [link("menu-whatsapp", "Me chama no WhatsApp", WA)];
