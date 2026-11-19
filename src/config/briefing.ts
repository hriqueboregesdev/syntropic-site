import type { SiteLinkDef } from "./links";

/**
 * Briefing e contrato (/briefing), refeitos em 19/11/2026: o cliente monta o plano (serviços avulsos ou pacote), responde
 * o briefing do que escolheu e assina o contrato no fim. Valores em src/lib/briefing/core.js (CONFIG).
 * Sem prometer prazo em dias na página, sem citar uma pessoa (decisões do Henrique).
 */
const interno = (id: string, label: string, caminho: string): SiteLinkDef => ({ id, label, kind: "interno", original: caminho, local: caminho, status: "implementada" });
export const linkEscolha = interno("briefing-escolha", "Montar meu plano", "/briefing#plano");
export const linkBriefing = interno("briefing", "Começar meu projeto", "/briefing");
export const linkSoBriefing = interno("briefing-so", "Responder só o briefing", "/briefing/preencher");

export const briefing = {
  titulo: "Monte o seu plano e conte sobre a sua empresa.",
  apoio: "Escolha os serviços, responda umas perguntas pelo celular e assine o contrato no fim. O resto é com a gente.",
  passos: [
    { icone: "documento", titulo: "Você conta", texto: "Responde as perguntas do que escolheu, no seu tempo. Fica salvo enquanto você preenche." },
    { icone: "servico", titulo: "A gente faz", texto: "Escrevemos, montamos e configuramos. Você recebe no WhatsApp para olhar e aprovar." },
    { icone: "publicar", titulo: "Entregue", texto: "Publicamos, entregamos os acessos e mostramos como mudar o básico." },
  ],
  combinado: [
    { titulo: "Valor e prazo no contrato", texto: "O que está incluído, quanto custa e quando fica pronto. É isso que vale." },
    { titulo: "Tudo no seu nome", texto: "Site, domínio, Google e WhatsApp são seus. Os acessos ficam com você." },
    { titulo: "Uma equipe que conhece o seu projeto", texto: "Do primeiro contato à entrega, você sabe com quem falar." },
    { titulo: "Sem promessa vazia", texto: "Não prometemos primeiro lugar no Google, não inventamos avaliações e nada vai ao ar sem o seu ok." },
  ],
};
