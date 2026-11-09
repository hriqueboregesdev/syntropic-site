# Auditoria Syntropic Studio — 09/11/2026

Pacote de pesquisa da versão publicada em **syntropicstudio.com.br**, preparado para Henrique e os agentes que continuarão o trabalho.

1. [RELATORIO.md](RELATORIO.md): notas das 11 páginas, Top 10, avaliação por página, redesign, quick wins e o que preservar.
2. [DADOS-TECNICOS.md](DADOS-TECNICOS.md): medições, cobertura, acessibilidade, SEO e limites dos testes.
3. [HANDOFF-CLAUDE.md](HANDOFF-CLAUDE.md): ordem de trabalho, localização provável no código e critérios de aceitação.
4. [FONTES.md](FONTES.md): URLs, contexto consultado e referências primárias.
5. [GALERIA.md](GALERIA.md): índice das capturas finais em desktop e mobile.
6. [PROMPT-ORIGINAL.md](PROMPT-ORIGINAL.md): cópia integral, sem alteração, do prompt fornecido.
7. [evidencias/](evidencias/): JSON de DOM/rede, axe, Lighthouse, testes de interação, screenshots e logs.
8. [scripts/](scripts/): scripts de coleta reproduzíveis e dependências.

**Comece pelo relatório e pelo handoff.** As recomendações não foram implementadas nem publicadas. O pacote de auditoria deve permanecer separado das mudanças de aplicação já em andamento.

## Complemento de direção e imagens

**Atualização: as ilustrações geradas foram reprovadas pelo Henrique. Não usar nem continuar o pack dessas tentativas.** [Status para o Claude](direcao-e-assets/STATUS-ILUSTRACOES.md). Nenhuma imagem gerada foi adicionada ao repositório.

Henrique indicou a hero de Claude Opus 5.5 como referência específica. O [novo briefing](direcao-e-assets/LEIA-PRIMEIRO.md) tem prioridade para a direção visual: plano para hoje, 12 imagens/24 WebPs, motion e quatro skills para o Claude. As amostras de traço permaneceram privadas no chat. A direção de ilustração foi refinada com as 11 referências enviadas pelo Henrique; veja o novo briefing no complemento.

## Estado das versões

- Repositório do site identificado pelo README/contexto corporativo: `hriqueboregesdev/anthropic-com-reconstrucao-interface-local`.
- `main` remota consultada: `10b1af6f23875db306d1c08295108317941f16f6`.
- HEAD da cópia local consultada: `aa8c1cb240bce296d247b75a3a567377004abc50`, com numerosas alterações locais adicionais.
- Esses identificadores **não comprovam o commit em produção**. A evidência funcional desta auditoria é a página publicada nas horas registradas nos JSON.
- Branch de entrega: `codex/auditoria-syntropic-2026-11-09`.
- Pasta no GitHub: `docs/research/syntropic-studio/auditoria-2026-11-09/`.

## Como reproduzir

Requer Node 22.19+ e Chromium compatível com Playwright. Na pasta `scripts`, execute `npm install`, depois `npx playwright install chromium`. Os scripts usam `../evidencias` por padrão; use `OUTPUT_DIR` para uma nova rodada sem sobrescrever os resultados deste pacote.

```bash
node coletar.cjs
node complementar.cjs
node estados.cjs
node demos-e-ancoras.cjs
node performance.cjs
```

Para as três demos, rode `coletar.cjs` com `DISCOVER=0`, `SUMMARY_NAME=resumo-demos.json` e `ROUTES` como um array JSON com as três rotas listadas no relatório. Para usar um Chromium já instalado, configure `CHROME_PATH` com o caminho do executável. Execute as medições de performance separadamente dos demais testes, para reduzir interferência.

As primeiras capturas registram a abertura animada. Para revisar o layout estabilizado, use `*-ready.png` e `*-full-ready.png`. As demos não têm essa abertura e usam `*-full.png`.

O arquivo com sufixo `tentativa-inicial` e os logs preservam tentativas preliminares do teste de interação. A rodada final usa o papel acessível de diálogo, incluindo o elemento HTML nativo, foca a passarela antes das setas e seleciona controles do look ativo. As falhas de seleção do script foram corrigidas; não foram classificadas como bugs do site.
