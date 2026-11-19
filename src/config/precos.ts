/**
 * Preços da Syntropic Studio: fonte única para a página de Serviço (seção Preços e "monte seu plano") e para o briefing e o
 * contrato. Decisão do Henrique em 19/11/2026: serviços avulsos e pacotes, com os pacotes mais baratos que a soma.
 * A condição de lançamento (R$ 990 para os 5 primeiros) NÃO aparece no site: vai só no PDF de apresentação.
 * Valores em reais, pagamento único; a assistência é mensal e opcional, e acompanha o site.
 * Os VALORES vêm de src/lib/briefing/core.js (CONFIG), a mesma fonte do briefing e do contrato: mude o preço lá.
 * Aqui ficam só os textos de venda de cada serviço.
 */
import { CONFIG } from "@/lib/briefing/core.js";
export type ServicoId = "site" | "google" | "whatsapp";

export interface Servico {
  id: ServicoId;
  nome: string;
  resumo: string;
  valor: number;
  inclui: string[];
}

export const SERVICOS: Servico[] = [
  {
    id: "site", nome: CONFIG.servicos.site.nome, valor: CONFIG.servicos.site.valor,
    resumo: "O site completo da sua empresa, rápido no celular e com o seu domínio.",
    inclui: ["Páginas desenhadas para a sua empresa", "Textos e fotos organizados por nós", "Botão de WhatsApp em todas as páginas", "Domínio e certificado de segurança", "Duas rodadas de ajustes antes de publicar"],
  },
  {
    id: "google", nome: CONFIG.servicos.google.nome, valor: CONFIG.servicos.google.valor,
    resumo: "O Perfil da Empresa no Google criado ou arrumado, ligado ao site.",
    inclui: ["Criação ou revisão do Perfil da Empresa", "Fotos, horários, serviços e categorias", "Endereço ou área de atendimento corretos", "Ligado ao site e ao WhatsApp"],
  },
  {
    id: "whatsapp", nome: CONFIG.servicos.whatsapp.nome, valor: CONFIG.servicos.whatsapp.valor,
    resumo: "O WhatsApp Business configurado, com o catálogo dos seus produtos ou serviços.",
    inclui: ["Perfil comercial completo", "Mensagens de boas-vindas e de ausência", "Respostas prontas para as perguntas de sempre", "Catálogo com até 30 produtos ou serviços", "Etiquetas para organizar os clientes"],
  },
];

export interface Pacote { id: "essencial" | "completo"; nome: string; servicos: ServicoId[]; valor: number; frase: string }

/** Pacotes: aplicados sozinhos quando a escolha bate exatamente com eles. */
export const PACOTES: Pacote[] = [
  { id: "essencial", nome: CONFIG.pacotes.essencial.nome, servicos: ["site", "google"], valor: CONFIG.pacotes.essencial.valor, frase: "Para ser encontrado e receber o primeiro contato." },
  { id: "completo", nome: CONFIG.pacotes.completo.nome, servicos: ["site", "google", "whatsapp"], valor: CONFIG.pacotes.completo.valor, frase: "Para ser encontrado e atender bem desde a primeira mensagem." },
];

export const ASSISTENCIA = {
  nome: "Assistência mensal", valor: CONFIG.mensalidadePadrao,
  inclui: ["Hospedagem do site", "Domínio e certificado renovados", "Textos, fotos, horários e preços atualizados", "Perfil no Google atualizado junto", "Suporte da equipe"],
};

/** Catálogo acima de 30 itens e projetos fora do padrão são combinados na proposta. */
export const NOTA_PRECOS = "Valores para pagamento único, à vista ou em duas partes: metade na assinatura e metade antes da publicação do site (ou da entrega final, quando não há site). Catálogos acima de 30 itens e projetos fora do padrão são combinados na proposta.";

export const reais = (n: number) => `R$ ${n.toLocaleString("pt-BR")}`;

/** Total de uma escolha: soma dos avulsos, ou o valor do pacote quando a escolha é exatamente um pacote. */
export function calculaPlano(escolha: ServicoId[]) {
  const itens = SERVICOS.filter((s) => escolha.includes(s.id));
  const soma = itens.reduce((t, s) => t + s.valor, 0);
  const pacote = PACOTES.find((p) => p.servicos.length === itens.length && p.servicos.every((id) => escolha.includes(id)));
  const total = pacote ? pacote.valor : soma;
  return { itens, soma, pacote, total, economia: soma - total };
}
