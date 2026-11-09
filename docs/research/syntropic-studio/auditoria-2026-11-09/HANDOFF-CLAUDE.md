# Handoff para o Claude — auditoria de 09/11/2026

## Objetivo

Usar as evidências desta pasta para melhorar clareza, confiança e contato do site sem perder sua direção editorial. O [relatório](RELATORIO.md) contém propostas, não decisões finais de marca ou autorização de publicação.

## Antes de editar

Leia as instruções do repositório e confira a versão atual. O publicado nesta coleta ainda tem “Sites que trazem clientes”, “Sistemas sob medida” e “Produtos e CRM”. A cópia local já contém alterações com frentes “Presença”, “Operação” e “Crescimento”. **Não restaurar o layout antigo nem aplicar o relatório como patch cego.** Reproduza o achado na versão em que for trabalhar e adapte a solução à direção aprovada.

A cópia local contém mudanças de outras sessões, inclusive renomes de componentes e remoção de pesquisas da referência. Esta auditoria não as alterou. A branch de documentação foi criada a partir da `main` remota e contém somente esta pasta. Não usar a branch da auditoria como origem para substituir o site local ou publicar uma versão antiga.

O contexto corporativo consultado cita identidade v4.1 e Sora/Manrope/IBM Plex Mono; o publicado usa Newsreader/Instrument Sans com uma fonte de marca. Reconcilie os documentos de marca vigentes antes de mudar famílias tipográficas.

## Ordem e aceite

| Trabalho | Local provável, a conferir na versão atual | Aceite |
|---|---|---|
| Leitura imediata | `src/components/sites/syntropic/abertura-marca.tsx` e layout | Oferta e ação acessíveis desde o primeiro quadro; nenhuma camada impede clicar; movimento reduzido preservado. |
| Contato na primeira dobra | `src/app/page.tsx`, `src/config/links.ts`, hero | Em 375 × 812, oferta curta e um CTA de conversa visíveis antes da seção conceitual; destino correto. |
| Reflow 320 px | cards/`announcements.tsx`, `globals.css` | `scrollWidth <= clientWidth` em 320 px após estabilização; todos os dados e CTAs legíveis. Testar a linha `s-dado-inline` e o tamanho mínimo dos itens do grid. |
| Semântica dos cards | componente dos serviços da home | Nenhum link solto dentro de `dl`; axe sem `definition-list`; mensagens de WhatsApp preservadas. |
| Serviços para PMEs | `src/config/paginas.ts`, `src/app/servicos/page.tsx` | Necessidade → entrega → exemplo → ação, sem depender de siglas. Tecnologias em detalhe secundário. |
| Compatibilidade das âncoras | configuração de links e seções de Serviços | Preservar ou redirecionar `#sites`, `#sistemas`, `#saas-crm`, `#integracoes`, `#motion` se a nomenclatura mudar. Fragmentos antigos não podem simplesmente deixar de existir. |
| Prova visual na home | home, conteúdo de Modelos | Amostras com rótulo de demonstração e objetivo; sem métricas, clientes ou depoimentos inventados. |
| Imagens | `public/syntropic/editorial/`, configuração de exportação e componentes | HTML final servido contém alternativas de tamanho efetivas; redução de bytes medida, sem recorte indevido. `sizes` sozinho, sem `srcset`, não seleciona uma imagem menor. |
| Acessibilidade das demos | `public/modelos-demo/` | Corrigir os seletores dos arquivos axe; verificar 1440 e 375 px, foco e diálogos nativos. |
| Contexto das demos | cabeçalho/rodapé leve de cada demo | “Demonstração fictícia”, retorno a Modelos e próxima ação comercial; simulações não parecem pedidos reais. |

## Casos de regressão úteis

- Home em 320, 375, 768, 1024, 1440 e 1920 px; não esconder overflow para apenas passar na medida.
- Novo visitante: conteúdo acessível sem esperar a abertura; visita seguinte não depende de storage funcionando.
- WhatsApp público: `5535984038390`. Mensagens de site, sistema e SaaS/CRM coerentes com a oferta correspondente.
- Menu: Enter abre, Escape fecha, foco retorna; navegação permanece dentro do diálogo enquanto aberto. Os testes desta coleta encontraram esse fluxo funcionando.
- Carrossel: próximo por clique e por Enter, contador e anúncio. Não remover controles de teclado para manter apenas swipe.
- Movimento reduzido: abertura ausente e sem animações CSS/WAAPI em execução no estado amostrado; verificar também timers/canvas se houver alterações.
- Âncoras: títulos de Serviços devem ficar visíveis abaixo do header; nesta coleta ficaram por volta de y=112 no mobile.
- SEO: um H1, title/description/canonical por página, OG, `ProfessionalService`, sitemap/robots e 404 real preservados.
- Modelo fictício: nenhum pedido real enviado. Caixa Quente explica a simulação em diálogo; preservar isso ao melhorar o aviso inicial.

## Como interpretar performance

Leia os arquivos Lighthouse e confirme `configSettings.formFactor`. Há duas rodadas mobile da home e uma desktop real. O arquivo `home-lighthouse-mobile-repeticao.json` teve seu nome corrigido depois que a configuração efetiva revelou que uma tentativa ainda era mobile. Os dados foram preservados e identificados; não usá-lo como desktop.

O Lighthouse não demonstra INP de usuários reais nem taxa de conversão. TBT mobile de 350–452 ms na home sugere investigar trabalho da thread principal; não equivale a INP. LCP curto também não elimina a espera imposta pela camada de abertura. Compare bytes, tarefas longas e acesso visual ao conteúdo, além da pontuação.

## Limites de escopo

Esta entrega é documentação de pesquisa. Não houve alteração da aplicação, merge, deploy, envio de WhatsApp/e-mail ou contratação. Publicar uma implementação é uma etapa separada, sujeita às instruções e autorizações vigentes do projeto.
