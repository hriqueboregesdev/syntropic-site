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
}

/** Rotas internas já construídas: o link vai direto para elas (com âncora, se houver). As demais seguem para /destino-pendente. */
export const ROTAS_IMPLEMENTADAS = ["/", "/sobre", "/servicos", "/contato", "/como-trabalhamos", "/modelos", "/privacidade", "/termos", "/diagnostico", "/acessibilidade", "/seguranca"];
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
const WA = "https://wa.me/5535984038390";
/** WhatsApp real: abre o wa.me em nova aba no site publicado. */
export const linkWhatsApp = link("pg-whatsapp", "WhatsApp", WA);

export const home = link("home", "Syntropic Studio", "/");
export const newsLink = link("sobre", "Sobre", "/sobre");
export const linkContato = link("pg-contato", "Contato", "/contato");
/** Cada modelo aberto em página própria: rota preparada (/modelos/<id>), não implementada até o fundador aprovar publicar o modelo. */
export const linkModelo = (id: string, nome: string) => link(`modelo-${id}`, nome, `/modelos/${id}`);
/** Modelo já construído e servido pelo próprio site (página estática em public/modelos-demo). */
export const linkDemo = (id: string, nome: string, caminho: string): SiteLinkDef => ({ id: `demo-${id}`, label: nome, original: caminho, kind: "interno", local: caminho, status: "implementada" });

const GR = "/syntropic/editorial/grande";
const ctx = (l: SiteLinkDef, desc: string, img?: string): SiteLinkDef => ({ ...l, desc, img });

/* Frentes do estúdio, nomeadas pelo que mudam no negócio (revisão de 09/11/2026). */
export const servicos = [
  ctx(link("sv-presenca", "Presença", "/servicos#presenca"), "Como a sua empresa é vista e escolhida.", `${GR}/lente-farol.jpg`),
  ctx(link("sv-operacao", "Operação", "/servicos#operacao"), "Como o trabalho acontece por dentro.", `${GR}/memoria-nucleo.jpg`),
  ctx(link("sv-crescimento", "Crescimento", "/servicos#crescimento"), "Como cada cliente volta e indica.", `${GR}/delta-lena.jpg`),
  ctx(link("sv-conexoes", "Conexões", "/servicos#conexoes"), "Como as suas ferramentas conversam.", `${GR}/carta-minard.jpg`),
  ctx(link("sv-experiencia", "Experiência", "/servicos#experiencia"), "O que faz alguém lembrar de você.", `${GR}/galope.jpg`),
];
export const linkDiagnostico = link("pg-diagnostico", "Diagnóstico grátis", "/diagnostico");
export const linkFrente = (id: string, nome: string) => link(`fr-${id}`, nome, `/servicos#${id}`);
export const linkWhatsAppCom = (texto: string) => link("pg-wa-texto", "WhatsApp", `${WA}?text=${encodeURIComponent(texto)}`);
export const linkEmail = link("pg-email", "E-mail", "mailto:contato@syntropicstudio.com.br");
export const linkInstagram = link("pg-instagram", "Instagram", "https://instagram.com/syntropicstudio");
export const linkTiktok = link("pg-tiktok", "TikTok", "https://www.tiktok.com/@syntropic.studio");

const navGroupsRaw: NavGroup[] = [
  {
    id: "servicos", label: "Serviços", align: "left", side: "left",
    intro: "Construímos a forma como empresas aparecem, operam e crescem.", imagem: `${GR}/memoria-nucleo.jpg`,
    items: [...servicos, ctx(link("sv-modelos", "Modelos", "/modelos"), "Aberturas criadas pelo estúdio.", `${GR}/floresta.jpg`), ctx(link("sv-todos", "Ver todas as frentes", "/servicos"), "O que cada uma entrega.", `${GR}/imprensa.jpg`)],
  },
  {
    id: "como-trabalhamos", label: "Como trabalhamos", align: "left", side: "left",
    intro: "Do primeiro diagnóstico ao produto em uso, sem etapa escondida.", imagem: `${GR}/carta-minard.jpg`,
    items: [
      ctx(link("ct-processo", "O processo", "/como-trabalhamos"), "Três etapas, cada uma com aprovação.", `${GR}/imprensa.jpg`),
      ctx(link("ct-diagnostico", "Diagnóstico grátis", "/diagnostico"), "Cinco perguntas para saber por onde começar.", `${GR}/carta-minard.jpg`),
      ctx(link("ct-perguntas", "Perguntas frequentes", "/como-trabalhamos#perguntas"), "Prazo, valor e atendimento.", `${GR}/basic-isotype.jpg`),
    ],
  },
  {
    id: "contato", label: "Contato", align: "right", side: "right",
    intro: "Uma conversa direta, com quem vai cuidar do projeto.", imagem: `${GR}/floresta.jpg`,
    items: [
      ctx(link("co-whatsapp", "WhatsApp", WA), WHATSAPP),
      ctx(link("co-email", "E-mail", "mailto:contato@syntropicstudio.com.br"), "contato@syntropicstudio.com.br"),
      ctx(link("co-instagram", "Instagram", "https://instagram.com/syntropicstudio"), "@syntropicstudio"),
      ctx(link("co-contato", "Todos os canais", "/contato"), "Atendimento em todo o Brasil."),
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
  titulo: "Design e tecnologia com propósito.",
  apoio: "A Syntropic Studio é um estúdio brasileiro que constrói o produto inteiro: estratégia, marca, interface e código.",
};

export const sintropia = {
  titulo: "Sintropia",
  texto: "Sintropia é a tendência de um sistema a se organizar. É o nosso critério: menos ruído, mais sentido, com tecnologia a serviço das pessoas.",
};
export const heroCta = link("sintropia-cta", "Conheça o estúdio", "/sobre");

export interface Destaque { eyebrow: string; titulo: string; texto: string; link: SiteLinkDef; entregas: string[]; imagem: string; cta: string }
export const destaquesFrase = "Construímos a forma como empresas aparecem, operam e crescem.";
/* Três frentes nomeadas pelo efeito no negócio, nunca pelo tipo de entrega (pedido de 09/11/2026). */
export const destaques: Destaque[] = [
  { eyebrow: "Presença", titulo: "Como a sua empresa é vista?", texto: "Uma marca que se reconhece de longe e uma presença digital que explica, convence e abre a conversa.",
    link: link("dq-presenca", "Presença", "/servicos#presenca"), cta: "Conhecer a frente", imagem: `${GR}/lente-farol.jpg`,
    entregas: ["Posicionamento e narrativa", "Identidade visual", "Experiência digital de marca"] },
  { eyebrow: "Operação", titulo: "Como o trabalho acontece por dentro?", texto: "O que hoje depende de planilha, memória e mensagem ganha uma ferramenta desenhada para o jeito da sua equipe.",
    link: link("dq-operacao", "Operação", "/servicos#operacao"), cta: "Conhecer a frente", imagem: `${GR}/memoria-nucleo.jpg`,
    entregas: ["Agendas e fluxos de atendimento", "Portais para clientes", "Painéis e relatórios"] },
  { eyebrow: "Crescimento", titulo: "Como cada cliente volta?", texto: "Da primeira conversa à renovação: a jornada comercial fica visível, medida e pronta para ganhar escala.",
    link: link("dq-crescimento", "Crescimento", "/servicos#crescimento"), cta: "Conhecer a frente", imagem: `${GR}/delta-lena.jpg`,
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
export const palco = [`${PA}/delta-lena.jpg`, `${PA}/neuronios.jpg`, `${PA}/klint-altar.jpg`, `${ED}/palco-6.jpg`, `${PA}/memoria-nucleo.jpg`, `${PA}/carta-minard.jpg`, `${ED}/palco-30.jpg`, `${PA}/orquidea-1.jpg`, `${PA}/kandinsky-8.jpg`, `${PA}/cartoes-jacquard.jpg`, `${PA}/lente-farol.jpg`, `${ED}/palco-24.jpg`, `${PA}/rio-mackenzie.jpg`, `${PA}/imprensa.jpg`, `${PA}/klint-retabulo.jpg`, `${ED}/palco-3.jpg`, `${PA}/galope.jpg`];
export const palcoReserva = [`${PA}/mondrian.jpg`, `${PA}/harmonografo.jpg`, `${PA}/luzes-terra.jpg`, `${PA}/basic-isotype.jpg`, `${PA}/ponte-salario.jpg`, `${PA}/floresta.jpg`, `${PA}/cortex-cajal.jpg`, `${PA}/orquidea-2.jpg`, `${ED}/palco-26.jpg`, `${ED}/palco-25.jpg`, `${ED}/palco-2.jpg`, `${ED}/palco-17.jpg`, `${ED}/palco-21.jpg`, `${ED}/palco-27.jpg`, `${ED}/palco-4.jpg`];
export const learnMore: LearnCard[] = [
  { category: link("lm-produto-cat", "Método", "/sobre#produto-inteiro"), link: link("lm-produto", "Produto inteiro", "/sobre#produto-inteiro"), title: "Produto inteiro", body: "Estratégia, marca, interface e código pensados juntos, como uma oficina em que cada etapa conhece a seguinte.", image: `${GR}/imprensa.jpg`, alt: "Prancha de oficina de impressão, com a bancada, as caixas de tipos e a página composta" },
  { category: link("lm-durar-cat", "Qualidade", "/sobre#feito-para-durar"), link: link("lm-durar", "Feito para durar", "/sobre#feito-para-durar"), title: "Feito para durar", body: "Estrutura antes de enfeite: o que construímos carrega rápido, aguenta o crescimento e envelhece bem.", image: `${GR}/ponte-salario.jpg`, alt: "Gravura de uma antiga ponte de pedra em arco, em Roma" },
  { category: link("lm-clareza-cat", "Comunicação", "/sobre#clareza"), link: link("lm-clareza", "Clareza antes de tudo", "/sobre#clareza"), title: "Clareza antes de tudo", body: "Um jeito simples e direto de explicar cada escolha, sem jargão, para você decidir com segurança.", image: `${GR}/basic-isotype.jpg`, alt: "Livro aberto com pictogramas que explicam regras de trânsito sem depender de palavras" },
  { category: link("lm-brasil-cat", "Atendimento", "/sobre#todo-o-brasil"), link: link("lm-brasil", "Para todo o Brasil", "/sobre#todo-o-brasil"), title: "Para todo o Brasil", body: "Atendimento a distância, para negócios de qualquer lugar do país.", image: `${ED}/todo-o-brasil.jpg`, alt: "Mapa antigo do Brasil" },
];

/* ───────── footer e menu ───────── */
export interface FooterGroup { id: string; label: string; items: SiteLinkDef[]; privacy?: boolean }
export const footerGroups: FooterGroup[] = [
  { id: "servicos", label: "Serviços", items: [...servicos.map((s) => ({ ...s, id: `f-${s.id}` })), link("f-sv-todos", "Todas as frentes", "/servicos")] },
  { id: "como-trabalhamos", label: "Como trabalhamos", items: [link("f-ct-processo", "O processo", "/como-trabalhamos"), link("f-ct-diag", "Diagnóstico grátis", "/diagnostico"), link("f-ct-projeto", "Projeto", "/como-trabalhamos#projeto"), link("f-ct-uso", "Em uso", "/como-trabalhamos#no-ar")] },
  { id: "estudio", label: "Estúdio", items: [link("f-sobre", "Sobre o estúdio", "/sobre"), link("f-sintropia", "O que é sintropia", "/sobre#sintropia"), link("f-modelos", "Modelos", "/modelos")] },
  { id: "compromissos", label: "Compromissos", items: [link("f-c-combinado", "O combinado", "/sobre#combinado"), link("f-c-produto", "Produto inteiro", "/sobre#produto-inteiro"), link("f-c-durar", "Feito para durar", "/sobre#feito-para-durar"), link("f-c-clareza", "Clareza antes de tudo", "/sobre#clareza")] },
  { id: "ajuda", label: "Ajuda", items: [link("f-faq", "Perguntas frequentes", "/como-trabalhamos#perguntas"), link("f-contato", "Canais de contato", "/contato"), link("f-atendimento", "Atendimento", "/contato#atendimento")] },
  { id: "termos", label: "Termos e políticas", items: [link("f-privacidade2", "Política de privacidade", "/privacidade"), link("f-termos2", "Termos de uso", "/termos"), link("f-acess", "Acessibilidade", "/acessibilidade"), link("f-seg", "Segurança", "/seguranca")] },
];

export interface MenuGroup { id: string; label: string; columns: SiteLinkDef[][]; privacy?: boolean }
const half = (items: SiteLinkDef[]) => [items.filter((_, i) => i % 2 === 0), items.filter((_, i) => i % 2 === 1)];
export const menuGroups: MenuGroup[] = footerGroups.map((g) => ({ id: g.id, label: g.label, privacy: g.privacy, columns: g.items.length > 3 ? half(g.items) : [g.items] }));

export const footerFrase = "Damos ordem ao que é complexo.";
export const footerApoio = "Conte o que a sua empresa precisa resolver. A primeira conversa é sem compromisso.";
export const linkPrivacidade = link("f-privacidade", "Privacidade", "/privacidade");
export const linkTermos = link("f-termos", "Termos", "/termos");
export const footerMissionTitle = "Nossa missão";
export const footerMission = "A Syntropic Studio é um estúdio brasileiro de design e tecnologia. Nossa missão é dar ordem ao que é complexo, para que empresas de qualquer tamanho cresçam com clareza e a tecnologia sirva às pessoas.";
export const footerContactTitle = "Fale com a gente";
export const footerLogin = [link("ft-wa", "WhatsApp", WA), link("ft-email", "E-mail", "mailto:contato@syntropicstudio.com.br")];
export const socials: SiteLinkDef[] = [];
export const cookiePolicy = link("cookie-policy", "aqui", "/privacidade");

/** Cards da coluna lateral do menu em tela cheia: as mesmas páginas de "Conheça" (não há notícias inventadas). */
export interface MenuNewsItem { date: string; title: string; category?: SiteLinkDef; link: SiteLinkDef; image?: string }
const MN = "/syntropic/editorial/menu";
export const menuNews: MenuNewsItem[] = [
  { date: "Estúdio", title: "Por que nos chamamos Syntropic", link: link("mn-sintropia", "Por que nos chamamos Syntropic", "/sobre#sintropia"), image: `${MN}/sat-gelo.jpg` },
  { date: "Presença", title: "O que o cliente vê antes da primeira conversa", link: link("mn-presenca", "O que o cliente vê antes da primeira conversa", "/servicos#presenca"), image: `${MN}/klint-triangulo.jpg` },
  { date: "Operação", title: "Quando a planilha deixa de dar conta", link: link("mn-operacao", "Quando a planilha deixa de dar conta", "/servicos#operacao"), image: `${MN}/oficio-estrutura.jpg` },
  { date: "Crescimento", title: "O caminho entre a primeira venda e a renovação", link: link("mn-crescimento", "O caminho entre a primeira venda e a renovação", "/servicos#crescimento"), image: `${MN}/delta-infra.jpg` },
  { date: "Processo", title: "Como funciona o diagnóstico grátis", link: link("mn-diagnostico", "Como funciona o diagnóstico grátis", "/diagnostico"), image: `${MN}/paris-minard.jpg` },
  { date: "Compromissos", title: "O combinado entre o estúdio e o cliente", link: link("mn-combinado", "O combinado entre o estúdio e o cliente", "/sobre#combinado"), image: `${MN}/conchas.jpg` },
  { date: "Modelos", title: "Aberturas criadas pelo estúdio", link: link("mn-modelos", "Aberturas criadas pelo estúdio", "/modelos"), image: `${MN}/kandinsky-preto.jpg` },
];
export const menuActions = [link("menu-whatsapp", "Falar no WhatsApp", WA), link("menu-diagnostico", "Diagnóstico grátis", "/diagnostico"), link("menu-contato", "Contato", "/contato")];
