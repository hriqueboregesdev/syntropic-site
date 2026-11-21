/**
 * Páginas de conteúdo para a busca (21/11/2026): uma por serviço, a de Passos e região e o guia de preços.
 * Cada uma responde às perguntas que o cliente digita no Google ou faz a um assistente de IA, com os fatos do site:
 * preços e itens vêm de src/config/precos.ts e src/lib/briefing/core.js (a mesma fonte do contrato).
 * Regras de texto: sem prazo em dias, sem prometer posição no Google, sempre "a gente", "equipe", "estúdio".
 */
import { SERVICOS, PACOTES, ASSISTENCIA, reais, type ServicoId } from "./precos";

export interface SecaoConteudo { titulo: string; paragrafos?: string[]; lista?: string[] }
export interface Pergunta { p: string; r: string }
export interface PaginaConteudo {
  caminho: string;
  rotulo: string;
  /** título da aba e do Google (até uns 60 caracteres) */
  tituloAba: string;
  descricao: string;
  titulo: string;
  apoio: string;
  /** etiqueta abaixo do texto de abertura, como o preço */
  destaque?: string;
  secoes: SecaoConteudo[];
  perguntas: Pergunta[];
  /** serviços já marcados no plano quando a pessoa toca em "Montar meu plano" */
  plano?: ServicoId[];
  mensagem: string;
  /** dados do serviço para os buscadores (schema.org Service) */
  servico?: { nome: string; valor: number };
}

const sv = (id: ServicoId) => SERVICOS.find((s) => s.id === id)!;
const pac = (id: "essencial" | "completo") => PACOTES.find((p) => p.id === id)!;
const PAGAMENTO = "Pagamento único, por Pix: à vista ou em duas partes, metade na assinatura do contrato e metade antes da publicação do site (ou da entrega final, quando não há site).";
const PRAZO = { p: "Em quanto tempo fica pronto?", r: "Depende do tamanho do projeto e de quando chegam as fotos e as informações. O prazo fica escrito no contrato, antes de começar, e você acompanha cada etapa." };
const OUTRAS_CIDADES = { p: "Vocês atendem a minha cidade?", r: "Sim. O estúdio é de Passos (MG) e atende empresas de todo o Brasil a distância: a conversa, o briefing, a revisão e a assinatura do contrato são feitos pelo celular." };

export const paginaSite: PaginaConteudo = {
  caminho: "/servicos/site",
  rotulo: "Serviço · Site",
  tituloAba: "Criação de site para empresas · Syntropic Studio",
  descricao: `Site completo para a sua empresa, rápido no celular, com domínio próprio e botão de WhatsApp em todas as páginas. ${reais(sv("site").valor)}, valor fechado.`,
  titulo: "Site para a sua empresa, pronto para receber clientes.",
  apoio: "Um site completo, desenhado para o que a sua empresa faz, rápido no celular e com o seu domínio. Você responde algumas perguntas, envia as fotos e aprova. O resto fica com a gente.",
  destaque: `${reais(sv("site").valor)} · pagamento único`,
  secoes: [
    { titulo: "O que está incluído", lista: [
      "Página inicial, uma página para cada serviço principal, página sobre, perguntas frequentes e contato",
      "Botão direto para o seu WhatsApp em todas as páginas, com mensagem pronta",
      "Textos e fotos organizados e revisados pela equipe, a partir do que você enviar",
      "Domínio com o nome da sua empresa e certificado de segurança (HTTPS)",
      "Duas rodadas de ajustes antes de publicar",
      "Publicação do site e entrega de todos os acessos, no nome da sua empresa",
    ] },
    { titulo: "Para que serve um site", paragrafos: [
      "Quem procura um serviço pesquisa no Google, compara e só depois chama. O site é o lugar em que a sua empresa explica o que faz, mostra o trabalho e deixa o próximo passo à mão: um toque e a conversa começa no WhatsApp.",
      "Cada serviço ganha a sua própria página. Assim, quem procura algo específico chega direto na explicação certa, e o Google entende melhor o que você oferece.",
    ] },
    { titulo: "Como funciona", lista: [
      "Conversa: você conta o que a empresa faz e para quem.",
      "Briefing: um questionário pelo celular reúne serviços, horários, contatos e fotos.",
      "Criação: a equipe desenha o site e escreve os textos.",
      "Revisão: você vê tudo antes de publicar e pede o que quiser mudar.",
      "No ar: publicamos no seu domínio e ligamos ao seu Perfil no Google.",
    ] },
    { titulo: "Quanto custa", paragrafos: [
      `O site custa ${reais(sv("site").valor)}. Com o Perfil no Google, o pacote ${pac("essencial").nome} sai por ${reais(pac("essencial").valor)}; com o Perfil no Google e o WhatsApp Business, o pacote ${pac("completo").nome} sai por ${reais(pac("completo").valor)}.`,
      PAGAMENTO,
      `A taxa anual do domínio não entra no valor: ela é paga no nome da sua empresa, e avisamos antes. Depois do site no ar, a ${ASSISTENCIA.nome.toLowerCase()} (opcional, ${reais(ASSISTENCIA.valor)} por mês) cuida de hospedagem, renovações, atualizações e suporte.`,
    ] },
  ],
  perguntas: [
    { p: "Preciso entender de tecnologia?", r: "Não. Você responde algumas perguntas pelo celular, manda as fotos e aprova. A parte técnica fica com a equipe." },
    PRAZO,
    { p: "O site fica no meu nome?", r: "Sim. Domínio, site e acessos ficam no nome da sua empresa, e entregamos tudo no fim do projeto." },
    { p: "Já tenho Instagram. Ainda preciso de site?", r: "O Instagram fala com quem já segue você. O site e o Google são o que aparece para quem ainda não conhece a sua empresa e está procurando agora." },
    { p: "Vocês colocam a minha empresa em primeiro no Google?", r: "Ninguém pode prometer posição. O que fazemos é deixar o site e o perfil completos e corretos, que é o que o Google avalia." },
    OUTRAS_CIDADES,
  ],
  plano: ["site"],
  mensagem: "Olá! Vi a página do site no site da Syntropic e quero conversar sobre o site da minha empresa.",
  servico: { nome: "Criação de site para empresas", valor: sv("site").valor },
};

export const paginaGoogle: PaginaConteudo = {
  caminho: "/servicos/perfil-no-google",
  rotulo: "Serviço · Perfil no Google",
  tituloAba: "Perfil da Empresa no Google · Syntropic Studio",
  descricao: `Criação ou revisão do Perfil da Empresa no Google (antigo Google Meu Negócio): categoria, horários, fotos e serviços certos. ${reais(sv("google").valor)}.`,
  titulo: "Seu Perfil no Google completo, certo e ligado ao site.",
  apoio: "O Perfil da Empresa no Google, o antigo Google Meu Negócio, é o que aparece na busca e no mapa quando alguém procura o que você faz. A gente cria ou arruma o seu, com as informações certas.",
  destaque: `${reais(sv("google").valor)} · pagamento único`,
  secoes: [
    { titulo: "O que está incluído", lista: [
      "Criação do Perfil da Empresa no Google ou revisão do perfil que você já tem",
      "Categoria, serviços, horários e fotos cadastrados a partir do briefing",
      "Endereço ou área de atendimento corretos, de acordo com o jeito que você atende",
      "Perfil ligado ao site e ao WhatsApp da empresa, quando existirem",
    ] },
    { titulo: "Por que o perfil importa", paragrafos: [
      "Para quem procura um serviço perto de casa, o perfil é muitas vezes a primeira coisa que aparece: telefone, rota, horário, fotos e avaliações num só lugar.",
      "Um perfil incompleto, com horário errado ou categoria trocada, faz o cliente desistir antes de chamar. Deixar tudo certo e coerente com o site é o que está ao nosso alcance, e é o que o Google avalia.",
    ] },
    { titulo: "O que depende do Google", paragrafos: [
      "A verificação do perfil é feita pelo próprio Google, por código, ligação ou vídeo, e leva o tempo da análise dele. Esse tempo não entra no prazo do contrato. Também não prometemos posição: ninguém pode.",
      "Avaliações só valem quando são de clientes de verdade. Nunca inventamos avaliações nem pedimos avaliação em troca de vantagem.",
    ] },
    { titulo: "Quanto custa", paragrafos: [
      `O Perfil no Google custa ${reais(sv("google").valor)}. Junto com o site, no pacote ${pac("essencial").nome}, os dois saem por ${reais(pac("essencial").valor)}.`,
      PAGAMENTO,
    ] },
  ],
  perguntas: [
    { p: "Perfil da Empresa e Google Meu Negócio são a mesma coisa?", r: "Sim. O Google trocou o nome de Google Meu Negócio para Perfil da Empresa no Google. É o cartão da sua empresa na busca e no Google Maps." },
    { p: "Já tenho um perfil. Vocês arrumam?", r: "Sim. Revisamos o que existe, corrigimos categoria, horários, serviços e fotos, e ligamos ao site e ao WhatsApp." },
    { p: "Preciso ter endereço aberto ao público?", r: "Não. Quem atende na casa do cliente ou a distância pode esconder o endereço e mostrar a área de atendimento." },
    { p: "Vocês colocam a minha empresa em primeiro no Google?", r: "Ninguém pode prometer posição. O que fazemos é deixar o perfil completo e correto, que é o que o Google avalia." },
    OUTRAS_CIDADES,
  ],
  plano: ["google"],
  mensagem: "Olá! Vi a página do Perfil no Google no site da Syntropic e quero arrumar o perfil da minha empresa.",
  servico: { nome: "Criação e revisão do Perfil da Empresa no Google", valor: sv("google").valor },
};

export const paginaWhatsapp: PaginaConteudo = {
  caminho: "/servicos/whatsapp-business",
  rotulo: "Serviço · WhatsApp Business",
  tituloAba: "Configuração do WhatsApp Business · Syntropic Studio",
  descricao: `WhatsApp Business configurado para a sua empresa: perfil comercial, boas-vindas, ausência, respostas prontas, etiquetas e catálogo com até 30 itens. ${reais(sv("whatsapp").valor)}.`,
  titulo: "WhatsApp Business pronto para atender bem.",
  apoio: "Perfil comercial completo, mensagens automáticas, respostas prontas para as perguntas de sempre e o catálogo dos seus produtos ou serviços. Quem chama encontra resposta, mesmo quando você está ocupado.",
  destaque: `${reais(sv("whatsapp").valor)} · pagamento único`,
  secoes: [
    { titulo: "O que está incluído", lista: [
      "Perfil comercial completo: nome, categoria, descrição, horário, endereço, e-mail e site",
      "Mensagem de boas-vindas e mensagem de ausência",
      "Respostas prontas para as perguntas que os clientes sempre fazem",
      "Catálogo com até 30 produtos ou serviços, com nome, preço, descrição e foto",
      "Etiquetas para organizar os clientes por etapa do atendimento",
    ] },
    { titulo: "Sem inteligência artificial, por enquanto", paragrafos: [
      "O WhatsApp Business que configuramos usa os recursos do próprio aplicativo, sem assistente de IA. É o que funciona bem hoje para a maioria das empresas.",
      "O atendimento com inteligência artificial está em piloto e aparece na seção Em breve da página de Serviço.",
    ] },
    { titulo: "Quanto custa", paragrafos: [
      `O WhatsApp Business custa ${reais(sv("whatsapp").valor)}, com catálogo de até 30 itens. Catálogos maiores são combinados na proposta.`,
      `Com o site e o Perfil no Google, o pacote ${pac("completo").nome} sai por ${reais(pac("completo").valor)}.`,
      PAGAMENTO,
    ] },
  ],
  perguntas: [
    { p: "Preciso trocar de número?", r: "Não. A configuração é feita no WhatsApp Business do número que a sua empresa já usa, ou num número novo, se você preferir." },
    { p: "O que eu preciso mandar?", r: "As informações da empresa e, para o catálogo, os nomes, preços, descrições e fotos dos produtos ou serviços. O briefing pelo celular guia você." },
    { p: "Tem robô respondendo?", r: "Não. As mensagens automáticas são as de boas-vindas e de ausência do próprio aplicativo, e as respostas prontas são usadas por quem atende." },
    PRAZO,
    OUTRAS_CIDADES,
  ],
  plano: ["whatsapp"],
  mensagem: "Olá! Vi a página do WhatsApp Business no site da Syntropic e quero organizar o WhatsApp da minha empresa.",
  servico: { nome: "Configuração do WhatsApp Business", valor: sv("whatsapp").valor },
};

export const paginaPassos: PaginaConteudo = {
  caminho: "/criacao-de-sites-em-passos-mg",
  rotulo: "Passos e região",
  tituloAba: "Criação de sites em Passos (MG) · Syntropic Studio",
  descricao: "Estúdio de Passos (MG) que cria sites, organiza o Perfil no Google e configura o WhatsApp Business de empresas da cidade e da região. Preços abertos.",
  titulo: "Criação de sites em Passos e região.",
  apoio: "A Syntropic Studio nasceu em Passos (MG). Criamos o site, arrumamos o Perfil no Google e configuramos o WhatsApp Business de empresas da cidade e da região, com preço aberto e tudo no nome da sua empresa.",
  destaque: "Passos (MG) · atendimento em todo o Brasil",
  secoes: [
    { titulo: "O que fazemos", lista: [
      `Site completo para a sua empresa: ${reais(sv("site").valor)}`,
      `Perfil da Empresa no Google: ${reais(sv("google").valor)}`,
      `WhatsApp Business configurado, com catálogo: ${reais(sv("whatsapp").valor)}`,
      `Pacote ${pac("essencial").nome}, site e Google: ${reais(pac("essencial").valor)}`,
      `Pacote ${pac("completo").nome}, site, Google e WhatsApp: ${reais(pac("completo").valor)}`,
    ] },
    { titulo: "Por que isso importa numa cidade como Passos", paragrafos: [
      "Quem procura um dentista, uma oficina ou uma loja na cidade começa pelo Google e pelo mapa. Quem aparece com informação certa, fotos e um jeito fácil de chamar sai na frente de quem não aparece.",
      "Atendemos todos os ramos: saúde, beleza, alimentação, comércio, serviços, construção, agronegócio, educação e outros. Cada site é desenhado a partir do que a sua empresa faz.",
    ] },
    { titulo: "Como funciona", paragrafos: [
      "Tudo pelo celular: você conversa com a equipe pelo WhatsApp, responde o briefing no seu tempo, revisa o site antes de publicar e assina o contrato pela tela. O valor e o prazo ficam escritos antes de começar.",
    ] },
  ],
  perguntas: [
    { p: "Vocês atendem só Passos?", r: "Não. Começamos por Passos e região, e atendemos empresas de todo o Brasil a distância." },
    { p: "Quanto custa um site em Passos?", r: `Na Syntropic, o site custa ${reais(sv("site").valor)}, com pagamento único. Com o Perfil no Google, o pacote ${pac("essencial").nome} sai por ${reais(pac("essencial").valor)}.` },
    { p: "O site e o domínio ficam no meu nome?", r: "Sim. Domínio, site, perfis e acessos ficam no nome da sua empresa." },
    PRAZO,
  ],
  plano: ["site", "google"],
  mensagem: "Olá! Sou de Passos ou da região e quero conversar sobre o site da minha empresa.",
};

export const paginaQuantoCusta: PaginaConteudo = {
  caminho: "/quanto-custa-um-site",
  rotulo: "Guia",
  tituloAba: "Quanto custa um site para empresa · Syntropic Studio",
  descricao: "O que muda o preço de um site para empresa, os custos que vêm depois e quanto custa na Syntropic Studio, com os valores abertos.",
  titulo: "Quanto custa um site para a sua empresa?",
  apoio: "A resposta honesta é: depende do que vem junto. Este guia mostra o que muda o preço, os custos que aparecem depois e quanto custa na Syntropic, com os valores abertos.",
  destaque: `Na Syntropic: site a partir de ${reais(sv("site").valor)}`,
  secoes: [
    { titulo: "O que muda o preço de um site", lista: [
      "Quantidade de páginas: uma página só ou uma página para cada serviço",
      "Quem escreve os textos e organiza as fotos: você ou a equipe que faz o site",
      "Desenho feito para a sua empresa ou modelo pronto, igual ao de muitas outras",
      "Recursos extras, como loja virtual, agendamento ou área de cliente",
      "O que já vem junto: domínio, certificado de segurança, Perfil no Google e WhatsApp",
    ] },
    { titulo: "Os caminhos mais comuns", paragrafos: [
      "Fazer sozinho numa plataforma de montar sites custa menos no começo, mas cobra o seu tempo, e a mensalidade da plataforma continua.",
      "Contratar alguém para fazer o site resolve a parte técnica. Vale perguntar antes: o que está incluído, quantos ajustes cabem, e se o domínio e os acessos ficam no seu nome.",
    ] },
    { titulo: "Os custos que vêm depois", paragrafos: [
      "Todo site tem dois custos que continuam: o domínio, renovado uma vez por ano no nome da empresa, e a hospedagem, que mantém o site no ar.",
      `Na Syntropic, a ${ASSISTENCIA.nome.toLowerCase()} é opcional e custa ${reais(ASSISTENCIA.valor)} por mês: hospedagem, renovação do domínio e do certificado, atualizações de textos, fotos e preços, e suporte da equipe. Sem ela, cada ajuste recebe um orçamento antes.`,
    ] },
    { titulo: "Quanto custa na Syntropic", lista: [
      `Site: ${reais(sv("site").valor)}`,
      `Perfil no Google: ${reais(sv("google").valor)}`,
      `WhatsApp Business: ${reais(sv("whatsapp").valor)}`,
      `Pacote ${pac("essencial").nome} (site e Google): ${reais(pac("essencial").valor)}`,
      `Pacote ${pac("completo").nome} (site, Google e WhatsApp): ${reais(pac("completo").valor)}`,
      `${ASSISTENCIA.nome} (opcional, com o site): ${reais(ASSISTENCIA.valor)} por mês`,
    ] },
    { titulo: "Como pagar", paragrafos: [PAGAMENTO, "O valor e o prazo ficam escritos no contrato antes de começar. Catálogos acima de 30 itens e projetos fora do padrão são combinados na proposta."] },
  ],
  perguntas: [
    { p: "Por que um site pode custar tão diferente de um lugar para outro?", r: "Porque o que vem junto muda muito: número de páginas, textos, desenho próprio, domínio, Google e suporte. Compare o que está incluído, não só o número." },
    { p: "Tem mensalidade?", r: `O site tem pagamento único. A ${ASSISTENCIA.nome.toLowerCase()} é opcional, por ${reais(ASSISTENCIA.valor)} por mês, e pode ser cancelada quando você quiser: o site continua seu.` },
    { p: "O domínio está incluído?", r: "O registro e a configuração do domínio são feitos pela equipe, no nome da sua empresa. A taxa anual do domínio é da empresa, e avisamos antes." },
    PRAZO,
  ],
  plano: ["site", "google"],
  mensagem: "Olá! Li o guia de preços no site da Syntropic e quero conversar sobre o site da minha empresa.",
};

export const PAGINAS_CONTEUDO = [paginaSite, paginaGoogle, paginaWhatsapp, paginaPassos, paginaQuantoCusta];
