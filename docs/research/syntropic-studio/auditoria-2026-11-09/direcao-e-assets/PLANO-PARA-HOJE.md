# Plano para uma versão pronta para publicar hoje — 09/11/2026

**Minha recomendação: fechar uma versão editorial bem resolvida, com uma hero marcante, oferta clara, prova visual e contato fácil.** O acabamento vem da consistência e da escolha de poucas coisas excelentes. Um site pode ficar pronto para publicar hoje sem encerrar para sempre o trabalho de conteúdo, portfólio e melhoria contínua.

“100% pronto” deve significar uma definição verificável de entrega, não ausência absoluta de qualquer melhoria futura. O plano abaixo estima **6 a 8 horas de trabalho focado**, depois de reconciliar o código atual. É planejamento, não garantia de prazo: mudanças estruturais ou falhas descobertas na validação podem exigir ajuste.

## Decisões que evitam dispersão

- Manter o caráter editorial: fundo quente, tipografia com hierarquia, arte/fotografia com matéria e rodapé escuro.
- Usar a hero de Opus 5.5 como referência de composição e imagem. O topo deve continuar explicando o Syntropic e levando ao contato, com conteúdo disponível imediatamente.
- Preservar as famílias tipográficas já aplicadas nesta rodada. Registrar eventual divergência de manual para reconciliação, sem reabrir toda a identidade hoje.
- Hero com três recortes escolhidos e um sistema simples de movimento. Evitar aumentar o número de tecnologias, efeitos ou cenas.
- Usar trabalhos demonstrativos de forma honesta enquanto não houver cases reais autorizados. Não inventar números, depoimentos, clientes, prazo fixo ou garantia de resultado.
- Consolidar o que está em andamento. O publicado observado ainda mostra os três cards antigos; a cópia local já contém frentes novas. Não restaurar o publicado sobre a versão local.

## O que ainda falta fechar

| Frente | Situação identificada | Resultado necessário hoje |
|---|---|---|
| Versão de trabalho | Local, `main` remota e publicação divergem. | Um responsável pela integração identifica o ponto de partida e preserva trabalho de outras sessões. |
| Primeira impressão | Abertura cobre a página por cerca de 5 s na auditoria; oferta e contato chegam tarde no mobile. | Topo disponível imediatamente, frase clara, CTA e link para modelos. |
| Imagens | Mosaico grande e seleção rejeitada pelo Henrique; nova referência recebida. | Seleção curta deste pacote, recortes coerentes e formatos responsivos. |
| Conteúdo de Serviços | O publicado concentra siglas e ferramentas. | Necessidade → entrega → exemplo → conversa, adequado ao dono de negócio. |
| Confiança | Modelos existentes ficam pouco visíveis na home. | Dois ou três exemplos na jornada principal, sempre identificados como fictícios. |
| Bugs/acessibilidade | Overflow em 320 px, estrutura `dl` inválida e problemas nas demos. | Reproduzir no código atual, corrigir os que persistirem e demonstrar a verificação. |
| Movimento | Há efeitos, mas falta uma regra pequena e consistente que ligue as páginas. | Tokens de duração/curva e os seis comportamentos definidos no documento de motion. |
| Conclusão | Ainda falta uma rodada integrada na versão final. | Links, mobile, teclado, imagens, SEO, build e publicação/reversão conferidos. |

## Sequência de execução

| Bloco | Tempo de referência | Trabalho | Evidência de saída |
|---|---:|---|---|
| 1. Consolidar | 20–40 min | Ler instruções, comparar estado local, separar arquivos concorrentes e definir um único ponto de integração. | Branch e escopo registrados; nenhum trabalho anterior perdido. |
| 2. Fechar hero e linguagem | 60–90 min | Testar combinação A da curadoria, ajustar recortes desktop/mobile, título, apoio e ação. Mostrar duas larguras antes de propagar o desenho. | Capturas 375 e 1440, sem espera obrigatória e com CTA claro. |
| 3. Jornada e copy | 60–90 min | Home → modelos → serviços → contato. Simplificar Serviços, manter processo/FAQ e melhorar presença do fundador em Sobre. | Leitura completa com textos finais e ações contextuais. |
| 4. Corrigir e otimizar | 45–75 min | Reflow, `dl`, contraste/ARIA nas demos, formatos de imagem, dimensões e carregamento. | Problemas da auditoria resolvidos ou justificados na versão atual. |
| 5. Motion consistente | 45–60 min | Implementar somente os comportamentos previstos; respeitar foco, interrupção, movimento reduzido e toque. | Gravação curta ou revisão do preview, com navegação rápida e lenta. |
| 6. Revisão final | 60–90 min | Todas as páginas, cinco larguras relevantes, teclado, links, metadata, console e checks do projeto. | Lista de aceite preenchida e capturas da versão candidata. |
| 7. Publicação e verificação | 20–35 min | Depois da autorização de publicação aplicável: registrar versão, publicar, conferir domínio e manter reversão disponível. | Commit/build identificados e verificação do site publicado. |

Trabalhar nesses blocos em sequência ajuda a evitar refazer animações e imagens depois de mudar o layout. Se mais de uma sessão estiver ativa, separar conjuntos de arquivos e manter uma única integração; este plano não pressupõe autorização para iniciar novos agentes.

## Direção da home

1. **Apresentação:** o que o estúdio resolve, para quem e uma ação de conversa. Exemplo proposto: “Design e tecnologia para o seu negócio funcionar melhor.” Apoio: “Criamos a presença digital e as ferramentas que ajudam a apresentar seu trabalho, organizar a rotina e acompanhar clientes.” Ajustar ao escopo real aprovado.
2. **Hero editorial:** tríptico com matéria, luz e espaço. O título e o CTA não dependem de a animação terminar. Em tela pequena, oferta e ação aparecem antes de uma hero alta.
3. **Três frentes:** usar a nomenclatura que estiver aprovada, acompanhada de entregas reconhecíveis: site, agenda, portal, sistema ou CRM. Nomes conceituais sozinhos não devem exigir adivinhação.
4. **Trabalho:** dois ou três modelos com contexto e rótulo de demonstração.
5. **Processo em três etapas:** diagnóstico, proposta/projeto, entrega e orientação, conforme o processo verdadeiro.
6. **Fechamento:** convite curto, WhatsApp e alternativa por e-mail; rodapé útil.

## Critério de pronto para hoje

- [ ] Home explica a oferta sem depender de rolagem longa ou animação.
- [ ] WhatsApp funciona e as mensagens correspondem à necessidade escolhida.
- [ ] O usuário consegue ver trabalho, entender serviços e chegar ao contato sem se perder.
- [ ] Todas as páginas do menu e rodapé têm conteúdo final; partes inacabadas não aparecem como produto disponível.
- [ ] Nenhum overflow global em 320, 375, 768, 1024 e 1440 px; recortes e botões conferidos.
- [ ] Menu, carrosséis, links e diálogos funcionam por teclado, com foco visível e Escape.
- [ ] Movimento reduzido funciona; conteúdo não nasce invisível esperando JS.
- [ ] Imagens não quebram, não são esticadas e usam a variante adequada.
- [ ] Labels fictícios, autoria/procedência e canais públicos estão corretos.
- [ ] Title, description, canonical, OG, sitemap, robots e 404 continuam corretos.
- [ ] `npm run check` e os testes pertinentes à implementação passam. Não tratar a auditoria como teste da versão nova.
- [ ] Console e rede revistos no preview de produção; uma conferência em aparelho real, se disponível.
- [ ] Versão de publicação e reversão registradas; domínio conferido depois de publicar.

## Melhor deixar para depois da versão de hoje

Pack completo de ilustrações, cenas 3D novas, trilha sonora, idiomas completos, novos modelos e uma reinvenção de cada página. A amostra de desenho é uma decisão de direção; o lançamento não precisa esperar doze ilustrações ainda não aprovadas.

A prova comercial real — projetos, resultados e depoimentos autorizados — pode crescer depois. Hoje, a alternativa correta é mostrar o trabalho demonstrativo com clareza.
