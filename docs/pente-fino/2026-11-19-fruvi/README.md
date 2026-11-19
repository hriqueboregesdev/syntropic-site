# Pente fino — modelo Fruvi e aba /modelos (19/11/2026)

Rodada completa (7 aparelhos) no Worker local (`node --import ./scripts/stub-cloudflare.mjs scripts/servir-out.mjs 3101`, servindo `out/` depois de `npm run check` e `node scripts/preparar-publicacao.mjs`):

```bash
CHROME_PATH=~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome node scripts/pente-fino.mjs \
  http://localhost:3101/modelos-demo/fruvi/ http://localhost:3101/modelos-demo/fruvi/privacidade/ \
  http://localhost:3101/modelos-demo/fruvi/termos/ http://localhost:3101/modelos/ --saida docs/pente-fino/2026-11-19-fruvi
```

## Bloqueios: só os do teste em localhost
| Bloqueio | Por quê |
|---|---|
| `canonical` e `og:url` "em outro domínio" | Apontam para `https://syntropicstudio.com.br/modelos-demo/fruvi/`, que é o endereço certo (regra 4.3). O script acusa porque o teste roda em `localhost`; a /modelos, que já está no ar, acusa o mesmo. |
| `og:image` 404 | A imagem `og-fruvi.jpg` (1200×630) ainda não está em produção. No servidor local ela responde 200 (`image/jpeg`, 85 KB). Conferir de novo depois do merge. |

Nenhum erro de JavaScript, nenhum arquivo com erro HTTP, nenhuma página mais larga que a tela, nada preso invisível depois de rolar, CLS dentro do limite.

## Avisos olhados
- **"Botões da abertura abaixo da dobra"**: são botões das seções de baixo (Pedir Silvestre…, formulário de revenda) e o e-mail no texto das páginas legais. O botão da abertura ("Pedir agora") e as setas ficam na primeira tela em todos os aparelhos.
- **Alvos de toque < 32px** (abas dos sabores 30px, logo 27px, "Onde comprar"/"Dúvidas" 23px): o desenho da abertura segue as medidas do prompt. A área de toque de verdade é maior, ampliada por um `::before` invisível (8px acima e abaixo, 6px dos lados), o que dá 46px de altura nas abas. O script mede só a caixa visível. "Política de Privacidade" é link dentro do texto do formulário.

## Lista manual
- [x] WhatsApp: todos os botões abrem `wa.me/5535984038390` com `[Demonstração Fruvi · Syntropic]` + a mensagem do botão (o "Pedir agora" leva o sabor que está na tela).
- [x] Rodapé com o aviso de demonstração: marca e produtos fictícios; pedidos e contato vão para a Syntropic Studio.
- [x] `noindex, nofollow`; JSON-LD, `canonical` e `og:url` em `syntropicstudio.com.br/modelos-demo/fruvi/`; nenhuma referência a `fruvi.com.br`.
- [x] `/modelos-demo/fruvi/privacidade/` e `/termos/` abrem direto, sem 404 (cópia do `index.html` em cada pasta).
- [x] CSP padrão do site atende o modelo (tudo servido do próprio domínio; nenhuma exceção em `worker/csp.mjs`).
- [x] Troca automática dos sabores para na primeira rolagem; sem botão de pausa (pedido do Henrique).
- [ ] **Não testado em iPhone nem Android reais** — só nos aparelhos emulados do script.
- [ ] Prévia do link no WhatsApp: conferir depois de publicar (a `og:image` só existe em produção).
