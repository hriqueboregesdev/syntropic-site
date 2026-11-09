# Auditoria do Syntropic Studio — 09/11/2026

**Nota geral editorial: 7,0/10.** O site tem uma base visual refinada, conteúdo honesto e navegação funcional. A maior oportunidade é mostrar mais cedo o que o cliente pode contratar, uma amostra do trabalho e o caminho para conversar. Na primeira visita, a abertura atrasa essa compreensão. A revisão inclui oito páginas institucionais e as três demonstrações ligadas a Modelos.

As notas abaixo são julgamento de produto, não pontuação Lighthouse nem previsão de conversão. Consideram clareza, confiança, ação, acabamento e os problemas técnicos observados. Não há dados de tráfego, leads ou pesquisa com clientes nesta auditoria.

## 1. Escopo, método e evidências

Visitas ao site publicado em Chromium, em **1440 × 900 e 375 × 812**, com leitura da página inteira, abertura do menu, coleta do DOM, rede, imagens, fontes, metadados e axe. A home recebeu verificações extras em 320, 768, 1024 e 1920 px. Também foram testados teclado, Escape, movimento reduzido e os controles do carrossel. Os resultados brutos ficam em [evidencias](evidencias/); as medições e limitações estão em [DADOS-TECNICOS.md](DADOS-TECNICOS.md).

Páginas descobertas antes da avaliação detalhada:

| Página | Cobertura |
|---|---|
| `/` | Home, mosaico, cards, carrossel e rodapé |
| `/sobre` | `#produto-inteiro`, `#feito-para-durar`, `#clareza`, `#todo-o-brasil`, `#fundador` |
| `/servicos` | `#sites`, `#sistemas`, `#saas-crm`, `#integracoes`, `#motion` |
| `/como-trabalhamos` | Processo, FAQ e `#diagnostico` |
| `/modelos` | Galeria e acesso às três demonstrações |
| `/contato` | WhatsApp, e-mail e `#instagram` |
| `/privacidade` | Texto, navegação, leitura e metadados |
| `/termos` | Texto, navegação, leitura e metadados |
| `/modelos-demo/caixa-quente/` | Abertura de hamburgueria |
| `/modelos-demo/acervo-vhs/` | Acervo fictício e navegação entre filmes |
| `/modelos-demo/casa-vell/` | Passarela de moda e controles |

Os links das demos com `index.html` redirecionam para essas URLs e retornam 200. O sitemap lista as oito páginas institucionais. Não apareceu outra página institucional no menu, rodapé, links internos ou sitemap coletados. As demos têm links `#` e ações de simulação; isso é tratado como escopo de demonstração, não como uma loja ou acervo completo. Foram verificados também robots.txt e uma URL inexistente, que devolveu 404.

**Mudanças em andamento:** a cópia local tem alterações extensas de outras sessões, com uma direção nova de serviços. Este relatório descreve a versão publicada observada nesta manhã. Não presume que o código local, a `main` remota e a publicação sejam iguais. Nenhum arquivo de aplicação foi modificado.

Para avaliar o visual final, prefira os arquivos `*-full-ready.png` e `*-ready.png`. As capturas `*-top.png` e algumas `*-full.png` registram a abertura ou sua saída e são evidência desse estado transitório, não de contraste permanente ruim.

## 2. Notas por página

| Página | Nota | Justificativa |
|---|---:|---|
| Home | **6,4** | Identidade editorial forte, mas a oferta e o contato ficam depois da abertura e de uma grande seção conceitual. |
| Sobre | **7,3** | Explica quem conduz e como pensa; repete a promessa da home e usa um mapa onde uma evidência humana teria mais força. |
| Serviços | **5,8** | Boa organização visual, porém vocabulário e listas de ferramentas atendem melhor a um comprador técnico. |
| Como trabalhamos | **8,0** | Processo simples e FAQ útil; falta tornar mais concreto o que o diagnóstico entrega e o passo seguinte. |
| Modelos | **7,6** | Trabalho visual e identificação honesta de marcas fictícias; a vitrine deveria ser mais fácil de descobrir na home. |
| Contato | **8,2** | Caminho direto, canais legíveis e ação evidente; pode orientar melhor o conteúdo da primeira mensagem. |
| Privacidade | **8,0** | Boa legibilidade e estrutura; faltam atalhos para seções. Nota de UX, sem validar o mérito jurídico. |
| Termos | **8,0** | Conteúdo dividido e escopo das demos explicado; pode melhorar navegação dentro do documento. Nota de UX. |
| Demo Caixa Quente | **6,8** | Direção visual memorável; há uso indevido de ARIA no desktop e necessidade de sinalização constante da simulação. |
| Demo Acervo VHS | **6,4** | Interação e composição distintas; contraste insuficiente em legendas e navegação com destinos de demonstração. |
| Demo Casa Vell | **6,6** | Passarela convincente; contraste baixo no menu desktop e contexto de demonstração pouco evidente na tela inicial. |

## 3. Top 10 por impacto

| # | Prioridade e área | Onde e evidência | Por que importa | Correção proposta |
|---|---|---|---|---|
| 1 | Alta · conversão/UX | A abertura `.s-abre` cobre o centro da tela aos **4,51 s**; já não cobre aos **5,01 s** na amostragem. Ver [abertura.json](evidencias/abertura.json). | A primeira impressão comunica a marca, mas adia oferta, prova e contato. | Mostrar conteúdo desde o primeiro quadro. Transferir o gesto de marca para o cabeçalho ou encurtá-lo sem bloquear a página. Se preservada, oferecer um controle explícito de pular. |
| 2 | Alta · conversão | Home mobile: “Conheça o estúdio” começa em **y≈843**, abaixo da viewport de 812 px; o primeiro link direto de WhatsApp nos cards aparece em **y≈1533**. | O interessado precisa passar por um manifesto antes de encontrar uma ação comercial clara. | Acrescentar à primeira seção um CTA preto “Conversar sobre meu projeto”, com apoio curto sobre sites e sistemas. Deixar “Ver modelos” como ação secundária. |
| 3 | Alta · copy | `/servicos`: “da arquitetura ao deploy”, “Multi-tenant”, “OAuth e SSO”, “GLSL”, listas de frameworks. | O cliente precisa traduzir tecnologia em benefício antes de reconhecer o que precisa. | Abrir cada serviço com situação de uso, entrega e próximo passo. Ex.: “Agendamentos espalhados em mensagens?” → “Uma agenda com clientes, horários e histórico”. Levar tecnologias para um detalhe opcional. |
| 4 | Alta · responsividade | Home em **320 px**: documento com **370 px**, cards de serviço com largura ≈338 px a partir de x=32. Ver [diagnóstico](evidencias/overflow-320-diagnostico.json). | Cria rolagem horizontal numa largura relevante para reflow e telas pequenas. | Revisar largura intrínseca do grid e dados em `nowrap`; aplicar `min-width:0` nos itens e empilhar/quebrar as linhas “Para” e “Orçamento” quando não couberem. Validar em 320 e 375 px. Não mascarar com `overflow-x:hidden`. |
| 5 | Alta · confiança | Home repete valores do estúdio e não mostra os modelos; no desktop 1440, o acesso a Modelos depende do menu ou grupo fechado do rodapé. | Existe demonstração real de capacidade visual, mas ela não participa da primeira decisão. | Colocar uma pequena seleção de modelos após a oferta, com objetivo, entrega e rótulo “Projeto demonstrativo · marca fictícia”. Acrescentar projetos reais e resultados somente quando disponíveis e autorizados. |
| 6 | Média/alta · performance | Home: JPEGs sem `srcset`; Lighthouse mobile estima **1.241 KiB** de economia em imagens. `todo-o-brasil.jpg` transfere cerca de **420 KiB** após rolagem. | Custo de dados desnecessário e mais trabalho para o aparelho, mesmo com bom LCP de laboratório. | Exportar tamanhos adequados em WebP/AVIF, usar `srcset/sizes` efetivos no HTML exportado e carregar imagens fora de tela sob demanda. Medir de novo preservando o tratamento visual. Não aplicar lazy indiscriminadamente ao conteúdo crítico. |
| 7 | Média · conversão/design | Cards da home: o link de WhatsApp é “Sem compromisso”, enquanto o botão mais aparente é “Ver o que inclui”. | A ação que abre uma conversa parece uma condição de orçamento. | Usar “Conversar sobre um site/sistema/CRM” no CTA principal; manter “Sem compromisso” como microcopy. Preservar as três mensagens pré-preenchidas corretas. |
| 8 | Média · acessibilidade | Três cards da home: axe e Lighthouse apontam `<a>` como filho direto de `<dl>`. | Estrutura inválida prejudica a interpretação consistente das relações entre termos e descrições. | Manter apenas grupos válidos de `dt/dd` no `dl` e mover “Ver o que inclui” para fora da lista. Executar axe depois da alteração. |
| 9 | Média · acessibilidade das demos | Acervo: contraste **4,41:1** em texto normal; Casa Vell desktop: **2,27:1** nos links “A Casa”, “Lookbook” e “Loja”. Caixa Quente: `aria-label` em `<p>` sem papel que o permita. | A vitrine precisa sustentar a promessa de acabamento e acessibilidade. | Escurecer os tokens desses textos até cumprir o requisito aplicável; remover o ARIA desnecessário do parágrafo e manter a frase como texto acessível. Retestar desktop e mobile, incluindo os modais. |
| 10 | Média · confiança/continuidade | Demos abrem páginas independentes; Casa Vell mostra “Entrar”, “Sacola (0)” e “Comprar o look” sem aviso visível equivalente ao rótulo da galeria. | O visitante pode interpretar uma abertura de demonstração como serviço completo ou perder a ligação com o estúdio. | Adicionar faixa discreta “Demonstração fictícia”, link de volta a Modelos e CTA “Quero algo assim”. Explicar a simulação nas ações que não representam funcionalidades completas. |

Não foi encontrado um bloqueio geral de navegação, 404 em página do menu ou número incorreto de WhatsApp. Não há base para afirmar perda percentual de conversão ou “SEO quebrado”.

## 4. Avaliação página por página

### Home

- **5 segundos:** o acesso frio pode estar saindo da abertura; depois dela, a frase “Design e tecnologia com propósito” é elegante, mas ampla.
- **Informação:** a sequência atual é apresentação → Sintropia/mosaico → serviços → valores. A oferta fica tarde, sobretudo no mobile.
- **Copy:** “Rotinas que vivem em planilha” e “Sites que trazem clientes” aproximam o assunto do cotidiano. “Produto inteiro” pede uma demonstração concreta ao lado.
- **Visual:** tons quentes, imagens de arquivo e linhas finas formam uma direção coerente. O mosaico ocupa muito espaço para sua função comercial.
- **Interações:** o carrossel mobile avançou `01 / 04 → 02 / 04` por clique e `→ 03 / 04` por Enter; há anúncio `aria-live`. O trecho de próximo card é uma indicação deliberada de navegação, não erro por si só.
- **Confiança:** não apresentar os modelos aqui desperdiça material já disponível; não substituir isso por depoimentos fictícios.
- **CTA:** apresentar o WhatsApp antes do mosaico e tornar o botão dos serviços específico.

### Sobre

- **5 segundos:** a mesma promessa da home reforça consistência, mas pouco acrescenta sobre a pessoa e o estúdio.
- **Informação:** valores, fundador, Sintropia e atendimento estão separados com clareza.
- **Copy:** a explicação de que uma pessoa acompanha o projeto é concreta e deve ser preservada.
- **Visual:** a seção “Quem conduz” usa um mapa histórico, não retrato; é uma escolha editorial, mas oferece pouca evidência de quem atende.
- **Interações:** links e âncoras mapeados estão presentes; a página tem CTA no topo para Contato e WhatsApp no final.
- **Confiança:** antecipar “Henrique Borges” e a responsabilidade pelo projeto. Considerar fotografia real autorizada ou uma imagem de trabalho real com contexto.
- **CTA:** “Conversar com o Henrique sobre meu projeto” pode ser testado se corresponder à operação de atendimento.

### Serviços

- **5 segundos:** “Serviços” informa a categoria; o subtítulo exige familiaridade com SaaS, CRM e deploy.
- **Informação:** as cinco famílias e âncoras organizam o catálogo, mas longas listas técnicas dominam o conteúdo.
- **Copy:** trocar a abertura de capacidades por problemas reconhecíveis, entregas e limites de escopo.
- **Visual:** grid e alinhamento são consistentes; diferenciar ofertas com uma amostra visual de interface seria mais útil que acrescentar ornamento.
- **Interações:** preservar `#sites`, `#sistemas`, `#saas-crm`, `#integracoes` e `#motion` enquanto existirem links publicados para elas.
- **Confiança:** a frase “Performance medida (Core Web Vitals)” ganharia força com um exemplo de verificação e seus limites, sem transformar score em garantia.
- **CTA:** acrescentar conversa contextual no final de cada serviço. “Fale com a gente” leva a Contato; o WhatsApp direto atual aparece no fechamento.

### Como trabalhamos

- **5 segundos:** título claro e proposta de acompanhamento do início ao fim.
- **Informação:** três etapas, FAQ e fechamento criam uma leitura fácil.
- **Copy:** “Você acompanha cada etapa e aprova antes de seguir” reduz insegurança; “vai ao ar rápido” pode ser trocado por um compromisso verificável sobre combinar prazo na proposta.
- **Visual:** bom ritmo e poucas distrações. Adicionar entregáveis às etapas melhora a densidade sem aumentar o número de seções.
- **Interações:** “Fazer o diagnóstico grátis” leva ao contato no WhatsApp; não foi encontrada uma ferramenta de diagnóstico nesta versão publicada.
- **Confiança:** a explicação de custo sob proposta é útil; não inventar tabela de preços ou prazo padrão.
- **CTA:** explicitar “Pedir diagnóstico pelo WhatsApp”, com instrução para enviar nome do negócio e site, se houver.

### Modelos

- **5 segundos:** a promessa é visual e os exemplos revelam capacidade de execução.
- **Informação:** benefícios antes da galeria alongam o caminho até o trabalho; reduzir esse preâmbulo.
- **Copy:** “Templates de abertura” descreve melhor o escopo que “site completo”. Manter a distinção.
- **Visual:** três linguagens diferentes, com boa apresentação das miniaturas; o bloco “Mais templates a caminho” pode ter menos peso que trabalhos disponíveis.
- **Interações:** os três destinos existem e responderam 200; abrir uma demo muda completamente o contexto de navegação.
- **Confiança:** o selo “Template · negócio fictício” é um ponto positivo. Resultados de negócio não foram demonstrados.
- **CTA:** por modelo, combinar “Abrir demonstração” com “Conversar sobre algo assim”, sem prometer o mesmo escopo para todo projeto.

### Contato

- **5 segundos:** fica claro que a conversa começa pelo WhatsApp.
- **Informação:** canais, alcance, idiomas e agenda são fáceis de localizar.
- **Copy:** “Conte o que você precisa” é simples; pode orientar quem ainda não sabe descrever o projeto.
- **Visual:** página limpa e funcional, sem necessidade de formulário adicional.
- **Interações:** número, e-mail e Instagram têm destinos coerentes; links foram inspecionados, sem envio de mensagem.
- **Confiança:** agenda e atendimento direto ajudam; não adicionar prazo de resposta sem confirmação operacional.
- **CTA:** sugerir mensagem curta: “Olá! Meu negócio é [nome] e quero conversar sobre [necessidade].” Manter alternativa por e-mail.

### Privacidade

- **5 segundos:** título e resumo explicam a finalidade.
- **Informação:** oito seções numeradas; um índice com âncoras ajudaria sobretudo no celular.
- **Copy:** linguagem acessível para o tema; esta auditoria não determina validade de bases legais, prazos ou cláusulas.
- **Visual:** coluna de leitura e divisórias funcionam; evitar larguras extensas para o corpo.
- **Interações:** oferecer atalhos para Contato, Direitos e Cookies, com foco e rolagem previsíveis.
- **Confiança:** data de atualização e identificação são úteis. A abrangência de frases sobre cookies/terceiros deve considerar também as demos, que fazem requisições a fontes externas; isso não comprova uso de cookies.
- **CTA:** o objetivo aqui é localizar informação e o canal de privacidade, sem competir com um CTA comercial.

### Termos

- **5 segundos:** a distinção entre usar o site e contratar um projeto está clara.
- **Informação:** nove seções; falta índice e navegação de retorno ao topo.
- **Copy:** preservar a explicação de que modelos são fictícios e não representam proposta ou promessa de resultado.
- **Visual:** mantém o sistema das páginas institucionais e uma leitura confortável nos tamanhos principais testados.
- **Interações:** transformar a menção interna à Política de privacidade em um link contextual, mantendo também a do rodapé.
- **Confiança:** a separação entre demonstração e contratação é boa; não foi feita análise jurídica das cláusulas.
- **CTA:** facilitar acesso à política e ao contato; não há necessidade de adicionar botão de venda em cada seção.

### Demonstrações

| Aspecto | Caixa Quente | Acervo VHS | Casa Vell |
|---|---|---|---|
| 5 segundos | Produto e ação de pedido claros. | Linguagem de cinema bem definida. | Linguagem de moda e compra reconhecível. |
| Hierarquia | Produto central e título dividido. | Fitas, filme selecionado e linha do tempo. | Passarela, look e peças associadas. |
| Copy | Curta e adequada ao exemplo. | Muitos títulos e metadados; legendas pequenas. | Texto de campanha plausível, mas sem aviso evidente da ficção na primeira tela. |
| Visual | Azul/amarelo e recorte de produto fortes. | Boa distinção do institucional. | Profundidade e composição sofisticadas. |
| Interação | Ação de pedido é uma simulação. | Setas próprias para mudar filme. | Instrução para arrastar ou usar setas. |
| Confiança | Explicar escopo e permitir voltar ao estúdio. | Rotular acervo fictício e destinos de teste. | Evitar aparência de compra real sem contexto de demonstração. |
| CTA | “Quero uma abertura assim” no retorno. | “Conversar sobre um projeto cultural”. | “Conversar sobre uma experiência para minha marca”. |

Os detalhes dos testes de interação estão em `interacoes-demos.json`, e os achados de acessibilidade em cada `*-axe.json`. Não são auditorias de checkout, estoque, pagamento ou catálogo completo.

## 5. Plano de redesign premium

### Sistema visual proposto

**Preservar:** fundo Ivory, texto escuro, Clay como acento, rodapé escuro, imagens com intenção editorial e microinterações discretas. O salto de qualidade deve vir de seleção, hierarquia e prova do trabalho.

- **Tipografia:** o publicado usa Newsreader nos títulos/copy editorial e Instrument Sans no corpo, mais uma fonte de marca. O contexto corporativo ainda cita Sora/Manrope/IBM Plex Mono. Registrar essa divergência e reconciliar a direção vigente antes de trocar famílias. O plano pode ser aplicado à família aprovada.
- **Escala sugerida para protótipo:** H1 de 40–48 px no celular e 64–80 px no desktop; H2 30–40/44–56 px; corpo 16–18 px com entrelinha 1,5–1,65. Manter títulos curtos e apoio fora do H1. São diretrizes propostas, não medidas do site atual.
- **Grid:** conteúdo de até 1280 px; margens de 20–24 px no mobile e 64–80 px no desktop; colunas de texto de aproximadamente 60–70 caracteres. Evitar que o espaçamento de manifesto atrase a oferta.
- **Ritmo:** escala 8/16/24/32/48/64/96; seções com 48–64 px no mobile e 80–112 px no desktop. Reduzir o padding interno dos cards em telas estreitas.
- **Cores:** usar o Clay em pequenos detalhes, não em texto longo claro; testar os pares reais em todos os estados. Não adicionar novas cores para cada seção.
- **Imagens:** uma função por imagem: trabalho, pessoa, processo ou conceito. Priorizar amostras de trabalho próximo à decisão comercial. Um mosaico menor pode preservar a personalidade sem monopolizar o início.
- **Motion:** feedback de 120–200 ms para botões e 180–260 ms para pequenas transições; nenhuma espera obrigatória para ler ou clicar. Manter `prefers-reduced-motion`, teclado e foco. Se houver movimento contínuo que exija pausa, oferecer controle visível.
- **Alvos:** mirar 44 × 44 px nas ações principais de toque como critério de conforto. Isso não equivale a declarar que todo alvo menor viola WCAG: o mínimo AA de 2.5.8 é 24 × 24 px, com exceções e condições de espaçamento. [W3C](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).

### Antes → depois, por página

| Página | Antes observado | Depois proposto e motivo |
|---|---|---|
| Home | Promessa ampla + mosaico + “Conheça o estúdio”. | “Sites e sistemas para o seu negócio funcionar melhor.” + explicação curta + WhatsApp + dois modelos. Torna oferta e evidência visíveis cedo. |
| Sobre | Repete “Design e tecnologia com propósito” e usa mapa em “Quem conduz”. | “Um responsável, do primeiro contato à entrega.” + Henrique e trabalho real. Aproveita o diferencial já declarado. |
| Serviços | “Da arquitetura ao deploy” e listas de ferramentas. | “O que hoje dá trabalho pode virar uma ferramenta simples.” + situações, entregas, exemplo e CTA por serviço. Reduz tradução técnica. |
| Como trabalhamos | Diagnóstico → Projeto → No ar, com descrição geral. | Mesmas três etapas com entrada, decisão e entregável: conversa → proposta/escopo → entrega e orientação. Validar os entregáveis com a operação. |
| Modelos | Quatro argumentos antes da galeria e “Em breve” com peso de card. | Galeria cedo, escopo honesto por peça, retorno claro das demos. O trabalho passa a sustentar a promessa. |
| Contato | “Conte o que você precisa”. | “Conte o nome do seu negócio e o que você quer melhorar.” + exemplo de mensagem. Ajuda quem chega sem briefing. |
| Privacidade | Documento sem sumário. | Resumo, atualização, índice e link para falar sobre privacidade. Facilita encontrar informação. |
| Termos | Documento sem atalhos e menção à política no corpo. | Índice, política clicável e navegação de retorno. Melhora consulta sem alterar cláusulas. |
| Caixa Quente | Hero isolado de simulação. | Preservar hero, ajustar ARIA e acrescentar faixa de demonstração/retorno. |
| Acervo VHS | Composição elaborada com texto secundário pouco contrastado. | Mesma composição com legendas legíveis, controles explícitos e retorno. |
| Casa Vell | Aparência de loja autônoma com menu claro demais. | Contraste correto, indicação de simulação e ligação com o projeto do estúdio. |

### Três diferenças aplicáveis por página em relação à referência

A comparação usa observação visual da [home](https://www.anthropic.com/) e de [Company](https://www.anthropic.com/company), registradas em screenshots. Para páginas sem equivalente inspecionado, aplica princípios dessas telas, não presume uma auditoria do restante da Anthropic.

| Página | Três aplicações da referência |
|---|---|
| Home | Entrada direta; um foco visual; conteúdo demonstrável. |
| Sobre | Identidade específica; imagem humana contextual; valores concretos. |
| Serviços | Títulos claros; menos densidade técnica; exemplos visuais. |
| Como trabalhamos | Ritmo previsível; entregáveis visíveis; ação explícita. |
| Modelos | Obra primeiro; legenda precisa; hierarquia de ações. |
| Contato | Clareza funcional; canal prioritário; detalhes subordinados. |
| Privacidade | Coluna legível; navegação editorial; data destacada. |
| Termos | Sumário; seções consistentes; links contextuais. |
| Caixa Quente | Acabamento consistente; contexto visível; controles legíveis. |
| Acervo VHS | Hierarquia editorial; contraste; legenda disciplinada. |
| Casa Vell | Respiro; contraste de navegação; intenção inequívoca. |

Não importar a linguagem enterprise, a escala institucional ou a dependência de reconhecimento de marca. O Syntropic precisa explicar o que entrega a um dono de negócio que ainda está conhecendo o estúdio.

## 6. Quick wins — até uma hora cada

Estimativas para alguém com o ambiente pronto; não incluem publicação. Aplicar sobre a versão de código reconciliada com a produção.

1. **20–40 min:** colocar um CTA de WhatsApp e “Ver modelos” junto à apresentação da home.
2. **15–30 min:** separar o apoio do H1 e encurtar a primeira frase, preservando a voz.
3. **20–40 min:** renomear os links “Sem compromisso” com ação por serviço; manter a condição ao lado.
4. **15–30 min:** retirar o link solto de dentro dos três `dl` e rodar axe.
5. **30–50 min:** corrigir quebra/empilhamento dos dados dos cards em 320 px e verificar 375 px.
6. **20–40 min:** substituir “deploy”, “multi-tenant” e “OAuth/SSO” na leitura principal por explicações de uso.
7. **20–40 min:** incluir um link visível para Modelos na primeira parte da home e na navegação principal.
8. **15–30 min:** ajustar contraste dos tokens das duas demos e o ARIA de Caixa Quente.
9. **20–40 min:** acrescentar contexto fictício e retorno ao estúdio nas demos.
10. **30–50 min:** criar índices com âncoras em Privacidade e Termos, sem editar o mérito dos textos.

A revisão da abertura e a exportação completa de imagens são prioridades, mas não prometo concluí-las em menos de uma hora sem conferir as dependências atuais.

## 7. O que preservar

- Linguagem simples nas dores dos cards e no processo; atendimento direto e fundador identificado.
- Avisos honestos de marcas fictícias. Os modelos são demonstrações de execução, não cases com resultado comercial comprovado.
- Canais corretos e três mensagens de WhatsApp específicas por serviço.
- URLs e âncoras funcionais; manter compatibilidade se a organização dos serviços mudar.
- Paleta contida, fundo quente, divisórias, respiro e direção editorial das imagens.
- Skip link com foco visível; menu que abre por Enter, fecha por Escape e devolve foco; suporte a movimento reduzido.
- Carrossel mobile com botões, teclado, contador e anúncio de mudança; quatro itens lado a lado em 1440 px.
- Titles, descriptions, canonical, Open Graph, dados `ProfessionalService`, robots e sitemap já presentes. Não recomeçar o SEO técnico do zero.
- FAQ sobre custo sob proposta, atendimento e responsável; não substituir clareza por garantias não confirmadas.

## 8. Sequência sugerida

**Primeiro:** reconciliar versões, corrigir overflow e semântica, liberar leitura imediata, dar destaque a contato e modelos. **Depois:** reescrever Serviços em torno de necessidades e entregas; integrar prova visual à home e Sobre. **Em seguida:** otimizar imagens e trabalho de JavaScript, medindo antes/depois. **Por último:** refinar o mosaico, espaçamentos e transições sobre um fluxo comercial já claro.

A implementação e a publicação ficam para uma etapa própria. O [handoff](HANDOFF-CLAUDE.md) aponta os arquivos prováveis, critérios de aceitação e cuidados com as alterações já em andamento.
