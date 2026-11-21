# Pente fino do briefing no celular (21/11/2026)

Revisão do briefing em 360 e 390 px depois do teste real em produção (contrato nº 2026/002, marcado como TESTE).

Corrigido:
- Prévia do contrato mostrava o CPF mascarado como "*.540.406-" (asteriscos lidos como negrito); agora `•••.540.406-••`.
- O "voltar" do celular saía do formulário; agora volta um passo (cada passo entra no histórico).
- Preço da Assistência mensal saía do cartão em 360 px.
- Botão "trocar" do contrato tinha 23 px de altura; agora 40 px.
- A barra "Passo X de Y" ficava a 84 px do topo quando o menu se escondia, com o texto passando por cima; agora sobe junto.
- A tela final, quando o envio falha, dizia ao mesmo tempo "Recebemos tudo" e "a internet falhou"; agora diz "Quase lá!" e põe "Enviar pelo WhatsApp" em primeiro.
- A cópia baixada pelo cliente levava as instruções internas da equipe; agora leva só as respostas dele.
- "R$" não fica mais sozinho no fim da linha.
- Entrada do briefing: botões "Começar o briefing" e "Ver os planos" no topo, e dica para rolar o texto do contrato.

Pente fino (modo rápido): bloqueios só de canonical/og:url por rodar em `localhost`; avisos iguais aos anteriores (links da tela final que ganham endereço depois do envio; botão Continuar abaixo da dobra no passo 1).
Também passaram: lint, tipos, build, `npm test` (34 + 7) e `npx playwright test` (44, com 2 testes novos do briefing no celular).
