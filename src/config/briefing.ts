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
  apoio: "Site, perfil no Google e atendimento prontos, sem tomar o seu tempo. Você aprova pelo celular. Nós fazemos o resto.",
  cta: "Escolher meu pacote",
  escolha: {
    rotulo: "Investimento",
    titulo: "Valor fechado. Sem surpresa depois.",
    texto: "Os dois pacotes incluem site e Google. O Completo acrescenta o WhatsApp configurado e 30 dias de ajustes. Escolha um para começar.",
    validade: "Valores em reais, válidos para contratos assinados até 31/12/2026. Fora dos pacotes e orçados à parte: loja virtual, outros idiomas, sistemas e agendamento online. A configuração do WhatsApp Business é só do Completo.",
  },
  ganha: {
    rotulo: "O que você ganha",
    itens: [
      { titulo: "Encontrado", texto: "Perfil no Google com endereço, horário, fotos e botão de contato. O site com o nome certo, a cidade certa e o que você faz, do jeito que as pessoas pesquisam." },
      { titulo: "Convincente", texto: "A maior parte das visitas vem do telefone. Seu site abre rápido mesmo com sinal fraco, cada página mostra o essencial logo de cara e leva direto para a conversa." },
      { titulo: "Atendido", texto: "Mensagem de boas-vindas, respostas para as perguntas de sempre, catálogo e agenda dentro do próprio WhatsApp. Quem escreve às 22h recebe resposta às 22h." },
    ] as Item[],
  },
  entregas: {
    titulo: "Tudo pronto, no seu nome.",
    texto: "Cada item é entregue funcionando e registrado em contas suas. Se um dia quiser trocar de fornecedor, você leva tudo.",
    itens: [
      { titulo: "Site", texto: "Site completo: início, uma página por serviço, sobre, perguntas frequentes e contato.", lista: [{ rotulo: "Inclui", itens: ["Textos escritos a partir do seu briefing", "Suas fotos tratadas ou imagens escolhidas com critério", "Botão de WhatsApp em todas as páginas", "Domínio próprio e certificado de segurança"] }] },
      { titulo: "Google", texto: "Perfil da Empresa criado ou corrigido, em seu nome.", lista: [{ rotulo: "Inclui", itens: ["Categoria, horário, área de atendimento e telefone certos", "Fotos e descrição que fazem a pessoa clicar", "Botão de mensagem ligado ao seu WhatsApp"] }] },
      { titulo: "WhatsApp", texto: "No pacote Completo: o WhatsApp Business pronto para atender.", lista: [{ rotulo: "Inclui", itens: ["Perfil, horário, boas-vindas e ausência", "Respostas prontas para as perguntas que mais chegam", "Catálogo, agenda e etiquetas", "30 dias de ajustes depois da entrega"] }] },
    ] as Item[],
  },
  passos: {
    rotulo: "Como funciona",
    itens: [
      { titulo: "Briefing", texto: "Você responde aqui, pelo celular e no seu tempo: o que faz, para quem e o que mais perguntam. No fim, confere e assina o contrato." },
      { titulo: "Produção", texto: "Escrevemos, montamos e configuramos. Você recebe o site pronto no WhatsApp para olhar no celular e aprovar." },
      { titulo: "No ar", texto: "Publicamos, entregamos as senhas e mostramos em cinco minutos como editar o básico. Depois, canal direto para o que precisar." },
    ] as Item[],
  },
  combinado: {
    titulo: "O que você pode cobrar da gente.",
    itens: [
      { titulo: "Valor e prazo por escrito, antes", texto: "O contrato diz o que está incluído, quanto custa e quando fica pronto. É isso que vale." },
      { titulo: "Uma pessoa responde por tudo", texto: "Sem atendente, sem fila, sem repetir a história. Quem conversou com você é quem faz." },
      { titulo: "Tudo em seu nome", texto: "Domínio, site, Google e WhatsApp são contas suas. Senhas entregues no fim. Sem amarras." },
      { titulo: "Canal aberto depois da entrega", texto: "Dúvida ou ajuste pequeno não vira orçamento. Você escreve, a gente resolve." },
    ] as Item[],
    naoFazemos: {
      rotulo: "O que não fazemos",
      itens: ["Não prometemos posição no Google nem número de vendas.", "Não disparamos mensagens em massa nem compramos listas.", "Não inventamos avaliações nem depoimentos.", "Não publicamos nada sem o seu ok."],
    },
  },
  fechamento: { titulo: "Comece pelo briefing. Leva uns 10 minutos pelo celular.", apoio: "Fica salvo enquanto você preenche: pode parar e continuar depois.", cta: "Escolher meu pacote" },
};
