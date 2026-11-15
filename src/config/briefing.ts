import type { Item } from "./paginas";
import type { SiteLinkDef } from "./links";

/**
 * Briefing e contrato (/briefing). Textos da apresentação comercial aprovada (apresentacao-syntropic-studio.pdf,
 * 11/11/2026) e do playbook. Valores: Essencial R$ 1.490, Completo R$ 2.490, assistência R$ 149/mês.
 */
const interno = (id: string, label: string, caminho: string): SiteLinkDef => ({ id, label, kind: "interno", original: caminho, local: caminho, status: "implementada" });
export const linkEscolha = interno("briefing-escolha", "Escolher meu pacote", "/briefing#escolha");
export const linkBriefing = interno("briefing", "Começar meu projeto", "/briefing");

export const briefing = {
  titulo: "Seu negócio no Google e no WhatsApp em 7 dias úteis.",
  apoio: "Escolha o pacote, responda umas perguntas e assine pelo celular. O resto é com a gente.",
  cta: "Escolher meu pacote",
  escolha: {
    rotulo: "Preços",
    titulo: "Escolha o seu pacote.",
    texto: "Valor fechado, pagamento único. Os dois têm site e Google. O Completo também deixa o seu WhatsApp pronto para atender.",
    validade: "Valores em reais, válidos para contratos assinados até 31/12/2026. Fora dos pacotes e orçados à parte: loja virtual, outros idiomas, sistemas e agendamento online. A configuração do WhatsApp Business é só do Completo.",
  },
  passos: {
    rotulo: "Como funciona",
    itens: [
      { titulo: "Você conta", texto: "Responde as perguntas pelo celular, no seu tempo, e assina o contrato no fim." },
      { titulo: "A gente faz", texto: "Escrevemos, montamos e configuramos. Você recebe no WhatsApp para olhar e aprovar." },
      { titulo: "No ar", texto: "Publicamos, entregamos as senhas e mostramos como mudar o básico." },
    ] as Item[],
  },
  combinado: {
    titulo: "O que fica combinado.",
    texto: "Por escrito, no contrato, antes de começar.",
    itens: [
      { titulo: "Valor e prazo no contrato", texto: "O que está incluído, quanto custa e quando fica pronto. É isso que vale." },
      { titulo: "Tudo no seu nome", texto: "Site, domínio, Google e WhatsApp são seus. As senhas ficam com você." },
      { titulo: "Uma pessoa cuida de tudo", texto: "Quem conversa com você é quem faz. Sem fila e sem repetir a história." },
      { titulo: "Sem promessa vazia", texto: "Não prometemos primeiro lugar no Google, não inventamos avaliações e nada vai ao ar sem o seu ok." },
    ] as Item[],
  },
  fechamento: { titulo: "Leva uns 15 minutos pelo celular, já com o contrato.", apoio: "Fica salvo enquanto você preenche: pode parar e continuar depois.", cta: "Escolher meu pacote" },
};
