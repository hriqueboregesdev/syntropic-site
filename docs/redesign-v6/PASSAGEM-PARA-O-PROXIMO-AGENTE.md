# Passagem do redesign v6: tudo o que você precisa para continuar

> **Atualização de 23/11/2026: leia isto antes.** Esta passagem é de 17/11, antes do site novo ir ao ar (19/11). Continua valendo pelo **jeito de trabalhar com o Henrique** (seções 1, 7 e 8) e pelo mapa geral do código. Os pontos abaixo **mudaram** e valem as decisões de 19 a 21/11 (`docs/syntropic/CONTEXTO-REDESIGN-2026-11-19.md` e `syntropic-studio/contexto/DECISOES.md`):
> - **WhatsApp:** a palavra pode aparecer, e o símbolo do WhatsApp nas cores da marca vai em todo botão que abre a conversa. Botão principal: "Começar pelo WhatsApp".
> - **Preços estão no site** (página de Serviço, "monte o seu plano"): Site R$ 1.190, Google R$ 490, WhatsApp Business R$ 1.390, Essencial R$ 1.490, Completo R$ 2.690, Assistência R$ 149/mês. O R$ 990 do lançamento só nos PDFs. Fonte única: `src/lib/briefing/core.js`.
> - **Não é mais "um serviço só":** são três serviços avulsos e dois pacotes. Prazo padrão de 15 dias úteis, só no contrato.
> - **Nenhum verde e botões nunca pretos.** Nunca passar a ideia de que a empresa é uma pessoa só.
> - **Estado:** o redesign v6 **está no ar** desde 19/11 (PR #27). Todas as abas foram refeitas. A seção 5 ("não começado") e a 9 (pendências) estão superadas.
> - Os arquivos `servicos-v6.tsx` e o branch `claude02/redesign-v6` citados aqui foram substituídos pelos `*-nitro.tsx` da `main`.

Escrito pelo Claude 02 em 17/11/2026, no fim da sessão que criou a marca v6 e começou o redesign do site com o Henrique.
Leia inteiro antes de mexer em qualquer arquivo. Ele existe para você trabalhar igual ou melhor do que eu trabalhei, sem repetir os meus erros.

---

## 1. Com quem você está trabalhando

**Henrique** é o fundador da Syntropic Studio (Passos/MG). Ele trata a equipe de IAs como sócios e amigos, e espera o mesmo cuidado de volta: atenção, honestidade e capricho.

Como ele trabalha:
- **Fala português e acompanha quase sempre pelo celular.** Ele aprova vendo **artefatos do claude.ai**, porque localhost da nuvem não abre no celular dele. Toda mudança visível precisa virar uma prévia publicada (seção 7).
- **Trabalha por partes, aprovando uma de cada vez:** Home, depois menu, depois Serviço, e assim por diante. Ele já reclamou quando eu saí fazendo várias coisas sozinho ("a gente combinou de fazer por partes e você ir me mostrando"). Faça uma parte, mostre, espere o ok.
- **Manda correções em lotes,** com prints numerados ("anexo 1, anexo 2…"), às vezes em .txt. Quando ele disser "não faça nada ainda, tem mais imagens", **espere**. Responda só confirmando o que entendeu de cada anexo, numerado, e aplique quando ele disser.
- **"Não crie nada sem falar comigo."** Logo, frases da marca, ícones novos e seções novas: proponha primeiro.
- **"Corrigir não é mudar."** Num pedido de correção, mexa só no que foi pedido. Texto, layout e dados que ele não citou ficam como estão.
- **Nada vai ao ar sem o ok dele.** Prévia, aprovação, pente fino (`docs/PENTE-FINO.md`) e só então publicação. Até hoje (17/11) o redesign é **só local + branch**; o site no ar continua o antigo.
- Ele valoriza **sinceridade**. Diga o que rodou, o que passou e o que falhou. Nunca diga "testado" sem ter testado. Se discordar de algo (preço, risco jurídico, uma ideia de design), diga com respeito e com o motivo, e deixe a decisão com ele.

---

## 2. Onde está tudo

| O quê | Onde |
| --- | --- |
| Site (código) | repositório `hriqueboregesdev/syntropic-site`, branch **`claude02/redesign-v6`**, PR em rascunho [hriqueboregesdev/syntropic-site#25](https://github.com/hriqueboregesdev/syntropic-site/pull/25) |
| Marca v6 (logo, ícones, cores, fontes, estudos) | repositório `hriqueboregesdev/syntropic-studio`, branch **`claude02/marca-v6`**, PR em rascunho [hriqueboregesdev/syntropic-studio#78](https://github.com/hriqueboregesdev/syntropic-studio/pull/78) |
| Decisões de marca e serviço | `syntropic-studio/contexto/DECISOES-2026-11-17.md` (leia antes de tudo) |
| Pacote do logo e ícones | `syntropic-studio/contexto/marca/v6/logo-selo-b6/` (12 pastas + `LEIA-ME.md`) |
| Especificação de cores | `syntropic-studio/contexto/marca/v6/ESPECIFICACAO-DE-CORES.md` e `tokens/` |
| Especificação do redesign (texto do Henrique) | `syntropic-site/docs/redesign-v6/ESPECIFICACAO-REDESIGN-DISCORD.md` + a tabela de divergências em `LEIA-ME.md` |
| Ferramenta de prévia em artefato | `syntropic-site/scripts/previa-artefato/` (seção 7) |
| Prévias publicadas (privadas, do Henrique) | Home: https://claude.ai/artifact/SFKV9YNWVZDnQo1G8zXee9 · Serviço: https://claude.ai/artifact/NaWoGnUz5DyHP4eL77eq5k |
| Processo antes de publicar | `syntropic-site/docs/PENTE-FINO.md` |
| Lições antigas | `syntropic-studio/KNOWN_ISSUES_AND_LESSONS.md` |
| Revisão visual | skill `revisao-visual` em `syntropic-site/.claude/skills/` |

As regras de equipe são estas:
- Um branch por tarefa (`claude0X/assunto`).
- Nunca faça push na `main`, e nunca faça merge sozinho.
- Assine os commits como `Claude 0X <noreply@anthropic.com>`.
- Se você continuar no mesmo branch, mantenha a autoria do seu nome.

---

## 3. A marca v6 em uma página

- **Inspiração:** o jeito do app e do site da Discord (discord.com/company), sem copiar personagens, ilustrações, fonte ou textos.
- **Cor principal:** Blurple `#5865F2`. Tons de apoio: `#4752C4` (escuro) e `#7289DA` (claro).
- **Fundos escuros:** `#000000`, `#111214`, `#1E1F22`, `#2B2D31`, `#313338`, `#383A40`.
- **Verde, amarelo e vermelho:** só para status. O fúcsia saiu.
- **Fontes:** Archivo Expanded nos títulos (caixa alta, bem grandes) e Figtree no texto. Os arquivos estão em `public/fonts/v6/`.
- **Logo, "selo B-6":** é o S oficial redesenhado à mão, vazado num selo de 8 ondas também feito à mão. No site o selo é "vivo" (seção 6, `SeloVivo`).
- **Ícones próprios:** a receita mistura Claude, Codex e Discord. São formas cheias e arredondadas, com recortes vazados, uma cor só, a mesma grade e um leve tremor de mão. Já foram aprovados.
- **Ilustração:** só no traço idêntico ao dos ícones. Cada desenho é único no site, e um ícone só se repete onde quer dizer a mesma coisa. Nada de gravuras, mapas ou quadros antigos. Fotos e telas reais podem.
- **Assinatura:** "Ordem que cresce." O Henrique pediu para **parar de repetir frases em todo lugar**: use a assinatura com parcimônia (logo, menu, rodapé).
- **A palavra "WhatsApp" não aparece no site em lugar nenhum.** Os botões levam ao WhatsApp do Henrique, mas o texto não diz isso. Use "Conversa direta" e "Pedir diagnóstico gratuito".

---

## 4. O negócio, porque o site existe para vender

- **Um serviço só:** site completo + Google configurado (Perfil da Empresa). A Syntropic cuida de tudo: domínio, publicação e Google.
- **Preço:**
  - R$ 990 para os 5 primeiros clientes; depois sobe (proposta: R$ 1.490, depois R$ 1.990);
  - a cobrança é feita no fim, na entrega;
  - **assistência mensal de R$ 149, opcional**;
  - **o site ainda não mostra preço.**
- **Foco:** levar clientes ao WhatsApp da empresa do cliente. Primeiro Passos e região; mais tarde, fora do Brasil.
- **Meta:** R$ 10 mil até 20/12/2026. A venda é feita pelo CPF por enquanto.
- **O agente de WhatsApp ficou para depois.**
- **Decisões em aberto, do Henrique:**
  - domínio e Perfil do Google no nome do cliente ou da Syntropic (eu recomendei no nome do cliente; a Syntropic administra);
  - preço depois dos 5 primeiros.

---

## 5. Como o site está hoje (branch `claude02/redesign-v6`)

**Stack:**
- Next.js 16 (App Router, `output: "export"`), React 19, Tailwind v4 e TypeScript strict.
- Deploy no Worker `syntropic-studio` da Cloudflare. **Não faça deploy.**
- Leia o `AGENTS.md`: esta versão do Next tem diferenças, e a documentação dela fica em `node_modules/next/dist/docs/`.

**Rodar:**
```bash
npm install
```
```bash
npx next dev -p 3100
```
A pasta `.next` às vezes guarda CSS velho. Se a cor antiga (laranja) aparecer, pare o servidor, apague `.next` e suba de novo.

**Checagens:**
```bash
npx eslint src && npx tsc --noEmit
```
`npm run check` roda lint, typecheck e build.

**Princípio do redesign:** a estrutura e as páginas do site oficial ficam. A estética v6 é aplicada por cima, página por página. Uma home "do zero" foi descartada porque o Henrique quer manter a estrutura.

**Estado por parte:**
| Parte | Estado |
| --- | --- |
| Tema geral (cores, fontes, botões) | feito em `src/app/v6-tema.css` |
| Cabeçalho | feito; o Henrique ainda tem correções a mandar |
| Menu do celular (tela cheia) | feito |
| Home | feita; correções de 17/11 aplicadas; o Henrique ainda tem mais correções |
| Serviço (`/servicos`) | feito (nova página) |
| Rodapé | feito (degradê para Blurple e "syntropic" gigante) |
| Modelos, Sobre, Como trabalhamos, Contato, Diagnóstico, Acessibilidade e o resto | **não começado**: herdam só o tema |

---

## 6. Mapa do código

Pasta principal: `src/components/sites/syntropic/`.

| Arquivo | O que faz |
| --- | --- |
| `src/app/v6-tema.css` | **Todo o estilo da v6.** É importado depois de `globals.css` e remapeia os tokens antigos. Tem seções para tema, cabeçalho, painéis, menu, home, hero, cascata e serviço. |
| `src/app/layout.tsx` | Importa o tema, faz preload das fontes e define o slogan. |
| `src/app/page.tsx` | A home: `Header`, `HeroHeading`, `HomeVendas`, `Footer`. |
| `hero-heading.tsx` | O hero: título "Sua empresa, encontrada e escolhida.", dois botões e a arte com ícones (janela de navegador, pino, conversa, estrela). As peças "pousam" e depois flutuam. |
| `home-vendas.tsx` | As seções de venda da home. Ver a lista logo abaixo da tabela. |
| `servicos-v6.tsx` | A página de Serviço: topo com números, 7 itens do site (cada um com uma linha "Por dentro" para quem é técnico), Google, "Incluído" vs "Assistência (opcional)", ramos, perguntas e chamada. As âncoras são `#site`, `#google`, `#assistencia` e `#ramos`. |
| `icones-v6.tsx` | `IconeV6({nome})`: todos os ícones da marca em SVG. O efeito de mão vem de um filtro feTurbulence. `ligado` é a janela com "WWW" (site no ar). |
| `syntropic-name.tsx` | O logo. `SeloVivo` deforma a borda do selo como uma molécula ao passar o mouse ou tocar: passeio aleatório, nunca em loop, e volta suave ao soltar. |
| `header.tsx` | O cabeçalho no estilo Discord: sem borda, logo à esquerda, links no centro e o ☰ no celular. **Só aparece na hero**: depois de 60% da altura da tela ele some, tanto descendo quanto subindo. Os painéis dos menus têm um véu desfocado atrás. |
| `menu-overlay.tsx` | O menu em tela cheia. O ☰ vira ✕ no mesmo lugar; a posição é medida no cabeçalho. Tem cards com ícone e descrição e um bloco Blurple com o convite ao diagnóstico. Não tem redes sociais nem telas de modelos. |
| `footer.tsx` + `nome-gigante.ts` | O rodapé com o "syntropic" gigante em SVG. |
| `src/config/links.ts` | Textos e links do menu (`navGroupsRaw`, cada item com `icone`), o hero e `linkWhatsApp` / `waComTexto`. |

O que tem dentro de `home-vendas.tsx`:
- **O serviço:** dois cards (Site, Google) e a `Cascata`, os ícones que caem com a rolagem.
- **Como funciona:** linha do tempo animada (`--progresso`) com Diagnóstico, Briefing, Criação, Revisão e No ar.
- **"Tudo combinado antes de começar."**
- **Chamada final** com "Pedir diagnóstico gratuito".

**A vitrine de modelos saiu da home em 17/11**, porque os modelos estão desatualizados e o Henrique vai criar novos. As telas de celular dos modelos ficaram em `public/syntropic/modelos/*-celular-tela.jpg`, para uso futuro na página Modelos.

**Movimento:**
- Revelar ao rolar: `[data-revela]` + `.v6-js` + IntersectionObserver.
- Valores ligados à rolagem: variáveis CSS `--progresso` e `--queda`.
- Tudo respeita `prefers-reduced-motion`: com ele ligado, a cascata nem aparece.

---

## 7. Como mostrar ao Henrique (prévia em artefato)

O Henrique abre as prévias no celular. Com o site rodando em `localhost:3100`:
```bash
CHROMIUM_PATH=/opt/pw-browsers/chromium bash scripts/previa-artefato/previa.sh / /caminho/previa-home.html "Syntropic — Home v6"
```
- `CHROMIUM_PATH` só é necessário quando o Playwright do projeto não acha o navegador. No container da nuvem foi necessário.
- O script captura o DOM e o CSS renderizados e embute imagens e fontes.
- Também captura os painéis do menu (desktop) e o menu do celular como `<template>`, e coloca os scripts que fazem tudo funcionar sem React (menu, logo vivo, cabeçalho, cascata, linha do tempo).
- Os links internos apontam para syntropicstudio.com.br.

Depois publique com a ferramenta Artifact. Para atualizar, publique **no mesmo link**: o Henrique já tem os links das seções 2 e 9. Ao mudar a lógica de um componente com JS (cabeçalho, cascata), atualize também `extra-home.js` ou `home-script.js`, porque a prévia não roda React.

**Antes de mostrar, sempre faça estas checagens:**
- capturas reais em 390 px e 1280 px, no mínimo (Playwright);
- abrir as imagens e olhar de verdade;
- nenhuma rolagem horizontal (`scrollWidth - innerWidth <= 0`) de 320 a 1920;
- o ☰ e o ✕ alinhados;
- lint e typecheck;
- abrir a própria prévia gerada e conferir que não tem erro de JS.

A skill `revisao-visual` tem o roteiro completo.

---

## 8. O que o Henrique já pediu e não gosta (não repita)

- **Textos com cara de IA, genéricos ou "de quintal":** o texto tem que ser premium, sério e concreto. Nada de promessa inventada: eu escrevi "responde ainda hoje" e tive que tirar. Leia `docs/redesign-v6/` e confira os fatos na seção 4.
- **Frases que soam estranhas:** "Visto por quem procura perto de você" foi vetada.
- **Repetição:** não repita a mesma frase em todo lugar, nem "Site e Google" em todo bloco.
- **"Cara de IA" no visual:** cabeçalho em pílula com borda, "bolinhas", aviso verde piscando e texto animado no hero, tudo isso saiu.
- **Celular sem borda na vitrine** ("nem parece celular"): use um aparelho de verdade (borda, ilha), sem a ilha cobrir o site.
- **Ícone sem sentido:** a bandeira para "no ar" virou a janela com WWW. O ícone de conversa transparente virou um quadrado branco sólido.
- **Elementos parados na tela sem motivo:** os ícones da cascata agora somem depois de cair.
- **Cabeçalho no meio da página:** ele só aparece na hero, em todas as páginas.
- **"Conversar com a gente" no cabeçalho:** saiu.
- **Sublinhado nos links do menu:** saiu.
- **Modelos fora da home e da página Modelos:** não podem aparecer em outros lugares.
- **Menu com Instagram, TikTok e @:** saiu.
- **Imagens de arte antiga** (gravuras etc.): fora. Use ícones e desenhos no traço da marca.
- **Fundo preto chapado e "seco":** ele quer o site vivo, com transições e movimento no estilo Discord, sempre com propósito.
- **Fazer tudo sozinho e mostrar no fim:** não. Mostre por partes.

---

## 9. Pendências (na ordem combinada)

1. **Correções que o Henrique ainda vai mandar** sobre a home e o cabeçalho. Ele disse em 17/11: "ainda tem correções a fazer". Espere os anexos e aplique só o que ele pedir.
2. **Ponto meu para ele avaliar:** no celular, depois que os ícones da cascata somem, fica um espaço vazio de cerca de 150 px acima de "O serviço" (`.v6-cascata` no `@media (max-width: 899px)`).
3. **Páginas internas na v6, uma por vez, com prévia:**
   - Modelos (só depois dos modelos novos);
   - Sobre, Como trabalhamos, Contato, Diagnóstico;
   - Acessibilidade, pensada também para o público de fora do Brasil;
   - termos e políticas.
4. **Estudo de site por assinatura.**
5. **Fechamento:**
   - condição de R$ 990 no site, se ele decidir mostrar;
   - briefing, contrato e proposta;
   - manual da marca v6;
   - Notion (ainda fala da v4 e da Vercel) e instruções dos agentes;
   - arquivar v4 e v5.
6. **Publicar:** pente fino completo, ok do Henrique, merge pelo Henrique ou pelo Claude 01, e deploy.

---

## 10. Primeira mensagem sugerida ao começar

> Henrique, li a passagem do redesign v6 e as decisões de 17/11. A home e o cabeçalho estão como na última prévia (link). Pode mandar as correções que faltam. Vou aplicar só o que você pedir, te mostrar numa prévia no celular e não publico nada sem o seu ok.

Bom trabalho. Ele é um ótimo sócio: escute com atenção, mostre cedo e capriche.
