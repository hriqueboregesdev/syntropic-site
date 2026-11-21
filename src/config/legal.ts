/**
 * Política de privacidade e termos de uso publicados no site (08/11/2026).
 * Base: Repositório/docs/juridico/publicos/ (rascunhos de 31/10/2026), adaptados ao site atual:
 * hospedagem na Cloudflare, sem configurador, sem cookies. Pendente: revisão de advogado e CNPJ.
 */
export interface Secao { titulo: string; paragrafos: string[] }
export interface DocumentoLegal { titulo: string; apoio: string; atualizado: string; secoes: Secao[] }

const CONTATO = "contato@syntropicstudio.com.br";

export const privacidade: DocumentoLegal = {
  titulo: "Política de privacidade",
  apoio: "Quais dados tratamos quando você visita o site ou fala com a gente, por quê, por quanto tempo e quais são os seus direitos.",
  atualizado: "21 de novembro de 2026",
  secoes: [
    { titulo: "Quem somos", paragrafos: [
      "Syntropic Studio, startup de tecnologia e inovação com sede em Passos, Minas Gerais, Brasil. Somos os controladores dos dados tratados neste site, nos termos da Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018).",
      `Contato para assuntos de privacidade: ${CONTATO}.`,
    ] },
    { titulo: "O que coletamos e por quê", paragrafos: [
      "Ao navegar: dados técnicos registrados pela hospedagem, como endereço IP, navegador, páginas acessadas, data e hora. Servem para manter o site no ar e seguro (legítimo interesse, art. 7º, IX). Medimos as visitas e os toques nos botões de contato (WhatsApp, e-mail e briefing) de forma agregada, sem cookies e sem identificar você.",
      "Ao falar com a gente pelo WhatsApp ou por e-mail: nome, número ou e-mail e o que você escrever. Servem para responder e preparar uma proposta (procedimentos preliminares a contrato, art. 7º, V).",
      "Ao preencher o briefing ou o contrato no site: as respostas do briefing, os seus dados de identificação e, se assinar pelo site, a imagem da assinatura, a data, a hora e o endereço IP. Servem para preparar e executar o projeto e para provar a assinatura (art. 7º, II e V).",
      "Se você virar cliente: dados de identificação e cobrança e as conversas do projeto, para executar o contrato e cumprir obrigações legais (art. 7º, II e V).",
      "Não vendemos dados pessoais, não usamos rastreadores de publicidade e não tomamos decisões automatizadas sobre você.",
    ] },
    { titulo: "Cookies", paragrafos: [
      "Este site não usa cookies. Só o briefing guarda um rascunho das suas respostas no seu próprio aparelho, para você poder parar e continuar depois; ele é apagado depois do envio.",
    ] },
    { titulo: "Com quem compartilhamos", paragrafos: [
      "Somente com fornecedores necessários para operar: Cloudflare (hospedagem, segurança e medição agregada de visitas), WhatsApp/Meta (quando você escolhe conversar por lá) e o provedor de e-mail do domínio. Alguns ficam fora do Brasil; nesses casos a transferência segue as garantias do art. 33 da LGPD.",
      "Também compartilhamos com contador e autoridades quando a lei exigir.",
    ] },
    { titulo: "Por quanto tempo guardamos", paragrafos: [
      "Registros técnicos: pelo prazo da hospedagem e, quando aplicável, o mínimo exigido pelo Marco Civil da Internet. Conversas de quem não fechou projeto: até 12 meses após o último contato. Dados de clientes: durante o contrato e pelos prazos legais, em regra 5 anos.",
    ] },
    { titulo: "Seus direitos", paragrafos: [
      "Você pode pedir confirmação de tratamento, acesso, correção, anonimização, bloqueio ou eliminação, portabilidade, informação sobre compartilhamentos e revogação de consentimento (art. 18 da LGPD). Pessoas na União Europeia também têm os direitos do GDPR.",
      `Para exercer qualquer direito, escreva para ${CONTATO}. Respondemos em até 15 dias. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (gov.br/anpd).`,
    ] },
    { titulo: "Segurança", paragrafos: [
      "Usamos conexão criptografada (HTTPS), acesso restrito com verificação em duas etapas e o mínimo de dados necessário. Se houver um incidente que possa causar risco relevante a você, avisaremos você e a ANPD nos prazos da regulamentação.",
    ] },
    { titulo: "Mudanças", paragrafos: ["Se esta política mudar, a data no topo é atualizada."] },
  ],
};

export const termos: DocumentoLegal = {
  titulo: "Termos de uso",
  apoio: "As regras para usar este site. A contratação de qualquer serviço é feita por proposta e contrato próprios, que prevalecem sobre estes termos.",
  atualizado: "8 de novembro de 2026",
  secoes: [
    { titulo: "Quem somos", paragrafos: [
      `Syntropic Studio, Passos, Minas Gerais, Brasil. Contato: ${CONTATO} e WhatsApp +55 35 98403-8390.`,
    ] },
    { titulo: "O que o site oferece", paragrafos: [
      "Informações sobre o estúdio, os serviços e as formas de contratar, além de modelos criados para demonstração.",
    ] },
    { titulo: "Modelos e demonstrações", paragrafos: [
      "Os modelos usam marcas, pessoas e dados fictícios. Qualquer semelhança com empresas reais é coincidência. Eles ilustram o nosso trabalho e não são proposta, orçamento nem promessa de resultado. Escopo, prazo e valor só existem depois de proposta aceita e contrato assinado.",
    ] },
    { titulo: "Uso adequado", paragrafos: [
      "Você concorda em não tentar invadir, sobrecarregar ou burlar a segurança do site, não copiar o site ou partes dele para uso comercial e não usá-lo para fins ilegais.",
    ] },
    { titulo: "Propriedade intelectual", paragrafos: [
      "Textos, desenhos, código e a marca Syntropic Studio pertencem à Syntropic Studio ou são usados com licença. As imagens históricas do site são de domínio público. Fontes e bibliotecas abertas seguem suas próprias licenças. Você pode compartilhar links e citar trechos curtos com crédito.",
    ] },
    { titulo: "Links externos", paragrafos: [
      "Links para outros serviços, como WhatsApp e redes sociais, levam a plataformas com regras próprias, pelas quais não respondemos.",
    ] },
    { titulo: "Disponibilidade e responsabilidade", paragrafos: [
      "Trabalhamos para manter o site correto e no ar, mas ele pode ter interrupções. Na medida permitida pela lei, não respondemos por danos indiretos decorrentes do uso do site. Nada nestes termos limita direitos garantidos ao consumidor.",
    ] },
    { titulo: "Privacidade", paragrafos: ["O tratamento de dados pessoais segue a nossa Política de privacidade."] },
    { titulo: "Lei e foro", paragrafos: [
      "Valem as leis do Brasil. Fica eleito o foro da Comarca de Passos/MG, ressalvado o direito do consumidor de propor ação no foro do seu domicílio.",
    ] },
  ],
};

export const acessibilidade: DocumentoLegal = {
  titulo: "Acessibilidade",
  apoio: "Um site só cumpre o seu papel se todas as pessoas conseguirem usar. É assim que tratamos o assunto aqui e nos projetos do estúdio.",
  atualizado: "19 de novembro de 2026",
  secoes: [
    { titulo: "Nosso compromisso", paragrafos: ["Trabalhamos para seguir as diretrizes WCAG 2.2 no nível AA. É uma meta contínua: revisamos o site a cada mudança e corrigimos o que encontramos."] },
    { titulo: "O que já fazemos neste site", paragrafos: ["Navegação por teclado, com foco visível e atalho para pular ao conteúdo.", "Contraste adequado nos textos, títulos reais para leitores de tela e layout que se adapta do celular ao computador.", "Quem ativa a opção de reduzir movimento no sistema vê a página sem as animações de rolagem e sem a abertura animada."] },
    { titulo: "Limitações conhecidas", paragrafos: ["Algumas animações decorativas se movem sozinhas, de forma lenta: os pontos que se organizam na página Sobre e as bolinhas dos próximos modelos. Elas não trazem informação necessária para usar o site, não são lidas por leitores de tela e param quando o sistema pede para reduzir movimento.", "Os modelos de demonstração são peças criativas e podem não ter o mesmo nível de acessibilidade do restante do site."] },
    { titulo: "Encontrou uma barreira?", paragrafos: [`Escreva para ${CONTATO} ou chame no WhatsApp +55 35 98403-8390, contando a página e o que aconteceu. Toda mensagem é lida e tratada como prioridade.`] },
  ],
};

export const seguranca: DocumentoLegal = {
  titulo: "Segurança",
  apoio: "O que protegemos neste site, como trabalhamos com informações de clientes e como avisar se encontrar um problema.",
  atualizado: "19 de novembro de 2026",
  secoes: [
    { titulo: "Neste site", paragrafos: ["Toda a navegação usa conexão criptografada (HTTPS), com proteção contra a abertura do site dentro de páginas de terceiros.", "O site não usa cookies e não tem área de login. O briefing e o contrato enviados pelo site ficam guardados com acesso restrito, somente para o projeto."] },
    { titulo: "Nos projetos", paragrafos: ["Cada projeto recebe acesso restrito a quem precisa dele, separação entre ambiente de teste e de uso real e cópias de segurança definidas em proposta.", "Tratamos dados pessoais de acordo com a LGPD. Os detalhes sobre dados estão na nossa Política de privacidade."] },
    { titulo: "Encontrou uma falha?", paragrafos: [`Escreva para ${CONTATO} com o título "Segurança", descrevendo o problema e como reproduzi-lo. Pedimos que não divulgue a falha nem acesse dados de terceiros enquanto ela é analisada. Responderemos assim que possível e avisaremos quando estiver resolvida.`] },
  ],
};
