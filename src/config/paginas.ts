/**
 * Conteúdo das páginas internas. Revisão de 09/11/2026: a empresa fala como empresa, sem nome de pessoa; as frentes são
 * nomeadas pelo efeito no negócio. Textos aguardando aprovação antes de publicar.
 */
import { WA, WHATSAPP } from "./links";

export interface Item { id?: string; titulo: string; texto: string; href?: string; imagem?: string; legenda?: string; lista?: { rotulo: string; itens: string[] }[] }
export interface Frente { id: string; nome: string; pergunta: string; texto: string; imagem: string; legenda: string; quando?: string[]; entrega: string[]; /** chamada discreta no fim da frente */ mais?: { texto: string; href: string } }
export interface Passo { id: string; titulo: string; texto: string; recebe: string[]; imagem: string; legenda: string }

const G = "/syntropic/editorial/grande";
const ED = "/syntropic/editorial";

export const sobre = {
  titulo: "Damos ordem ao que é complexo.",
  apoio: "A Syntropic Studio é uma startup brasileira de tecnologia e inovação. Entramos onde o negócio cresceu mais rápido do que a forma de apresentá-lo e de operá-lo.",
  cta: "Falar com o estúdio",
  imagem: `${G}/delta-lena.jpg`,
  legenda: "Delta do rio Lena visto do espaço. Milhares de canais, um único sistema.",
  sintropia: {
    rotulo: "Por que esse nome",
    titulo: "Sintropia é a tendência de um sistema a se organizar.",
    texto: "Deixadas sozinhas, as coisas caminham para a desordem. Sintropia é o movimento contrário: intenção e energia colocadas para que um sistema ganhe forma. É o nosso critério em cada decisão: menos ruído, mais sentido, com tecnologia a serviço das pessoas.",
    inicio: "Ruído", fim: "Sentido",
  },
  rotuloPrincipios: "Como pensamos",
  fraseprincipios: "Quatro convicções que aparecem em cada projeto, do primeiro esboço à entrega.",
  principios: [
    { id: "produto-inteiro", titulo: "Produto inteiro", texto: "Estratégia, marca, interface e código nascem na mesma mesa. Quem desenha sabe como vai ser construído, e quem constrói sabe por que foi desenhado assim.", imagem: `${G}/escrivaninha-mecanica.jpg`, legenda: "Projeto de escrivaninha mecânica, c. 1805. Forma e mecanismo pensados juntos." },
    { id: "feito-para-durar", titulo: "Feito para durar", texto: "Estrutura antes de enfeite. O que entregamos carrega rápido, aguenta o crescimento e continua fazendo sentido quando a moda passar.", imagem: `${G}/ponte-salario.jpg`, legenda: "Ponte Salario, Roma, por Piranesi, 1757. Pedra sobre pedra, séculos depois." },
    { id: "clareza", titulo: "Clareza antes de tudo", texto: "Cada escolha é explicada em linguagem simples, sem jargão. Você decide sabendo o que está decidindo, e o resultado também fala claro com quem usa.", imagem: `${G}/basic-isotype.jpg`, legenda: "Basic by Isotype, 1937. Regras explicadas com desenho, para qualquer pessoa entender." },
    { id: "todo-o-brasil", titulo: "Para todo o Brasil", texto: "Atendemos a distância, com o mesmo cuidado de quem está na sala ao lado. A distância até o estúdio nunca é um problema do projeto.", imagem: `${ED}/todo-o-brasil.jpg`, legenda: "Mapa do Brasil de S. A. Mitchell, 1850." },
  ] as Item[],
  compromissos: {
    rotulo: "O combinado",
    titulo: "O que você pode esperar do estúdio.",
    itens: [
      { titulo: "Valor e prazo antes de começar", texto: "A proposta diz o que está incluído, quanto custa e quando fica pronto." },
      { titulo: "Aprovação em cada etapa", texto: "Nada avança sem você ver e concordar." },
      { titulo: "Um responsável pelo projeto", texto: "Do primeiro contato à entrega, você sabe com quem falar." },
      { titulo: "Conversa também depois", texto: "A entrega não encerra a relação. Se algo precisar de ajuste, o caminho é conhecido." },
    ] as Item[],
  },
  fatos: {
    titulo: "O estúdio",
    texto: "Atendimento direto, sem intermediários entre quem pede e quem faz.",
    grupos: [
      { rotulo: "Atendimento", itens: ["Todo o Brasil, a distância", "Português, inglês e espanhol"] },
      { rotulo: "Agenda", itens: ["Recebendo novos projetos"] },
    ],
  },
  fechamento: { titulo: "Quer ver o que dá para melhorar na sua empresa?", apoio: "Uma conversa curta, sem compromisso, para entender o momento do seu negócio.", cta: "Falar no WhatsApp" },
};

export const servicos = {
  titulo: "Construímos a forma como empresas aparecem, operam e crescem.",
  apoio: "Em vez de vender peças soltas, começamos pela pergunta que o seu negócio precisa responder e desenhamos a solução inteira a partir dela.",
  cta: "Falar com o estúdio",
  frentes: [
    { id: "presenca", nome: "Presença", pergunta: "Como a sua empresa é vista?", texto: "Antes de qualquer conversa, alguém já formou uma opinião sobre você. Trabalhamos para que essa primeira impressão diga a verdade sobre o seu negócio e faça a pessoa querer continuar.", imagem: `${G}/lente-farol.jpg`, legenda: "Corte de uma lente de farol, feita para ser vista de muito longe.",
      quando: ["A empresa cresceu e a imagem ficou para trás", "Quem chega não entende o que vocês fazem", "O cliente compara só pelo preço"],
      entrega: ["Posicionamento e narrativa", "Identidade visual completa", "Experiência digital de marca", "Vendas online", "Presença forte nas buscas"],
      },
    { id: "operacao", nome: "Operação", pergunta: "Como o trabalho acontece por dentro?", texto: "Toda empresa tem um jeito próprio de funcionar, e quase sempre ele está espalhado em planilhas e conversas. Transformamos esse jeito em uma ferramenta que a equipe gosta de usar.", imagem: `${G}/memoria-nucleo.jpg`, legenda: "Memória de núcleo trançada à mão. Cada fio no lugar certo.",
      quando: ["A rotina depende de planilhas e mensagens", "A informação mora na cabeça de poucas pessoas", "Cada novo cliente aumenta o retrabalho"],
      entrega: ["Agendas e fluxos de atendimento", "Portais para clientes", "Perfis, permissões e aprovações", "Painéis e relatórios"] },
    { id: "crescimento", nome: "Crescimento", pergunta: "Como cada cliente volta?", texto: "Crescer não é só atrair gente nova. Desenhamos o caminho entre a primeira conversa, a compra e a renovação, para que nada se perca e cada decisão tenha um número por trás.", imagem: `${G}/germinacao.jpg`, legenda: "Germinação de uma semente, em prancha escolar de Émile Deyrolle. O crescimento também tem desenho.",
      quando: ["Oportunidades se perdem entre uma conversa e outra", "Você quer transformar um serviço em assinatura", "As decisões são tomadas sem números confiáveis"],
      entrega: ["Jornada comercial de ponta a ponta", "Cobrança recorrente com cartão e Pix", "Acompanhamento automático", "Indicadores do negócio"] },
  ] as Frente[],
  rotuloApoio: "E o que sustenta as três",
  apoios: [
    { id: "conexoes", nome: "Conexões", pergunta: "Como as suas ferramentas conversam?", texto: "WhatsApp, pagamentos, gestão e serviços de terceiros trocando informação, sem ninguém copiando e colando.", imagem: `${G}/carta-minard.jpg`, legenda: "Carta de Charles Minard, 1858. Fluxos que se entendem em um olhar.", entrega: ["Integrações sob medida", "Acesso seguro", "Monitoramento contínuo"] },
    { id: "experiencia", nome: "Experiência", pergunta: "O que faz alguém lembrar de você?", texto: "Movimento, 3D e narrativa em rolagem, usados quando ajudam a contar a história e sempre leves em qualquer tela.", imagem: `${G}/galope.jpg`, legenda: "The Horse in Motion, Muybridge, 1878. O movimento visto em detalhe.", entrega: ["Narrativas em rolagem", "Cenas em 3D", "Microinterações"] },
  ] as Frente[],
  fechamento: { titulo: "Qual dessas perguntas é a mais urgente para você?", cta: "Falar no WhatsApp" },
};

export const contato = {
  titulo: "Vamos conversar sobre a sua empresa.",
  apoio: "O caminho mais rápido é o WhatsApp. Conte o que você precisa e respondemos com clareza, sem formulário e sem compromisso.",
  cta: "Falar no WhatsApp",
  rotulo: "Canais",
  canais: [
    { id: "whatsapp", titulo: "WhatsApp", texto: WHATSAPP, href: WA },
    { id: "email", titulo: "E-mail", texto: "contato@syntropicstudio.com.br", href: "mailto:contato@syntropicstudio.com.br" },
    { id: "instagram", titulo: "Instagram", texto: "@syntropicstudio", href: "https://instagram.com/syntropicstudio" },
    { id: "tiktok", titulo: "TikTok", texto: "@syntropic.studio", href: "https://www.tiktok.com/@syntropic.studio" },
  ] as Item[],
  preparo: {
    titulo: "Para a conversa render",
    itens: ["O que a sua empresa faz e para quem", "O que está travando hoje", "Onde você gostaria de chegar"],
  },
  fatos: [
    { id: "atendimento", titulo: "Atendimento", texto: "Todo o Brasil, a distância." },
    { id: "idiomas", titulo: "Idiomas", texto: "Português, inglês e espanhol." },
    { id: "agenda", titulo: "Agenda", texto: "Recebendo novos projetos." },
  ] as Item[],
  imagem: `${G}/floresta.jpg`,
  legenda: "Floresta virgem perto de Mangaratiba, por Rugendas, c. 1835.",
};

export const comoTrabalhamos = {
  titulo: "Da primeira conversa ao produto em uso.",
  apoio: "Um processo curto, com cada etapa à vista. Você acompanha, aprova e sabe sempre o que vem depois.",
  cta: "Começar pelo WhatsApp",
  passos: [
    { id: "conversa", titulo: "Conversa", texto: "Você conta como o negócio funciona hoje e o que precisa. Combinamos o que entra no projeto, o prazo e o valor.", recebe: ["Escopo combinado", "Proposta com valor e prazo"], imagem: `${G}/carta-portulano.jpg`, legenda: "Carta náutica de Guillaume Brouscon. Antes de agir, um mapa claro do terreno." },
    { id: "projeto", titulo: "Projeto", texto: "Estratégia, marca, interface e código avançam juntos. Você vê o trabalho tomando forma e aprova cada etapa antes de seguir.", recebe: ["Direção clara desde o início", "Protótipos para ver e testar", "Aprovação em cada etapa"], imagem: `${G}/oficio-maos.jpg`, legenda: "Prancha de Duhamel du Monceau, séc. XVIII. Cada parte feita já pensando na seguinte." },
    { id: "no-ar", titulo: "Em uso", texto: "O projeto chega rápido, funciona bem no celular e cresce com o negócio. Depois da entrega, você continua sabendo com quem falar.", recebe: ["Publicação acompanhada", "Orientação para a sua equipe", "Canal direto para ajustes"], imagem: `${G}/luzes-terra.jpg`, legenda: "Luzes da Terra à noite, NASA. O que foi construído, em uso." },
  ] as Passo[],
  perguntas: {
    titulo: "Perguntas frequentes",
    itens: [
      { titulo: "Vocês atendem a minha cidade?", texto: "Sim. Atendemos todo o Brasil, a distância." },
      { titulo: "Quem cuida do meu projeto?", texto: "Um responsável do estúdio acompanha o seu projeto de ponta a ponta, do primeiro contato à entrega." },
      { titulo: "Em que idiomas posso ser atendido?", texto: "Português, inglês e espanhol." },
      { titulo: "Quanto custa?", texto: "Depende do projeto. O valor vem na proposta, antes de começar, junto com o que está incluído e o prazo." },
    ] as Item[],
  },
  fechamento: { titulo: "Conte o que a sua empresa faz. Mandamos uma proposta clara.", cta: "Começar pelo WhatsApp" },
};

/**
 * /modelos — molde: claude.com/customers (conferido em 07/11/2026): título → um destaque grande → grade "mais" → chamada final.
 * Modelos = templates em "Acervo Syntropic Studio/Templates" (negócios fictícios). Capturas reais, sem tratamento
 * de cor (REGRAS-FOTO 5: print verdadeiro do trabalho feito). BRIEF-PAGINA-EMPRESA: modelo identificado como fictício.
 * Textos tirados dos READMEs dos modelos; aguardam a aprovação.
 * Ordem (15/11/2026, pedido do fundador): agro, odonto, hamburgueria, advocacia; os demais em ordem sorteada.
 */
export interface Modelo { id: string; nome: string; tipo: string; texto: string; computador: string; celular: string; linhas: { label: string; valor: string }[]; /** página do modelo já construída e servida pelo site */ demo?: string }
const MOD = "/syntropic/modelos";
export const modelos = {
  frase: "Primeiras impressões feitas para o cliente ficar.",
  apoio: "Templates de abertura criados pelo estúdio para marcas fictícias. Um retrato do cuidado que colocamos em cada projeto.",
  itens: [
    { titulo: "Identidade primeiro", texto: "Cada abertura nasce da personalidade da marca, não de um molde pronto." },
    { titulo: "Movimento com propósito", texto: "Animações que guiam o olhar e deixam a página leve." },
    { titulo: "Feito para qualquer tela", texto: "O mesmo acabamento no celular e no computador." },
    { titulo: "Pronto para ser seu", texto: "No seu projeto, cada detalhe ganha o seu nome, as suas cores e a sua voz." },
  ],
  etiqueta: "Template de marca fictícia",
  heros: [
    {
      /* construído pela Syntropic (repositório syntropic-templates); agropecuária, endereço e telefone fictícios; vídeo e fotos do Pexels */
      id: "terral-agro", nome: "Terral Agropecuária", tipo: "Agropecuária e casa de ração",
      texto: "Vídeo aéreo da lavoura na abertura e um mapa da região em que o cliente toca na cidade e vê a rota, os dias de entrega e o pedido pronto no WhatsApp.",
      computador: `${MOD}/terral-agro-capa.jpg`, celular: `${MOD}/terral-agro-celular.jpg`,
      linhas: [], demo: "/modelos-demo/terral-agro/",
    },
    {
      /* construído pela Syntropic (repositório syntropic-templates); clínica, equipe, números e avaliações fictícios; fotos do Pexels */
      id: "vertice-odonto", nome: "Vértice Odontologia", tipo: "Clínica odontológica",
      texto: "Tratamentos em círculo, antes e depois arrastável junto das avaliações, mapa animado das cidades atendidas e agenda que já abre o WhatsApp.",
      computador: `${MOD}/vertice-odonto-capa.jpg`, celular: `${MOD}/vertice-odonto-celular.jpg`,
      linhas: [], demo: "/modelos-demo/vertice-odonto/",
    },
    {
      /* pacote "caixa-quente-hero-para-claude.zip": só a hero, assets do próprio pacote */
      id: "caixa-quente", nome: "Caixa Quente Smash", tipo: "Hamburgueria e delivery",
      texto: "Céu aberto, tipografia condensada em azul e o smash no centro, com pedido em destaque e versão própria para o celular.",
      computador: `${MOD}/caixa-quente-capa.jpg`, celular: `${MOD}/caixa-quente-celular.jpg`,
      linhas: [], demo: "/modelos-demo/caixa-quente/",
    },
    {
      /* construído pela Syntropic (repositório syntropic-templates); escritório, equipe e inscrições fictícios; fotos do Pexels; publicidade conforme o Provimento 205/2021 da OAB */
      id: "arantes-leme", nome: "Arantes Leme Advocacia", tipo: "Escritório de advocacia",
      texto: "Têmis acendendo no escuro, áreas de atuação em sanfona, atendimento digital num celular que muda de tela com a rolagem e dúvidas com a base legal de cada resposta.",
      computador: `${MOD}/arantes-leme-capa.jpg`, celular: `${MOD}/arantes-leme-celular.jpg`,
      linhas: [], demo: "/modelos-demo/arantes-leme/",
    },
    {
      /* construído pela Syntropic a partir do prompt "Curved VHS Archive"; diretor e filmes fictícios */
      id: "acervo-leon-vasari", nome: "Acervo Leon Vasari", tipo: "Acervo de cinema",
      texto: "Fitas VHS numa prateleira curva em 3D. A capa abre uma ficha do filme que surge como tinta, com linha do tempo de 1955 a 1990.",
      computador: `${MOD}/acervo-vhs-capa.jpg`, celular: `${MOD}/acervo-vhs-celular.jpg`,
      linhas: [], demo: "/modelos-demo/acervo-vhs/",
    },
    {
      /* Ateliê e coleções fictícios; mídias originais do briefing Foldwild Studio. */
      id: "vira-folha", nome: "Ateliê Vira Folha", tipo: "Ateliê de arte em papel",
      texto: "Um pequeno mundo de esculturas em papel. Cinco coleções entre cores suaves, filme de abertura e transições que transformam a vitrine em cada peça.",
      computador: `${MOD}/vira-folha-capa.jpg`, celular: `${MOD}/vira-folha-celular.jpg`,
      linhas: [], demo: "/modelos-demo/vira-folha/",
    },
    {
      /* pacote "Maison Vell", traduzido e rebatizado; marca, peças e preços fictícios; modelos geradas por imagem */
      id: "casa-vell", nome: "Casa Vell", tipo: "Moda e lookbook",
      texto: "Passarela em profundidade: seis looks em fila e, a cada arraste, o próximo vem para a frente com as duas peças do look ao lado.",
      computador: `${MOD}/casa-vell-capa.jpg`, celular: `${MOD}/casa-vell-celular.jpg`,
      linhas: [], demo: "/modelos-demo/casa-vell/",
    },
  ] as Modelo[],
  breve: { titulo: "Mais templates a caminho.", texto: "Estamos preparando novas aberturas. Quer ver uma pensada para o seu ramo?", cta: "Pedir um template" },
  fechamento: {
    titulo: "Conte o que a sua empresa faz. A gente mostra o que dá para melhorar.",
    apoio: "Uma conversa curta, sem compromisso. Você sai com ideias claras para a primeira impressão da sua empresa.",
    cta: "Falar no WhatsApp",
  },
};

