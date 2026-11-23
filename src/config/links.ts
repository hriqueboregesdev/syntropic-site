/**
 * Links, menu e rodapé do site da Syntropic Studio (marca v6).
 * Textos e preços seguem syntropic-studio/contexto/DECISOES.md; preço só no CONFIG de src/lib/briefing/core.js.
 * Limpo em 23/11/2026: saíram os dados do site antigo que nenhuma página usava (menus editoriais, frentes e idiomas).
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
  /** linha de apoio no painel do menu */
  desc?: string;
  /** imagem mostrada no painel do menu quando o link está em foco */
  img?: string;
  /** ícone próprio da marca v6 mostrado no painel do menu */
  icone?: string;
}

/** Rotas internas já construídas: o link vai direto para elas (com âncora, se houver). As demais seguem para /destino-pendente. */
export const ROTAS_IMPLEMENTADAS = ["/", "/sobre", "/servicos", "/servicos/site", "/servicos/perfil-no-google", "/servicos/whatsapp-business", "/quanto-custa-um-site", "/criacao-de-sites-em-passos-mg", "/contato", "/como-trabalhamos", "/modelos", "/privacidade", "/termos", "/acessibilidade", "/seguranca"];
const implementada = (original: string) => ROTAS_IMPLEMENTADAS.includes(original.split("#")[0]);
/** Links externos liberados: canais públicos do estúdio. */
const externoLiberado = (original: string) => /^(https:\/\/(wa\.me|instagram\.com|www\.tiktok\.com)\/|mailto:contato@syntropicstudio\.com\.br)/.test(original);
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
  /** frase e imagem do painel do menu */
  intro?: string;
  imagem?: string;
}

/* ───────── contato ───────── */
export const WHATSAPP = "+55 35 98403-8390";
const WA_NUMERO = "https://wa.me/5535984038390";
/** Todo link de WhatsApp abre com uma mensagem pronta; a pessoa só completa e envia. */
export const waComTexto = (texto: string) => `${WA_NUMERO}?text=${encodeURIComponent(texto)}`;
export const WA = waComTexto("Olá! Vim pelo site da Syntropic Studio e quero conversar sobre a minha empresa.");
/** WhatsApp real: abre o wa.me em nova aba no site publicado. */
export const linkWhatsApp = link("pg-whatsapp", "WhatsApp", WA);

export const home = link("home", "Syntropic Studio", "/");
export const newsLink = link("sobre", "Sobre", "/sobre");
export const linkContato = link("pg-contato", "Contato", "/contato");
export const linkServicos = link("pg-servicos", "Serviços", "/servicos");
/** Cada modelo aberto em página própria: rota preparada (/modelos/<id>), não implementada até o fundador aprovar publicar o modelo. */
export const linkEmail = link("pg-email", "E-mail", "mailto:contato@syntropicstudio.com.br");
export const linkInstagram = link("pg-instagram", "Instagram", "https://instagram.com/syntropicstudio");
export const linkTiktok = link("pg-tiktok", "TikTok", "https://www.tiktok.com/@syntropic.studio");

/* Menu v6 (17/11/2026; atualizado em 19/11/2026 com os três serviços, os preços e o Em breve). Telas dos modelos só na home e em /modelos (pedido do Henrique). */
const ic = (l: SiteLinkDef, desc: string, icone: string, img?: string): SiteLinkDef => ({ ...l, desc, icone, img });
const navGroupsRaw: NavGroup[] = [
  {
    id: "servicos", label: "Serviço", align: "left", side: "left",
    intro: "Site, Perfil no Google e WhatsApp Business, com preços abertos.",
    items: [
      ic(link("sv-site", "O site", "/servicos/site"), "Páginas, textos e o que vai em cada uma.", "servico"),
      ic(link("sv-google", "Google", "/servicos/perfil-no-google"), "Perfil da Empresa completo e verificado.", "pino"),
      ic(link("sv-whatsapp", "WhatsApp Business", "/servicos/whatsapp-business"), "Perfil, respostas prontas e catálogo.", "whatsapp"),
      ic(link("sv-precos", "Preços e planos", "/servicos#precos"), "Monte o seu plano e veja o total na hora.", "camadas"),
      ic(link("sv-em-breve", "Em breve", "/servicos#em-breve"), "Os próximos serviços, com inteligência artificial.", "lampada"),
    ],
  },
  {
    id: "como-trabalhamos", label: "Como funciona", align: "left", side: "left",
    intro: "Do primeiro contato ao site no ar.",
    items: [
      ic(link("ct-processo", "O processo", "/como-trabalhamos"), "Conversa, briefing, criação, revisão e publicação.", "como-funciona"),
      ic(link("ct-perguntas", "Perguntas frequentes", "/como-trabalhamos#perguntas"), "Prazo, valor e atendimento.", "pergunta"),
    ],
  },
  {
    id: "contato", label: "Contato", align: "right", side: "right",
    intro: "Fale direto com a equipe que vai cuidar do seu projeto.",
    items: [
      ic(link("co-whatsapp", "WhatsApp", WA), "Fale direto com o estúdio", "whatsapp"),
      ic(link("co-email", "E-mail", "mailto:contato@syntropicstudio.com.br"), "contato@syntropicstudio.com.br", "envelope"),
      ic(link("co-contato", "Todos os canais", "/contato"), "Instagram, TikTok e atendimento.", "sobre"),
    ],
  },
];

export const navGroups: NavGroup[] = navGroupsRaw.map((g) => (g.columns ? { ...g, items: g.columns.flatMap((c) => c.items) } : g));

/* ───────── home ───────── */
export const hero = {
  titulo: "Sua empresa, encontrada e escolhida.",
  apoio: "Criamos sites e organizamos a presença no Google e no WhatsApp de empresas que querem ser encontradas por quem procura e escolhidas por quem compara.",
};

/* ───────── rodapé ───────── */
export interface FooterGroup { id: string; label: string; items: SiteLinkDef[] }
/* Rodapé refeito em 19/11/2026 (pedido do Henrique): mesmo visual, links das páginas novas, cada um levando à seção certa. */
export const footerGroups: FooterGroup[] = [
  { id: "servicos", label: "Serviço", items: [link("f-sv-site", "Site para empresas", "/servicos/site"), link("f-sv-google", "Perfil no Google", "/servicos/perfil-no-google"), link("f-sv-whatsapp", "WhatsApp Business", "/servicos/whatsapp-business"), link("f-sv-precos", "Quanto custa um site", "/quanto-custa-um-site"), link("f-sv-assistencia", "Assistência mensal", "/servicos#assistencia"), link("f-sv-faq", "Perguntas", "/servicos#sn-faq")] },
  { id: "como-funciona", label: "Como funciona", items: [link("f-cf-etapas", "As cinco etapas", "/como-trabalhamos#cf-etapas"), link("f-cf-faq", "Perguntas frequentes", "/como-trabalhamos#cf-faq")] },
  { id: "estudio", label: "Estúdio", items: [link("f-sobre", "Sobre", "/sobre"), link("f-sb-nome", "Por que Syntropic", "/sobre#sb-nome"), link("f-sb-combinado", "O combinado", "/sobre#sb-combinado"), link("f-modelos", "Modelos", "/modelos"), link("f-passos", "Passos e região", "/criacao-de-sites-em-passos-mg")] },
  { id: "contato", label: "Contato", items: [link("f-ct-whatsapp", "WhatsApp", WA), link("f-ct-email", "E-mail", "mailto:contato@syntropicstudio.com.br"), link("f-ct-monte", "Monte a sua mensagem", "/contato#ct-monte")] },
  { id: "termos", label: "Termos e políticas", items: [link("f-privacidade2", "Política de privacidade", "/privacidade"), link("f-termos2", "Termos de uso", "/termos"), link("f-acess", "Acessibilidade", "/acessibilidade"), link("f-seg", "Segurança", "/seguranca")] },
];

export const footerMission = "A Syntropic Studio é uma startup brasileira de tecnologia e inovação. Nossa missão é dar ordem ao que é complexo, para que empresas de qualquer tamanho cresçam com clareza e a tecnologia sirva às pessoas.";
