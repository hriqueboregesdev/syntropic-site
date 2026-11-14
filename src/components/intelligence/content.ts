import type { LucideIcon } from "lucide-react";
import {
  CodeXml,
  FolderKanban,
  Gem,
  History,
  LayoutDashboard,
  Library,
  MessageCircle,
  PenTool,
  ScanEye,
  Search,
  SquarePen,
  Waypoints,
  Workflow,
} from "lucide-react";
import { palette } from "./themes/tokens";

/** Textos e dados cenográficos da Syntropic Intelligence (pt-BR). */

export type ModelId = "core" | "pro" | "vision" | "code";

export type ModelInfo = { id: ModelId; name: string; short: string; description: string; icon: LucideIcon };

/** Modelos cenográficos: parte da demonstração, não são serviços disponíveis. */
export const MODELS: ModelInfo[] = [
  { id: "core", name: "Syntropic Core", short: "Core", description: "Inteligência geral e tarefas cotidianas.", icon: MessageCircle },
  { id: "pro", name: "Syntropic Pro", short: "Pro", description: "Análises complexas e projetos avançados.", icon: Gem },
  { id: "vision", name: "Syntropic Vision", short: "Vision", description: "Interpretação visual, imagens e interfaces.", icon: ScanEye },
  { id: "code", name: "Syntropic Code", short: "Code", description: "Engenharia, programação e arquitetura de software.", icon: CodeXml },
];

export const modelById = (id: ModelId) => MODELS.find((m) => m.id === id) ?? MODELS[1];

export type NavId = "new" | "search" | "history" | "projects" | "library";

export const NAV: { id: NavId; label: string; icon: LucideIcon }[] = [
  { id: "new", label: "Nova conversa", icon: SquarePen },
  { id: "search", label: "Pesquisar", icon: Search },
  { id: "history", label: "Histórico", icon: History },
  { id: "projects", label: "Projetos", icon: FolderKanban },
  { id: "library", label: "Biblioteca", icon: Library },
];

export const PROJECTS = [
  { id: "plataforma", label: "Desenvolvimento de plataforma", color: palette.clay },
  { id: "arquitetura", label: "Arquitetura de software", color: palette.blue },
  { id: "identidade", label: "Identidade visual", color: palette.olive },
  { id: "automacao", label: "Automação inteligente", color: palette.gray },
] as const;

export const HOME = {
  greeting: "Boa noite.",
  title: "O que vamos construir hoje?",
  description: "Transforme suas ideias em projetos extraordinários.",
  placeholder: "Descreva o que você deseja construir…",
};

export const SUGGESTIONS: { label: string; prompt: string; icon: LucideIcon }[] = [
  { label: "Criar uma plataforma digital", prompt: "Crie uma plataforma digital completa para gestão inteligente de projetos.", icon: LayoutDashboard },
  { label: "Desenvolver um sistema inteligente", prompt: "Desenvolva um sistema inteligente para organizar o atendimento da minha empresa.", icon: Waypoints },
  { label: "Projetar uma experiência digital", prompt: "Projete uma experiência digital para apresentar meus serviços.", icon: PenTool },
  { label: "Automatizar um processo", prompt: "Automatize o processo de aprovação de propostas da equipe.", icon: Workflow },
];

/** Pedido digitado no filme v2: o que a Syntropic Studio de fato entrega (site completo, Google e WhatsApp). */
export const SITE_PROMPT = "Crie um site completo para o meu negócio, com WhatsApp e Google.";

/** Pedido digitado no filme v1 (texto do briefing original). */
export const FILM_PROMPT = "Crie uma plataforma digital completa para gestão inteligente de projetos.";

export const PROCESSING = {
  title: "Pensando…",
  subtitle: "Organizando informações e preparando uma solução.",
  phases: ["Organizando a arquitetura do projeto.", "Planejando a experiência digital."],
};

export type StepState = "done" | "active" | "pending";

export const BUILD_STEPS = [
  "Planejamento da arquitetura",
  "Estruturação do projeto",
  "Desenvolvimento da interface",
  "Construção dos componentes",
  "Integração das funcionalidades",
  "Revisão final",
];

/** Cartões da cena de construção do filme. */
export const FILM_BUILD_CARDS: { title: string; sub: string; state: StepState }[] = [
  { title: "Arquitetura do projeto", sub: "Módulos, dados e permissões definidos", state: "done" },
  { title: "Interface e experiência", sub: "Fluxos, telas e sistema visual", state: "done" },
  { title: "Componentes inteligentes", sub: "Painel, prioridades e previsões", state: "active" },
];

export const STATE_LABEL: Record<StepState, string> = {
  done: "Concluído",
  active: "Em desenvolvimento",
  pending: "Na fila",
};

export const COMPLETION = {
  title: "Projeto preparado.",
  subtitle: "Uma nova experiência digital está tomando forma.",
};

export const SIGNATURE = {
  name: "SYNTROPIC STUDIO",
  tagline: "Inteligência que transforma possibilidades em realidade.",
};

export const DISCLOSURE = "Syntropic Intelligence é uma interface conceitual da Syntropic Studio, criada para demonstração.";
