# Home institucional da Syntropic Studio (07/11/2026)

Pedido do Henrique: a página principal fala da empresa primeiro, como a home de anthropic.com, sem abrir com os serviços. Os serviços vão para uma página própria. Imagens novas ou ideias de imagem são pedidas ao Codex (issue #59) ou ao Henrique; nada foi criado aqui.

## Estrutura (mesma ordem e escala da referência)

| Referência anthropic.com | Syntropic |
|---|---|
| Frase de abertura (h1) | "Design e tecnologia com propósito." (aprovado) + linha do "Sobre o estúdio" (v3) |
| Palco "Public Benefit Report" com colagem | Palco "Sintropia" (texto de TEXTOS-RASCUNHO), com a referência aprovada Pessoa pensando em painel Ivory; a faixa cresce até a largura total ao rolar |
| 3 anúncios | 3 cartões: O estúdio, Fundador (bio aprovada), Agenda (recebendo novos projetos, WhatsApp real) |
| Learn more (4 cards) | Conheça: Serviços, Como trabalhamos, Diagnóstico, Contato, com estudos do catálogo inteiros (1:1, contain) e marcados "estudo em revisão" |
| Header: News, Research, Policy, Commitments, Company, Try Claude, busca | Sobre, Serviços▾, Como trabalhamos▾, Contato▾, Português▾ (Português/English/Español por extenso, sem bandeira); sem busca |
| Footer, menu em tela cheia e banner de cookies | Em PT, com os grupos Serviços, Como trabalhamos, Estúdio, Termos e políticas, e assinatura "Design e tecnologia com propósito." |

## Rotas preparadas (não implementadas; abrem /destino-pendente)

`/sobre` · `/servicos` (6 frentes da proposta v5) · `/como-trabalhamos` · `/contato` · `/privacidade` · `/termos` · `/en` · `/es`.

## Rota de estudo

`/estudos/diagnostico`: a demonstração "Clareza para decidir" saiu da home (ver DEMO-DIAGNOSTICO.md).

## O que saiu

- Logo, wordmark e ícones sociais da Anthropic.
- A variante `?logo=anthropic`.
- A colagem animada e as imagens da referência.
- O popover "Related articles".
- Os textos em inglês.

A referência continua nas tags `referencia-anthropic-home*`. `scripts/compare.mjs` compara com o original e ficou obsoleto para esta versão.

## Tipografia e cores

- Newsreader 500 no h1, no palco e no display.
- Instrument Sans no restante: 680 com largura 96% nos títulos de card e botões; 500 com `tabular-nums` nos dados.
- Sem itálico.
- O nome "Syntropic Studio" segue em Sora 800, com a animação aprovada.
- Faixa do palco em Soft gray; etiquetas em Clay 700.

## Pendente com o Codex (issue #59, comentário 6706039866)

1. Composição 16:9 para o palco Sintropia.
2. Confirmação ou adaptação das 4 cenas de "Conheça". Resposta na hora mostra um quadrado de superfície raster sobre o Ivory.
3. Ícones funcionais próprios (hoje ainda são os da referência) e ícones de Instagram e WhatsApp.

## Verificação

- `node scripts/shots-home.mjs`: 360, 768 e 1440 px, sem rolagem horizontal e sem erros de console. Capturas em `docs/syntropic/capturas/home-*.png`.
- `npx playwright test --repeat-each=2`: 46/46.
- `npm run check`: ok.
