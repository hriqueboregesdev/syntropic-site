# Pente fino: regra antes de mandar qualquer site ou modelo

**Regra (decisão do fundador, 16/11/2026):** nenhum site, página ou modelo da aba /modelos vai a cliente, ao ar ou para o Henrique aprovar sem passar por este processo. Vale para todas as IAs (Claude 01, 02, 03 e Hermes) e para qualquer pessoa da equipe. O resultado fica registrado no GitHub, em `docs/pente-fino/AAAA-MM-DD/`, para todos lerem.

Origem: o caso do modelo Terral Agropecuária ([hriqueboregesdev/syntropic-site#23](https://github.com/hriqueboregesdev/syntropic-site/pull/23)). Esse caso está resumido no fim deste documento.

---

## 1. Regras de ouro

1. **Corrigir não é mudar.** Quando o pedido é "corrigir" ou "melhorar", não se mexe em texto, seções, layout, cores, dados nem conteúdo. Isso inclui dados fictícios de modelo, como distâncias, telefones e endereços: **um modelo é um modelo**. Mudança de conteúdo só com pedido explícito. Ao terminar, compare o texto visível com a versão oficial (passo 4.3); a única diferença deve ser a que foi pedida.
2. **Prévia antes de publicar.** O Henrique acompanha pelo celular. `localhost` de uma sessão na nuvem **não abre** no celular dele. Mande uma prévia que ele consiga abrir, como uma página privada do claude.ai ou uma prévia de branch da Cloudflare, e só publique com o ok dele.
3. **Nada vai ao ar sem ok explícito do Henrique.** O ok vale para a mudança mostrada. Mudança nova pede ok novo.
4. **Diga o que rodou, o que passou e o que falhou.** "Testado" só com o comando executado. Teste em emulador não é teste em iPhone real; diga qual foi.

## 2. Pente fino automático (obrigatório)

```bash
node scripts/pente-fino.mjs <url> [<url> ...] --saida docs/pente-fino/AAAA-MM-DD
```

- Funciona com produção, com prévia e com servidor local (`npm run preview` ou `npx wrangler dev`).
- Se o Playwright do projeto não tiver navegador baixado, aponte um Chromium já instalado: `CHROME_PATH=/caminho/do/chrome node scripts/pente-fino.mjs ...`.
- `--rapido` roda só 3 aparelhos (iPhone 13, Pixel 7, desktop). Serve para conferências no meio do trabalho; **a rodada final é sempre completa**.
- A rodada completa usa 7 aparelhos: iPhone SE 320px, iPhone 13, Pixel 7, iPhone deitado, iPad Mini, desktop 1366 e 1920.

**O que ele verifica:**

| Área | Verificação |
|---|---|
| Erros | Erro de JavaScript, erro no console, arquivo com resposta HTTP ≥ 400 |
| Largura | Página mais larga que a tela (no celular ela "dança" de lado); elementos passando da borda |
| Animações | Conteúdo que fica invisível depois de rolar (animação de entrada que não disparou); imagens quebradas |
| Cabeçalho | Cabeçalho fixo cobrindo o título ao navegar pelos links internos (#âncoras) |
| Layout | Página pulando ao carregar (CLS > 0,05 é aviso, > 0,1 é bloqueio); botões da abertura abaixo da dobra |
| Vídeo | Toca ao abrir; toca com **Reduzir movimento**; toca no **Modo de Pouca Energia** (autoplay bloqueado) depois do 1º toque; volta ao início no fim (loop); `muted` + `playsinline`; servidor responde **206 a Range** (o iPhone exige) |
| Metadados | `canonical`, `og:url` e JSON-LD no domínio certo (sem `pages.dev`, `vercel.app` ou `localhost`); `og:image` existente e abrindo; `og:title` e `og:description`; `lang`; `viewport`; `apple-touch-icon`; `theme-color`; um único `h1` |
| Links | Âncoras sem destino; `aria-controls` sem alvo; ids repetidos; links para endereços de rascunho; `tel:` sem +55; nova aba sem `noopener`; links vazios (`href="#"`); números de WhatsApp usados |
| Toque | Alvos menores que 32px no celular (aviso; o padrão do projeto é ≥ 44px em botões) |

**Bloqueio** precisa ser corrigido antes de mandar. **Aviso** precisa ser olhado e, se ficar como está, justificado no PR.
O relatório (`.md` + `.json` + capturas) vai para `docs/pente-fino/AAAA-MM-DD/`. As capturas ficam fora do Git (`.gitignore`).

## 3. Pente fino manual (o que o script não vê)

- [ ] **iPhone real (Safari)** e um Android real: abrir o link e conferir vídeo, menu, rolagem e botões. Se não houver aparelho, escreva no PR "não testado em aparelho real".
- [ ] **Menu do celular:** abre e fecha; com ele aberto a página **não rola por trás**; tocar num link fecha o menu e leva à seção certa.
- [ ] **Elementos sobrepostos ao toque:** nomes, ícones e bolinhas por cima de áreas clicáveis (mapas, cards, imagens) também precisam responder. No Terral, tocar no nome da cidade no mapa não fazia nada.
- [ ] **Cabeçalho:** some ao descer e volta ao subir (quando o modelo faz isso), não cobre conteúdo e não estoura em 320px.
- [ ] **Animações e transições:** vistas rolando de verdade, devagar e rápido. Nada brusco, nada travado em `opacity: 0`, e com Reduzir movimento o conteúdo fica visível.
- [ ] **Pôster do vídeo igual ao primeiro quadro**, para não dar "pulo" quando o vídeo começa.
- [ ] **Texto:** ortografia, acentos, nomes e números coerentes entre si (por exemplo, "6 cidades" bate com o mapa). Não reescrever, só apontar ou corrigir erro.
- [ ] **WhatsApp:** cada botão abre com a mensagem certa para aquele botão.
- [ ] **Prévia do link:** colar o link no WhatsApp e ver se aparece foto, título e descrição.
- [ ] **Formulários** (quando houver): enviar, mensagem de sucesso e erro, teclado do celular não cobrindo o campo.
- [ ] Rodapé de modelo com o aviso de demonstração (empresa, endereço e telefone fictícios) e o crédito das fotos.

## 4. Regras técnicas (aprendidas na prática)

### 4.1 Vídeo de fundo (hero)
- Tag: `autoplay muted playsinline webkit-playsinline loop`, `disablepictureinpicture`, sem `controls`. No script, defina também **as propriedades** `v.muted = true; v.playsInline = true` (o iOS exige).
- Arquivo: **H.264 perfil Main, yuv420p, `-movflags +faststart`, sem áudio.** Use versão vertical para celular em pé (cerca de 1 MB), 720p para celular deitado e telas médias, e 1080p para telas grandes.
  ```bash
  ffmpeg -i entrada.mp4 -an -c:v libx264 -profile:v main -level 4.0 -pix_fmt yuv420p -preset slow -crf 27 -movflags +faststart saida.mp4
  ```
- **Reduzir movimento não pode esconder o vídeo inteiro.** Desligue só as animações de rolagem.
- **Modo de Pouca Energia ou Economia de dados:** se `play()` falhar, tente de novo no primeiro `touchstart`, `pointerdown`, `scroll` ou `keydown`. Pause fora da tela e com a aba escondida, e retome ao voltar.
- Loop: além do atributo, trate o evento `ended` (`currentTime = 0; play()`).
- **Servidor:** vídeo precisa responder `Range: bytes=...` com **206**. O Worker faz isso em `worker/range.mjs`, com testes em `tests/worker/range.test.mjs`. Para conferir em produção:
  ```bash
  curl -s -o /dev/null -D - -H "Range: bytes=0-1" https://syntropicstudio.com.br/modelos-demo/<modelo>/_astro/<video>.mp4 | grep -iE "^HTTP|content-range"
  ```
- Botão de pausa: só se o Henrique pedir para manter. No Terral ele pediu para tirar.

### 4.2 Celular
- Teste 320px (iPhone SE). Nada pode passar da largura da tela. Use `html,body{overflow-x:clip}` apenas como rede de segurança, sem esconder o problema.
- `viewport-fit=cover` exige `env(safe-area-inset-*)` em tudo que é fixo: cabeçalho, menu, barras e rodapé.
- Altura da abertura com `100svh`. Em celulares baixos ou deitados, os botões principais precisam caber na primeira tela.
- Menu aberto trava a rolagem: `overflow: hidden` no `html` e no `body`, desfeito ao fechar.
- Alvos de toque ≥ 44px em botões; nada interativo com menos de 32px.

### 4.3 Metadados e conferência final
- Modelo copiado de outro modelo costuma levar `canonical`, `og:url` e JSON-LD do anterior. No Terral, eles apontavam para `vertice-odontologia.pages.dev`. O endereço certo é `https://syntropicstudio.com.br/modelos-demo/<modelo>/`.
- `og:image` em JPG de 1200×630, com URL absoluta, mais `twitter:card = summary_large_image` e `apple-touch-icon` de 180px.
- Modelo de demonstração continua com `noindex, nofollow`.
- Telefone em `tel:+55...`.
- **Texto igual ao oficial:** extraia o texto visível da versão oficial e da nova e compare. A única diferença deve ser a pedida.

## 5. Publicação (syntropic-site)

1. Branch `claude0X/<assunto>`; nunca push direto na `main`.
2. A pasta `public/modelos-demo/<modelo>/` é a fonte do modelo publicado. Confira que ela está igual à produção antes de editar.
3. Remova arquivos que deixaram de ser usados (vídeos e scripts antigos) e confira que nenhum arquivo referenciado ficou faltando.
4. Checagens obrigatórias:
   ```bash
   npm run check                      # lint + typecheck + build
   node --test tests/worker/*.test.mjs
   node scripts/preparar-publicacao.mjs
   ```
5. Rode o Worker local com o `out/` (`npx wrangler dev --local-protocol https`, com uma cópia do `wrangler.jsonc` sem `build` e sem `routes`), passe o pente fino nele e confira o Range dos vídeos.
6. Abra o PR seguindo o template, com o que rodou, o que passou e o que não foi testado. Anexe ou cite o relatório do pente fino.
7. O merge só acontece com o ok do Henrique. A Cloudflare publica cada push na `main` em cerca de 3 minutos.
8. **Depois de publicar,** rode o pente fino de novo na URL de produção e confira o Range. Se algo der errado, volte com `npx wrangler rollback`.
9. Registre a entrega e as pendências no Notion (Syntropic HQ) e no relatório em `docs/pente-fino/`.

## 6. Formato da mensagem de entrega

**Feito · encontrado · corrigido · testes executados (com o comando e o resultado) · não testado · pendências · link.**
Sem "testado" sem comando. Sem "tudo perfeito" sem relatório.

---

## Caso Terral Agropecuária (16/11/2026): o que aprendemos

| Problema | Causa | Como evitar |
|---|---|---|
| Vídeo não tocava no iPhone | O Worker respondia 200 a pedidos Range | `worker/range.mjs` + checagem de Range no script |
| Vídeo sumia em celulares com Reduzir movimento | O script nem carregava o vídeo com `prefers-reduced-motion` | Desligar só as animações de rolagem (regra 4.1) |
| Vídeo parado no Modo de Pouca Energia | `play()` rejeitado sem nova tentativa | Tentar de novo no 1º gesto (regra 4.1) |
| Página "dançava" de lado no iPhone SE | Cabeçalho 5px mais largo que 320px | Teste em 320px (script) |
| Botões da abertura fora da tela no SE | `min-height: 640px` em tela de 568px | Regra 4.2 |
| Link apontava para outro projeto | canonical, og:url e JSON-LD copiados do modelo de odontologia | Script acusa domínio de rascunho |
| Link sem foto no WhatsApp | Faltava `og:image` | Script acusa |
| Toque no nome da cidade não fazia nada | Texto do mapa por cima da área clicável | Checagem manual de elementos sobrepostos |
| Página rolava por trás do menu | Sem trava de rolagem | Checagem manual do menu |
| Versão rejeitada por "mudar demais" | Seções e textos acrescentados num pedido de correção | Regra de ouro 1 |
