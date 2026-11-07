/**
 * Configuração centralizada de navegação da home de anthropic.com (reconstrução local privada).
 * `original` é só referência documental: NUNCA vira href real. Destinos não implementados
 * apontam para /destino-pendente. Para ativar uma rota local, preencha `local` e `status`.
 * Capturado em 2026-11-02 de https://www.anthropic.com/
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
  items: SiteLinkDef[];
  /** colunas com título (Company, desde 2026-11-07) */
  columns?: NavColumn[];
  /** cartões de contato exibidos só no menu em tela cheia */
  contacts?: NavContact[];
  /** itens na 1ª coluna (dropdown e menu); medido: Research 5+4, Commitments 4+2 */
  split?: number;
}

export const home = link("home", "Anthropic", "/");
export const newsLink = link("news", "News", "/news");
export const searchLink = link("search", "Search", "/search");

const navGroupsRaw: NavGroup[] = [
  {
    id: "research", label: "Research", align: "left", split: 5,
    items: [
      link("research-overview", "Overview", "/research"),
      link("research-alignment", "Alignment", "/research/team/alignment"),
      link("research-interpretability", "Interpretability", "/research/team/interpretability"),
      link("research-engineering", "Engineering", "/engineering"),
      link("research-science", "Science", "/science"),
      link("research-institute", "The Anthropic Institute", "/institute"),
      link("research-economics", "Economics", "/research/team/economics"),
      link("research-frt", "Frontier Red Team", "/research/team/frontier-red-team"),
      link("research-societal", "Societal Impacts", "/research/team/societal-impacts"),
    ],
  },
  {
    id: "policy", label: "Policy", align: "left",
    items: [
      link("policy-overview", "Overview", "/policy"),
      link("policy-exponential", "Policy on the AI Exponential", "/policy-on-the-ai-exponential"),
    ],
  },
  {
    id: "commitments", label: "Commitments", align: "left", split: 4,
    items: [
      link("c-constitution", "Claude’s Constitution", "/constitution"),
      link("c-deployments", "Beneficial Deployments", "/beneficial-deployments"),
      link("c-rsp", "Responsible Scaling Policy", "/responsible-scaling-policy"),
      link("c-roadmap", "Frontier Safety Roadmap", "/responsible-scaling-policy/roadmap"),
      link("c-transparency", "Transparency", "/transparency"),
      link("c-threat", "Threat Intelligence", "/threat-intelligence"),
    ],
  },
  {
    id: "company", label: "Company", align: "right",
    items: [],
    columns: [
      { heading: "Who we are", items: [
        link("co-about", "About us", "/company"),
        link("co-leadership", "Leadership", "/company/leadership"),
        link("co-pbr", "Public benefit report", "/public-benefit-report"),
        link("co-customers", "Customers", "https://claude.com/customers"),
      ] },
      { heading: "Join us", items: [link("co-careers", "Careers", "/careers"), link("co-events", "Events", "/events")] },
      { heading: "Programs", items: [link("co-corps", "Claude Corps", "/claude-corps"), link("co-economic", "Economic Futures", "/economic-futures")] },
    ],
    contacts: [
      { icon: "press", label: "Press", detail: "press@anthropic.com", link: link("co-press", "Press", "mailto:press@anthropic.com") },
      { icon: "support", label: "Support", detail: "support.claude.com", link: link("co-support", "Support", "https://support.claude.com/en/articles/9015913-how-to-get-support") },
      { icon: "download", label: "Media assets", detail: "Download press kit", link: link("co-press-kit", "Media assets", "/press-kit") },
    ],
  },
  {
    id: "try-claude", label: "Try Claude", align: "left",
    items: [
      link("try-claude-ai", "Claude AI", "https://claude.ai/"),
      link("try-console", "Console", "https://platform.claude.com/login?returnTo=%2F%3F"),
    ],
  },
];

/** `items` sempre traz a lista plana (útil para testes e para o mapa de rotas). */
export const navGroups: NavGroup[] = navGroupsRaw.map((g) => (g.columns ? { ...g, items: g.columns.flatMap((c) => c.items) } : g));

export const heroCta = link("pbr-cta", "Learn more", "/public-benefit-charter");

export interface Announcement {
  date: string;
  title: string;
  body: string;
  model: string;
  post: SiteLinkDef;
  category: SiteLinkDef;
  modelPage: SiteLinkDef;
  systemCard: SiteLinkDef;
}
const ann = (date: string, name: string, slug: string, body: string): Announcement => ({
  date,
  title: `Introducing Claude ${name} 5.5`,
  body,
  model: name,
  post: link(`ann-${slug}`, `Introducing Claude ${name} 5.5`, `/claude-${slug}-5-5`),
  category: link("ann-category", "Announcements", "/news/announcements"),
  modelPage: link(`model-${slug}`, name, `/claude/${slug}`),
  systemCard: link(`card-${slug}`, "View", `/document/claude-${slug}-5-5-system-card`),
});
export const announcements: Announcement[] = [
  ann("Oct 7, 2026", "Haiku", "haiku", "Claude Haiku 5.5 is our fastest, most capable small model. Built for high-volume work like summarization, subagents, and browser use."),
  ann("Sep 28, 2026", "Sonnet", "sonnet", "Claude Sonnet 5.5 is a clear upgrade over Claude Sonnet 5, runs 30%+ faster, and costs up to 30% less for most work."),
  ann("Sep 22, 2026", "Opus", "opus", "Claude Opus 5.5 leads in agentic coding and knowledge work, and costs 40% less to run than Opus 5 on typical workloads."),
];

export interface LearnCard {
  category: SiteLinkDef;
  link: SiteLinkDef;
  title: string;
  body: string;
  image: string;
  imageW: number;
  imageH: number;
}
export const learnMore: LearnCard[] = [
  { category: link("lm-institute-cat", "Institute", "/search?topic=institute"), link: link("lm-institute", "The Anthropic Institute", "/institute"), title: "The Anthropic Institute", body: "Our effort to confront the most significant challenges that powerful AI will pose to our societies.", image: "learn-institute.jpg", imageW: 1712, imageH: 2139 },
  { category: link("lm-alignment-cat", "Alignment", "/research/team/alignment"), link: link("lm-constitution", "Claude's Constitution", "/constitution"), title: "Claude’s Constitution", body: "A detailed description of our vision for Claude’s values and behavior.", image: "learn-alignment.png", imageW: 642, imageH: 803 },
  { category: link("lm-rsp-cat", "Responsible Scaling Policy", "/search?topic=responsible-scaling-policy"), link: link("lm-rsp", "Responsible scaling policy", "/responsible-scaling-policy"), title: "Responsible scaling policy", body: "Our voluntary framework for managing catastrophic risks from advanced AI systems.", image: "learn-rsp.jpg", imageW: 1712, imageH: 2139 },
  { category: link("lm-policy-cat", "Policy", "/news/policy"), link: link("lm-core-views", "Core views on AI safety", "/news/core-views-on-ai-safety"), title: "Core views on AI safety", body: "Why we believe AI safety research is critical, and how we approach it at Anthropic.", image: "learn-policy.jpg", imageW: 1712, imageH: 2139 },
];

/** `privacy` = botão "Privacy choices" (reabre as preferências de cookies; não é link) */
export interface FooterGroup { id: string; label: string; items: SiteLinkDef[]; privacy?: boolean }
const L = (p: string, label: string, o: string) => link(`f-${p}-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, label, o);
const CL = "https://claude.com";
export const footerGroups: FooterGroup[] = [
  { id: "research", label: "Research", items: [L("r", "Research", "/research"), L("r", "Alignment", "/research/team/alignment"), L("r", "Interpretability", "/research/team/interpretability"), L("r", "Engineering", "/engineering"), L("r", "Science", "/science"), L("r", "The Anthropic Institute", "/institute"), L("r", "Economics", "/research/team/economics"), L("r", "Frontier Red Team", "/research/team/frontier-red-team"), L("r", "Societal Impacts", "/research/team/societal-impacts")] },
  { id: "policy", label: "Policy", items: [L("p", "Overview", "/policy"), L("p", "Policy on the AI Exponential", "/policy-on-the-ai-exponential")] },
  { id: "commitments", label: "Commitments", items: [L("cm", "Claude’s Constitution", "/constitution"), L("cm", "Beneficial Deployments", "/beneficial-deployments"), L("cm", "Responsible Scaling Policy", "/responsible-scaling-policy"), L("cm", "Frontier Safety Roadmap", "/responsible-scaling-policy/roadmap"), L("cm", "Transparency", "/transparency"), L("cm", "Threat Intelligence", "/threat-intelligence")] },
  { id: "company", label: "Company", items: [L("co", "About us", "/company"), L("co", "Leadership", "/company/leadership"), L("co", "Public benefit report", "/public-benefit-report"), L("co", "Customers", `${CL}/customers`), L("co", "News", "/news"), L("co", "Careers", "/careers"), L("co", "Policy", "/policy"), L("co", "Economic Futures", "/economic-futures"), L("co", "Claude's Constitution", "/constitution"), L("co", "Policy on the AI Exponential", "/policy-on-the-ai-exponential"), L("co", "Responsible Scaling Policy", "/responsible-scaling-policy"), L("co", "Security and compliance", "https://trust.anthropic.com/"), L("co", "Transparency", "/transparency")] },
  { id: "products", label: "Products", items: [L("pr", "Claude", `${CL}/product/overview`), L("pr", "Claude Code", `${CL}/product/claude-code`), L("pr", "Claude Code Enterprise", `${CL}/product/claude-code/enterprise`), L("pr", "Claude Cowork", `${CL}/product/cowork`), L("pr", "@Claude", `${CL}/product/tag`), L("pr", "Claude Design", `${CL}/product/design`), L("pr", "Claude Duet", `${CL}/product/claude-duet`), L("pr", "Claude Science", `${CL}/product/claude-science`), L("pr", "Claude Security", `${CL}/product/claude-security`), L("pr", "Claude for Chrome", `${CL}/claude-for-chrome`), L("pr", "Claude for Microsoft 365", `${CL}/claude-for-microsoft-365`), L("pr", "Skills", `${CL}/skills`), L("pr", "Pricing", `${CL}/pricing`), L("pr", "Claude Platform", `${CL}/platform/api`)] },
  { id: "models", label: "Models", items: [L("m", "Mythos", "/claude/mythos"), L("m", "Fable", "/claude/fable"), L("m", "Opus", "/claude/opus"), L("m", "Sonnet", "/claude/sonnet"), L("m", "Haiku", "/claude/haiku")] },
  { id: "solutions", label: "Solutions", items: [["AI agents", "agents"], ["Code modernization", "code-modernization"], ["Coding", "coding"], ["Customer support", "customer-support"], ["Cybersecurity", "cybersecurity"], ["Enterprise", "enterprise"], ["Financial advisors", "financial-advisors"], ["Financial services", "financial-services"], ["Government", "government"], ["Healthcare", "healthcare"], ["Higher education", "education"], ["K-12 teachers", "teachers"], ["Legal", "legal"], ["Life sciences", "life-sciences"]].map(([l, s]) => L("s", l, `${CL}/solutions/${s}`)).concat([L("s", "Managed Agents", `${CL}/platform/claude-managed-agents`), L("s", "Nonprofits", `${CL}/solutions/nonprofits`), L("s", "Small business", `${CL}/solutions/small-business`)]) },
  { id: "help", label: "Help and security", items: [L("h", "Availability", "/legal/supported-regions"), L("h", "Check files", `${CL}/check-files`), L("h", "Regional compliance", `${CL}/regional-compliance`), L("h", "Report abuse", `${CL}/form/anthropic-content-reporting`), L("h", "Status", "https://status.claude.com/"), L("h", "Support center", "https://support.claude.com/en/"), L("h", "Security and compliance", "https://trust.anthropic.com/")] },
  { id: "terms", label: "Terms and policies", privacy: true, items: [L("t", "Legal center", "/legal"), L("t", "Privacy policy", "/legal/privacy"), L("t", "Responsible disclosure policy", "/responsible-disclosure-policy"), L("t", "Terms of service: Commercial", "/legal/commercial-terms"), L("t", "Terms of service: Consumer", "/legal/consumer-terms"), L("t", "Terms of service: US K-12", "/legal/k12-terms"), L("t", "Consumer health data privacy policy", "/legal/consumer-health-data-privacy-policy"), L("t", "Usage policy", "/legal/aup")] },
];

/**
 * Acordeões do menu em tela cheia: conteúdo e ordem próprios (≠ footer), capturados em 2026-11-07.
 * `columns` = coluna esquerda / direita exatamente como aparecem; `privacy` abre a coluna esquerda.
 */
export interface MenuGroup { id: string; label: string; columns: SiteLinkDef[][]; privacy?: boolean }
const fg = (id: string) => footerGroups.find((g) => g.id === id)!.items;
const byLabel = (id: string, labels: string[]) => labels.map((l) => fg(id).find((i) => i.label === l) ?? L(id, l, "/"));
const alternate = (items: SiteLinkDef[]) => [items.filter((_, i) => i % 2 === 0), items.filter((_, i) => i % 2 === 1)];
const solutionsMenu = fg("solutions").filter((i) => i.label !== "Managed Agents");
solutionsMenu.splice(solutionsMenu.findIndex((i) => i.label === "Nonprofits") + 1, 0, L("s", "Sales", `${CL}/solutions/sales`));
export const menuGroups: MenuGroup[] = [
  { id: "products", label: "Products", columns: alternate(fg("products")) },
  { id: "models", label: "Models", columns: [fg("models")] },
  { id: "solutions", label: "Solutions", columns: alternate(solutionsMenu) },
  { id: "help", label: "Help and security", columns: [
    byLabel("help", ["Availability", "Check files", "Regional compliance", "Report abuse"]),
    [...byLabel("help", ["Security and compliance"]), L("hm", "Status", "https://status.anthropic.com/"), ...byLabel("help", ["Support center"])],
  ] },
  { id: "terms", label: "Terms and policies", privacy: true, columns: [
    byLabel("terms", ["Privacy policy", "Responsible disclosure policy", "Terms of service: Consumer", "Terms of service: Commercial"]),
    byLabel("terms", ["Legal center", "Consumer health data privacy policy", "Usage policy", "Terms of service: US K-12"]),
  ] },
];

// texto alterado no original entre 2026-11-02 e 2026-11-07 (ver docs/research/anthropic-com/10-mudancas-no-original.md)
export const footerMission = "Anthropic is a Public Benefit Corporation. Our mission is the responsible development and maintenance of advanced AI for the long-term benefit of humanity.";
export const footerLogin = [link("login-claude", "Claude.ai", "https://claude.ai/"), link("login-console", "Claude console", "https://platform.claude.com/")];
export const socials = [
  link("social-youtube", "YouTube", "https://www.youtube.com/@anthropic-ai"),
  link("social-x", "X", "https://x.com/AnthropicAI"),
  link("social-linkedin", "LinkedIn", "https://www.linkedin.com/company/anthropicresearch"),
];
export const cookiePolicy = link("cookie-policy", "here", "https://www.anthropic.com/legal/cookies");

/** Menu em tela cheia (botão hambúrguer) — conteúdo capturado em 2026-11-07. */
export interface MenuNewsItem { date: string; title: string; category?: SiteLinkDef; link: SiteLinkDef; image: string }
const news = (date: string, title: string, original: string, image: string, category?: SiteLinkDef): MenuNewsItem => ({
  date, title, image, category, link: link(`menu-news-${image.replace(/\.jpg$/, "")}`, title, original),
});
export const menuNews: MenuNewsItem[] = [
  news("Nov 6, 2026", "The components of agent memory", "/research/components-of-agent-memory", "menu-agent-memory.jpg"),
  news("Nov 6, 2026", "Teaching AI to build scientific models", "/research/teaching-ai-to-build-scientific-models", "menu-scientific-models.jpg"),
  news("Nov 5, 2026", "AI for scientific discovery: How researchers use Claude", "/research/how-researchers-use-claude", "menu-researchers-claude.jpg"),
  news("Nov 4, 2026", "Investigating vault particles with Claude", "/research/investigating-vault-particles-with-claude", "menu-vault-particles.jpg"),
  news("Oct 28, 2026", "AI for Science expands to foundations and research institutions", "/news/ai-for-science-expands-foundations-research-institutions", "menu-ai-for-science.jpg", link("menu-news-cat", "Announcements", "/news/announcements")),
];
export const menuActions = [
  link("menu-contact-sales", "Contact Sales", "https://claude.com/contact-sales"),
  link("menu-download-app", "Download app", "https://claude.com/download"),
];
