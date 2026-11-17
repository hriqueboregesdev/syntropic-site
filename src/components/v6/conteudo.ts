/**
 * Conteúdo da Home v6 (teste local, 17/11/2026). Textos reais da Syntropic:
 * decisões de 17/11/2026 (serviço único, assinatura e frase da oferta) e textos já aprovados do site
 * (/negocios-locais, /sobre, /modelos). Nada inventado: sem clientes, números ou depoimentos.
 */
import { waComTexto } from "@/config/links";

export const WA_SITE = waComTexto("Olá! Vim pelo site da Syntropic Studio e quero colocar o meu negócio no Google.");
export const WA_DIAGNOSTICO = waComTexto("Olá! Quero saber o que o meu cliente encontra hoje quando procura o meu negócio.");

export const nav = [
  { label: "Serviço", href: "#servico" },
  { label: "Modelos", href: "#modelos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Perguntas", href: "#perguntas" },
];

export const hero = {
  selo: "Recebendo novos projetos",
  assinatura: "Ordem que cresce.",
  titulo: "Seu negócio aparecendo no Google",
  apoio: "Site e Google prontos para o cliente achar você e chamar no WhatsApp.",
  cta: "Falar no WhatsApp",
  cta2: "Ver modelos",
  nota: "Modelos de marcas fictícias criados pela Syntropic.",
};

export const vitrines = [
  {
    id: "servico",
    tag: "Site completo",
    titulo: "Um site que explica, convence e chama",
    texto: "Início, uma página para cada serviço, sobre, perguntas frequentes e contato, com o botão do WhatsApp em todas as páginas.",
    chips: ["Página para cada serviço", "Rápido no celular", "WhatsApp em todas as páginas", "Textos e fotos organizados"],
  },
  {
    id: "google",
    tag: "Google",
    titulo: "Apareça quando o cliente procura",
    texto: "Seu Perfil da Empresa no Google completo e certo: categoria, horário, fotos, serviços e o link para o site.",
    chips: ["Categoria e horário", "Fotos do negócio", "Link para o site", "Site e Google dizendo a mesma coisa"],
  },
  {
    id: "cuidado",
    tag: "Nós cuidamos de tudo",
    titulo: "Você não precisa mexer em nada",
    texto: "Domínio, hospedagem, publicação e Google: a Syntropic faz e mantém tudo funcionando. Você só aprova.",
    chips: ["Domínio", "Hospedagem", "Publicação", "Ajustes depois"],
  },
];

export const etapas = ["Conversa", "Fotos e informações", "Site", "Google", "Ajustes", "No ar"];

export const compromissos = [
  "Valor e prazo antes de começar",
  "Aprovação em cada etapa",
  "Um responsável pelo projeto",
  "Conversa também depois",
];

export type Ramo = "Saúde" | "Comércio" | "Serviços" | "Gastronomia" | "Cultura" | "Moda";
const MOD = "/syntropic/modelos";
export const modelos: { id: string; nome: string; tipo: string; ramo: Ramo; capa: string; demo: string }[] = [
  { id: "terral-agro", nome: "Terral Agropecuária", tipo: "Agropecuária e casa de ração", ramo: "Comércio", capa: `${MOD}/terral-agro-capa.jpg`, demo: "/modelos-demo/terral-agro/" },
  { id: "vertice-odonto", nome: "Vértice Odontologia", tipo: "Clínica odontológica", ramo: "Saúde", capa: `${MOD}/vertice-odonto-capa.jpg`, demo: "/modelos-demo/vertice-odonto/" },
  { id: "caixa-quente", nome: "Caixa Quente Smash", tipo: "Hamburgueria e delivery", ramo: "Gastronomia", capa: `${MOD}/caixa-quente-capa.jpg`, demo: "/modelos-demo/caixa-quente/" },
  { id: "arantes-leme", nome: "Arantes Leme Advocacia", tipo: "Escritório de advocacia", ramo: "Serviços", capa: `${MOD}/arantes-leme-capa.jpg`, demo: "/modelos-demo/arantes-leme/" },
  { id: "acervo-vhs", nome: "Acervo Leon Vasari", tipo: "Acervo de cinema", ramo: "Cultura", capa: `${MOD}/acervo-vhs-capa.jpg`, demo: "/modelos-demo/acervo-vhs/" },
  { id: "vira-folha", nome: "Ateliê Vira Folha", tipo: "Ateliê de arte em papel", ramo: "Cultura", capa: `${MOD}/vira-folha-capa.jpg`, demo: "/modelos-demo/vira-folha/" },
  { id: "casa-vell", nome: "Casa Vell", tipo: "Moda e lookbook", ramo: "Moda", capa: `${MOD}/casa-vell-capa.jpg`, demo: "/modelos-demo/casa-vell/" },
];

export const passos = [
  { titulo: "Você conta", texto: "Responde umas perguntas pelo celular e manda as fotos pelo WhatsApp." },
  { titulo: "A gente faz", texto: "Site, domínio e Google. Você recebe tudo no WhatsApp, olha com calma e pede os ajustes." },
  { titulo: "No ar", texto: "Site publicado e Google em ordem. A gente continua cuidando depois." },
];

export const perguntas = [
  { p: "Quanto tempo leva?", r: "Até 7 dias úteis, contados a partir do envio das fotos e das informações." },
  { p: "Preciso entender de tecnologia?", r: "Não. Você responde pelo celular, manda as fotos pelo WhatsApp e aprova o resultado." },
  { p: "Já tenho Instagram. Preciso disso?", r: "O Instagram fala com quem já segue você. O site e o Google recebem quem ainda não conhece o seu negócio." },
  { p: "Vocês garantem o primeiro lugar no Google?", r: "Não, ninguém pode garantir. Deixamos o site e o perfil completos e corretos, que é o que o Google leva em conta." },
  { p: "E se eu quiser mudar algo depois?", r: "Com a assistência mensal, pequenas mudanças de texto e foto estão incluídas. Sem ela, cada ajuste tem orçamento antes." },
];

export const fechamento = {
  titulo: "Ordem que cresce.",
  apoio: "Mande o nome do seu negócio. A gente mostra o que o seu cliente encontra hoje.",
  cta: "Falar no WhatsApp",
};

export const rodape = [
  { titulo: "Serviço", links: [{ label: "Site completo", href: "#servico" }, { label: "Google", href: "#google" }, { label: "Modelos", href: "/modelos" }] },
  { titulo: "Estúdio", links: [{ label: "Sobre", href: "/sobre" }, { label: "Como funciona", href: "#como-funciona" }, { label: "Contato", href: "/contato" }] },
  { titulo: "Legal", links: [{ label: "Privacidade", href: "/privacidade" }, { label: "Termos", href: "/termos" }, { label: "Acessibilidade", href: "/acessibilidade" }, { label: "Segurança", href: "/seguranca" }] },
];
