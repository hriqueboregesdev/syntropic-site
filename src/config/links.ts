/**
 * Navegação e conteúdo do site oficial da Syntropic Studio. A estrutura segue a home de referência,
 * que serve de referência editorial (preservada nas tags `referencia-syntropic-home*`).
 * Textos tirados de syntropic-studio: TEXTOS-RASCUNHO.md (hero, bio e proposta v5 aprovados; "Sobre o estúdio" v3)
 * e VOZ-DA-MARCA.md (CTAs). Nada inventado: sem clientes, números ou notícias.
 *
 * Rotas internas PREPARADAS (ainda não implementadas, aguardam aprovação):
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

/* ───────── fatos reais (TEXTOS-RASCUNHO.md · DESIGN-SYSTEM.md) ───────── */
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
export const linkModelo = (id: string, nome: string) => link(`modelo-${id}`, nome, `/modelos/${id}`);
/** Modelo já construído e servido pelo próprio site (página estática em public/modelos-demo). */
export const linkDemo = (id: string, nome: string, caminho: string): SiteLinkDef => ({ id: `demo-${id}`, label: nome, original: caminho, kind: "interno", local: caminho, status: "implementada" });

const TP = "/syntropic/editorial/topo";
const AC = "/syntropic/editorial/acervo";
const ctx = (l: SiteLinkDef, desc: string, img?: string): SiteLinkDef => ({ ...l, desc, img });

/* Frentes do estúdio, nomeadas pelo que mudam no negócio (revisão de 09/11/2026). */
export const servicos = [
  ctx(link("sv-presenca", "Presença", "/servicos#presenca"), "Como a sua empresa é vista e escolhida.", `${TP}/palco-2.webp`),
  ctx(link("sv-operacao", "Operação", "/servicos#operacao"), "Como o trabalho acontece por dentro.", `${TP}/palco-3.webp`),
  ctx(link("sv-crescimento", "Crescimento", "/servicos#crescimento"), "Como cada cliente volta e indica.", `${TP}/palco-4.webp`),
  ctx(link("sv-conexoes", "Conexões", "/servicos#conexoes"), "Como as suas ferramentas conversam.", `${TP}/palco-17.webp`),
  ctx(link("sv-experiencia", "Experiência", "/servicos#experiencia"), "O que faz alguém lembrar de você.", `${TP}/palco-21.webp`),
];
export const linkFrente = (id: string, nome: string) => link(`fr-${id}`, nome, `/servicos#${id}`);
export const linkWhatsAppCom = (texto: string) => link("pg-wa-texto", "WhatsApp", waComTexto(texto));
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

/* Idiomas: PT é o principal; EN e ES ficam preparados (traduções a validar com o fundador). */
export const idiomas = [
  { code: "pt", label: "Português", link: link("lang-pt", "Português", "/") },
  { code: "en", label: "English", link: link("lang-en", "English", "/en") },
  { code: "es", label: "Español", link: link("lang-es", "Español", "/es") },
];

/* ───────── home ───────── */
export const hero = {
  titulo: "Sua empresa, encontrada e escolhida.",
  apoio: "Criamos sites e organizamos a presença no Google e no WhatsApp de empresas que querem ser encontradas por quem procura e escolhidas por quem compara.",
};

export const sintropia = {
  titulo: "Sintropia",
  texto: "Sintropia é a tendência de um sistema a se organizar. É o nosso critério: menos ruído, mais sentido, com tecnologia a serviço das pessoas.",
};
export const heroCta = link("sintropia-cta", "Conheça o estúdio", "/sobre");
/** Segundo caminho no palco da home: porta de entrada para o negócio local (10/11/2026). */
export const localCta = link("sintropia-local", "Tenho um negócio local", "/servicos"); /* /negocios-locais foi apagada em 19/11/2026 */

export interface Destaque { eyebrow: string; titulo: string; texto: string; link: SiteLinkDef; entregas: string[]; imagem: string; cta: string }
export const destaquesFrase = "Construímos a forma como empresas aparecem, operam e crescem.";
/* Três frentes nomeadas pelo efeito no negócio, nunca pelo tipo de entrega (pedido de 09/11/2026). */
export const destaques: Destaque[] = [
  { eyebrow: "Presença", titulo: "Como a sua empresa é vista?", texto: "Uma marca que se reconhece de longe e uma presença digital que explica, convence e abre a conversa.",
    link: link("dq-presenca", "Presença", "/servicos#presenca"), cta: "Conhecer a frente", imagem: `${AC}/farol-green-cape.webp`,
    entregas: ["Posicionamento e narrativa", "Identidade visual", "Experiência digital de marca"] },
  { eyebrow: "Operação", titulo: "Como o trabalho acontece por dentro?", texto: "O que hoje depende de planilha, memória e mensagem ganha uma ferramenta desenhada para o jeito da sua equipe.",
    link: link("dq-operacao", "Operação", "/servicos#operacao"), cta: "Conhecer a frente", imagem: `${AC}/oficina-encyclopedie.webp`,
    entregas: ["Agendas e fluxos de atendimento", "Portais para clientes", "Painéis e relatórios"] },
  { eyebrow: "Crescimento", titulo: "Como cada cliente volta?", texto: "Da primeira conversa à renovação: a jornada comercial fica visível, medida e pronta para ganhar escala.",
    link: link("dq-crescimento", "Crescimento", "/servicos#crescimento"), cta: "Conhecer a frente", imagem: `${AC}/girassol-hortus.webp`,
    entregas: ["Jornada comercial", "Receita recorrente", "Indicadores do negócio"] },
];

/**
 * "Como pensamos" (função do "Learn more" da referência: páginas permanentes de valores, sem tom de venda). Arte do catálogo de syntropic-studio (codex/consolidar-arte-original @ 2da9e00),
 * copiada sem alteração; `estado` vem do catalogo.json e aparece no card enquanto não houver aprovação.
 */
export interface LearnCard { category: SiteLinkDef; link: SiteLinkDef; title: string; body: string; image?: string; alt: string; estado?: "referencia-aprovada" | "estudo-em-revisao" }
/**
 * Imagens editoriais (estilo da referência: colagem de arquivo, blocos de cor, 4:5 em sangria) pedidas ao Codex na issue #59.
 * Decisão em 07/11/2026: sem desenhos de traço na home; imagens REAIS de domínio público pesquisadas por Claude 02
 * (Wikimedia Commons) e escolhidas por ele. Fonte, autor, licença e SHA-256 em public/syntropic/editorial/creditos.json.
 */
const ED = "/syntropic/editorial";
/** Peças do mosaico do palco, na ordem de leitura (mistura cor, gravura, foto e objeto, como a grade da referência). */
/**
 * Palco: 17 peças de temas misturados (escolha, 07/11/2026: "diversifique, não tudo de um sentido"),
 * mais 2 de reserva que entram nas trocas. As 14 primeiras aparecem também no celular.
 */
const PA = `${ED}/palco`;
/* Revisão de 09/11/2026: imagens que falam de sistema, ordem, luz e rede; a patente colorizada saiu a pedido. */
export const palco = [`${PA}/neuronios.jpg`, `${AC}/05-empty-quarter.webp`, `${PA}/klint-altar.jpg`, `${ED}/palco-6.jpg`, `${AC}/08-azurite-and-malachite.webp`, `${PA}/cartoes-jacquard.jpg`, `${AC}/07-icelandic-tiger.webp`, `${PA}/orquidea-1.jpg`, `${PA}/kandinsky-8.jpg`, `${AC}/10-marey.webp`, `${PA}/harmonografo.jpg`, `${ED}/palco-24.jpg`, `${PA}/rio-mackenzie.jpg`, `${PA}/mondrian.jpg`, `${PA}/klint-retabulo.jpg`, `${AC}/06-namib-desert.webp`, `${PA}/cortex-cajal.jpg`];
export const learnMore: LearnCard[] = [
  { category: link("lm-produto-cat", "Método", "/sobre#produto-inteiro"), link: link("lm-produto", "Produto inteiro", "/sobre#produto-inteiro"), title: "Produto inteiro", body: "Estratégia, marca, interface e código pensados juntos, como uma oficina em que cada etapa conhece a seguinte.", image: `${AC}/09-klee.webp`, alt: "Pintura de Paul Klee: jardins e templos construídos em planos geométricos de cor" },
  { category: link("lm-durar-cat", "Qualidade", "/sobre#feito-para-durar"), link: link("lm-durar", "Feito para durar", "/sobre#feito-para-durar"), title: "Feito para durar", body: "Estrutura antes de enfeite: o que construímos carrega rápido, aguenta o crescimento e envelhece bem.", image: "/syntropic/editorial/grande/imprensa.jpg", alt: "Prancha da Encyclopédie: oficina de tipografia e tipos móveis de metal alinhados" },
  { category: link("lm-clareza-cat", "Comunicação", "/sobre#clareza"), link: link("lm-clareza", "Clareza antes de tudo", "/sobre#clareza"), title: "Clareza antes de tudo", body: "Um jeito simples e direto de explicar cada escolha, sem jargão, para você decidir com segurança.", image: `${AC}/12-mar.webp`, alt: "Aquarela de um horizonte calmo sobre o mar ao entardecer" },
  { category: link("lm-brasil-cat", "Atendimento", "/sobre#todo-o-brasil"), link: link("lm-brasil", "Para todo o Brasil", "/sobre#todo-o-brasil"), title: "Para todo o Brasil", body: "Atendimento a distância, para negócios de qualquer lugar do país.", image: `${AC}/11-onda.webp`, alt: "Fotografia antiga de uma onda quebrando sob um céu carregado" },
];

/* ───────── footer e menu ───────── */
export interface FooterGroup { id: string; label: string; items: SiteLinkDef[] }
/* Rodapé refeito em 19/11/2026 (pedido do Henrique): mesmo visual, links das páginas novas, cada um levando à seção certa. */
export const footerGroups: FooterGroup[] = [
  { id: "servicos", label: "Serviço", items: [link("f-sv-site", "Site para empresas", "/servicos/site"), link("f-sv-google", "Perfil no Google", "/servicos/perfil-no-google"), link("f-sv-whatsapp", "WhatsApp Business", "/servicos/whatsapp-business"), link("f-sv-precos", "Quanto custa um site", "/quanto-custa-um-site"), link("f-sv-assistencia", "Assistência mensal", "/servicos#assistencia"), link("f-sv-faq", "Perguntas", "/servicos#sn-faq")] },
  { id: "como-funciona", label: "Como funciona", items: [link("f-cf-etapas", "As cinco etapas", "/como-trabalhamos#cf-etapas"), link("f-cf-faq", "Perguntas frequentes", "/como-trabalhamos#cf-faq")] },
  { id: "estudio", label: "Estúdio", items: [link("f-sobre", "Sobre", "/sobre"), link("f-sb-nome", "Por que Syntropic", "/sobre#sb-nome"), link("f-sb-combinado", "O combinado", "/sobre#sb-combinado"), link("f-modelos", "Modelos", "/modelos"), link("f-passos", "Passos e região", "/criacao-de-sites-em-passos-mg")] },
  { id: "contato", label: "Contato", items: [link("f-ct-whatsapp", "WhatsApp", WA), link("f-ct-email", "E-mail", "mailto:contato@syntropicstudio.com.br"), link("f-ct-monte", "Monte a sua mensagem", "/contato#ct-monte")] },
  { id: "termos", label: "Termos e políticas", items: [link("f-privacidade2", "Política de privacidade", "/privacidade"), link("f-termos2", "Termos de uso", "/termos"), link("f-acess", "Acessibilidade", "/acessibilidade"), link("f-seg", "Segurança", "/seguranca")] },
];

export interface MenuGroup { id: string; label: string; columns: SiteLinkDef[][] }
const half = (items: SiteLinkDef[]) => [items.filter((_, i) => i % 2 === 0), items.filter((_, i) => i % 2 === 1)];
export const menuGroups: MenuGroup[] = footerGroups.map((g) => ({ id: g.id, label: g.label, columns: g.items.length > 3 ? half(g.items) : [g.items] }));

export const footerFrase = "Damos ordem ao que é complexo.";
export const footerApoio = "Conte o que a sua empresa precisa resolver. A primeira conversa é sem compromisso.";
export const linkPrivacidade = link("f-privacidade", "Privacidade", "/privacidade");
export const linkTermos = link("f-termos", "Termos", "/termos");
export const footerMissionTitle = "Nossa missão";
export const footerMission = "A Syntropic Studio é uma startup brasileira de tecnologia e inovação. Nossa missão é dar ordem ao que é complexo, para que empresas de qualquer tamanho cresçam com clareza e a tecnologia sirva às pessoas.";
export const footerContactTitle = "Fale com a gente";
export const footerLogin = [link("ft-wa", "WhatsApp", WA), link("ft-email", "E-mail", "mailto:contato@syntropicstudio.com.br")];
export const socials: SiteLinkDef[] = [];

/** Cards da coluna lateral do menu em tela cheia: as mesmas páginas de "Conheça" (não há notícias inventadas). */
export interface MenuNewsItem { date: string; title: string; category?: SiteLinkDef; link: SiteLinkDef; image?: string }
const MN = "/syntropic/editorial/menu";
export const menuNews: MenuNewsItem[] = [
  { date: "Estúdio", title: "Por que nos chamamos Syntropic", link: link("mn-sintropia", "Por que nos chamamos Syntropic", "/sobre#sintropia"), image: `${MN}/sat-gelo.jpg` },
  { date: "Presença", title: "O que o cliente vê antes da primeira conversa", link: link("mn-presenca", "O que o cliente vê antes da primeira conversa", "/servicos#presenca"), image: `${MN}/klint-triangulo.jpg` },
  { date: "Operação", title: "Quando a planilha deixa de dar conta", link: link("mn-operacao", "Quando a planilha deixa de dar conta", "/servicos#operacao"), image: `${MN}/oficio-estrutura.jpg` },
  { date: "Crescimento", title: "O caminho entre a primeira venda e a renovação", link: link("mn-crescimento", "O caminho entre a primeira venda e a renovação", "/servicos#crescimento"), image: `${MN}/delta-infra.jpg` },
  { date: "Compromissos", title: "O combinado entre o estúdio e o cliente", link: link("mn-combinado", "O combinado entre o estúdio e o cliente", "/sobre#combinado"), image: `${MN}/conchas.jpg` },
  { date: "Modelos", title: "Aberturas criadas pelo estúdio", link: link("mn-modelos", "Aberturas criadas pelo estúdio", "/modelos"), image: `${MN}/kandinsky-preto.jpg` },
];
export const menuActions = [link("menu-whatsapp", "Falar no WhatsApp", WA), link("menu-contato", "Contato", "/contato")];
