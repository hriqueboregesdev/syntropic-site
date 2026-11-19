# Pente fino de 19/11/2026: site novo (todas as abas)

> **Atualização no fim do dia:** depois das correções abaixo entraram os Preços e o "monte o seu plano" em Serviço, o "Em breve", o briefing e o contrato refeitos e os documentos no visual novo. A rodada completa foi repetida no build final em 11 páginas (as 10 abaixo mais `/briefing`): **nenhum bloqueio real** (só os 3 de ambiente por página) e só o aviso do botão abaixo da dobra no iPhone SE. A `/briefing` ganhou a imagem de compartilhamento que faltava. A página `/negocios-locais` foi apagada e redireciona (301) para `/servicos`. Também passaram `npm test` (37) e `npx playwright test` (29).

Revisão geral pedida pelo Henrique antes de subir o redesenho das abas (Início, Serviço, Modelos, Como funciona, Sobre e Contato) para o GitHub.

## Como rodou

- Build de produção (`npm run build`), servido localmente a partir de `out/`.
  - O `scripts/servir-out.mjs` do projeto não abre no Node porque importa o Worker, que usa módulos `cloudflare:`. Por isso foi usado um servidor estático simples.
- Rodada completa: `node scripts/pente-fino.mjs <10 páginas> --saida docs/pente-fino/2026-11-19`, com 7 aparelhos (iPhone SE 320, iPhone 13, Pixel 7, iPhone deitado, iPad Mini, desktop 1366 e 1920).
- Páginas: `/`, `/servicos`, `/modelos`, `/como-trabalhamos`, `/sobre`, `/contato`, `/privacidade`, `/termos`, `/acessibilidade` e `/seguranca`.
  - `/briefing`, `/negocios-locais` e a página 404 rodaram só no modo rápido; veja "Pendente de decisão".

## Resultado

**Bloqueios: 3 por página, todos de ambiente.** Nenhum é defeito do site:
- **`canonical` e `og:url`:** apontam para `https://syntropicstudio.com.br`, o domínio certo. O script acusa porque o teste rodou em `localhost`.
- **`og:image` "não abre":** daqui a sessão na nuvem não alcança o domínio de produção (`curl` devolve 000). O arquivo existe no build (`/opengraph-image.png` responde 200 localmente).

**Avisos:** só "botão da abertura abaixo da dobra" no iPhone SE (320 px), no Início, em Serviço, em Modelos e no Sobre.
- Nessa tela, o título grande empurra o botão para baixo da primeira tela.
- Mantido: o botão aparece com uma rolagem curta, e mudar isso exigiria diminuir o título só no SE.

## Corrigido nesta revisão

- **Ids repetidos nos ícones da marca:** o mesmo ícone duas vezes na página repetia o id do filtro e das máscaras. Agora cada ícone tem id próprio (`icones-v6.tsx`, `useId`).
- **Menu do topo:** `aria-controls` apontava para um painel que só existe aberto. Agora só aparece com o painel aberto (`header.tsx`).
- **Serviço:** o link "Ver o processo completo" tinha 16 px de altura para o toque. Agora tem 32 px.
- **Acessibilidade:**
  - o título "Acessibilidade" cobria o texto de apoio no computador. A abertura agora usa a largura total;
  - no celular, a palavra passava da tela (370 px numa tela de 320). Os títulos dessas páginas agora quebram uma palavra longa em vez de vazar.
- **Âncoras do rodapé e do menu:** o título da seção agora para abaixo do topo fixo (`scroll-margin-top`).

## Pendente de decisão do Henrique (resolvido no mesmo dia)

Decisões de 19/11: os "7 dias úteis" saíram do Início; o `/briefing`, o contrato e o `.md` foram refeitos do zero, por serviço, no visual novo e sem a ideia de uma pessoa só; `/negocios-locais` foi apagada; os documentos e a 404 foram refeitos no visual novo. O registro original segue abaixo.


- **Início:** "7 dias úteis" aparece duas vezes (etapa "No ar" e o item "Prazo"). Isso contraria "não quero prometer entrega em X dias".
- **`/briefing`** (página de escolha de pacote e contrato, não ligada pelo menu nem pelo rodapé):
  - mostra preços (R$ 1.490, R$ 2.490, R$ 149/mês) e "7 dias úteis" no título;
  - tem o bloco "Uma pessoa cuida de tudo · Quem conversa com você é quem faz", que passa a ideia de uma pessoa só;
  - continua no visual antigo;
  - no iPhone SE, uma linha ("Valores em reais, válidos para contratos assinados até 31/12") passa 1 px da tela.
- **`/negocios-locais`** (página antiga de vendas, fora do menu, mas está no `sitemap.xml`): "no ar em até 7 dias úteis", "Ver preços e começar" e o visual antigo.
- **Privacidade, Termos, Acessibilidade, Segurança e 404:** funcionam, mas usam o visual antigo, escuro, sem as peças novas. O texto da Acessibilidade ainda fala de um "mosaico de imagens da página inicial", que não existe mais.

## Lista manual (o que o script não vê)

- [ ] iPhone real e Android real: **não testado em aparelho real**. A sessão roda na nuvem, só com navegador emulado.
- [x] Menu do celular abre, mostra os itens e o botão "Pedir orçamento" com o ícone do WhatsApp (emulado em 390 px).
- [x] Âncoras do rodapé: cada link abre a página certa e para no título da seção.
- [x] WhatsApp: os botões levam ao mesmo número (5535984038390), com o texto de cada página. No Contato, o texto do balão e o do link são iguais depois de escolher as opções.
- [x] Movimento reduzido: o campo de pontos do Sobre aparece em ordem e parado. O "digitando" do Contato não anima.
- [ ] Prévia do link no WhatsApp (foto, título, descrição): só dá para conferir depois de publicar.
