# Syntropic Intelligence · filme institucional

Filme de 22 s (1080×1920, 9:16, 30 fps, 660 quadros, MP4 H.264 + AAC) que apresenta a
**Syntropic Intelligence**, uma interface conceitual de IA projetada pela Syntropic Studio.
A interface do filme é o mesmo código da página interativa `/intelligence` do site.

## Como rodar

```bash
cd film
npm install
npm run audio      # gera as trilhas originais (v2 e v1) em public/audio/ (Node puro, sem dependências)
npm run studio     # Remotion Studio: revisão quadro a quadro no navegador
npm run preview    # out/syntropic-intelligence-v2-preview-540x960.mp4 (revisão rápida)
npm run render     # out/syntropic-intelligence-v2-1080x1920.mp4 (final)
node scripts/render.mjs final v1                            # primeira versão (storyboard original)
node scripts/stills.mjs out/stills 0,150,250,450,659 0.5   # quadros soltos
```

O render usa o Chrome headless do Playwright em `/opt/pw-browsers` quando ele existe,
ou `REMOTION_BROWSER=/caminho/do/chrome`; sem nenhum dos dois, o Remotion baixa o próprio navegador.

## Versão atual: v2 (linguagem da referência do fundador)

A v2 refaz o filme no estilo do vídeo de referência enviado pelo fundador:
- **Selo:** é o vetor oficial estático em todo o filme. Ele só ganha vida entre 10 s e 12 s, no "Pensando": a borda ondula e o Selo não gira (`src/v2/LiveSelo.tsx`).
- **Abertura:** o Selo entra pelo foco no centro, o nome sai de trás dele e o conjunto se dissolve suavemente na interface. Sem barras ou blocos Clay.
- **Fundo vivo:** grandes luzes Clay em deriva constante sobre o Dark, mais uma grade de pontos discreta.
- **Interface em tela cheia:** o compositor ocupa a largura do quadro, como na referência. Mostra só o texto, "+", "Syntropic Core · Médio", microfone e onda de voz. As letras nascem em Clay e esfriam para Ivory, a luz Clay entra por baixo e o menu abre para baixo com a linha ativa em degradê. Saudação e compositor entram pelo foco. A câmera mergulha no texto digitado, viaja até o seletor (o menu abre com desfoque), escolhe o Syntropic Pro, mergulha na barra inferior e chega ao botão de envio, que passa de contorno a preenchido. Há desfoque de movimento proporcional à velocidade da câmera.
- **Ponteiro e câmera na escrita:** a câmera acompanha a digitação letra a letra. Um ponteiro fino (Ivory com contorno Dark e sombra suave) clica no seletor, escolhe o Syntropic Pro e clica em enviar, com um anel discreto em cada clique.
- **Cortina:** uma cortina clara sobe da borda inferior. Depois vem "Pensando" com brilho percorrendo o texto e um código real escrito linha a linha, em tela cheia, com a câmera rolando. O código é uma página Next.js + Tailwind válida (`src/v2/siteCode.ts`), conferida com o TypeScript e o ESLint do site.
- **Tipografia cinética:** "Crie sites em horas → minutos → segundos", como na referência.
- **Assinatura:** o Selo oficial entra pelo foco, o nome sai de trás dele, a frase entra e o filme fecha em Dark.

Código em `src/v2/`. Trilha em `audio/score-v2.mjs`, com cues em `audio/cues-v2.json` (120 BPM, batida, sopros nos movimentos de câmera, impacto na cortina).
Nota de marca: o manual pede que o Selo não gire. Por pedido do fundador, ele só ondula (sem girar) entre 10 s e 12 s.

## Arquitetura

```
src/components/intelligence/        ← compartilhado entre o site e o filme
  themes/ tokens.ts · typography.ts · intelligence.css   (7 cores oficiais, Instrument Sans, tudo em em)
  brand/  selo.tsx (vetor oficial do Selo v4.1) · avatar.tsx
  animations/motion.ts               (curvas, progresso, entradas: funções puras)
  Sidebar/ Header/ Composer/ ModelSelector/ Home/ Message/ Processing/ Dashboard/
  screens/ IntelligenceApp (web) · ConversationScreen · BuildingScreen · BrandScreen
  content.ts                         (todos os textos em pt-BR)
film/
  src/SyntropicFilm.tsx              (composição: camadas por cena, quadro global do storyboard)
  src/scenes/  Atmosphere · Scene01Brand · InterfaceScenes (02–04) · Scene05Thinking · Scene06Building · Scene07Final
  src/lib/     camera.ts (câmera por quadros-chave) · Cursor.tsx · world.ts (geometria) · fonts.ts
  audio/       score.mjs (trilha sintetizada) · cues.json (pontos de sincronização)
  scripts/     render.mjs · stills.mjs
```

Os componentes aceitam **progresso numérico** (`reveal`, `menuProgress`, `spin`…): no site,
as transições são CSS; no filme, cada quadro recebe valores calculados, então a renderização é determinística.
O filme é um pacote separado para não acrescentar o Remotion ao build do site
(`film/` está fora do `tsconfig` e do ESLint da raiz).

## Storyboard implementado

| Cena | Quadros | O que acontece |
|---|---|---|
| 01 Nascimento da marca | 000–089 | Dark, luz Clay nas bordas, Selo surge (015), SYNTROPIC STUDIO (045), brilho cai (060), passagem sem corte (075) |
| 02 Apresentação | 090–179 | Sidebar (090), cabeçalho com SYNTROPIC INTELLIGENCE e "Disponível" (105), câmera desliza para "Boa noite." (120), título (135), compositor (150), pausa (165) |
| 03 Interação | 180–269 | Foco e cursor de texto (180), digitação do pedido (192–228), ponteiro ao seletor (225), menu com os 4 modelos (240), Syntropic Pro selecionado (258), menu fecha |
| 04 Envio | 270–359 | Ponteiro ao envio (270), clique com escala (287), mensagem enviada (300), a interface sai (310), Ivory assume (318–340), Selo ao centro (330) |
| 05 Pensando | 360–449 | "Pensando…" (360), "Organizando a arquitetura do projeto." (375), indicador (390), "Planejando a experiência digital." (405), estrutura do produto surge (420–449) |
| 06 Construção | 450–569 | "Construindo sua plataforma." (450), 3 cartões de etapa (465/480/495), painel Prumo (510), detalhes (525), completo (540), aproximação discreta (555) |
| 07 Assinatura | 570–659 | Subtração (570), Selo (585), SYNTROPIC STUDIO (600), frase (615), parado até o fim |

Áudio: `audio/cues.json` lista cada ponto (atmosfera, marca, interface, digitação, seletor, clique, transição,
processamento, construção a 120 BPM, em que 1 tempo = 15 quadros, e assinatura). A trilha é 100% original, gerada por código.

## Controle de qualidade (14/11/2026)

- MP4 decodificado inteiro com ffmpeg sem erros: H.264 High, yuv420p, 1080×1920, 30 fps, 660 quadros, AAC 48 kHz estéreo, 22,0 s, 5,6 MB.
- Áudio: −17,3 LUFS integrado, pico −1,0 dBFS.
- Revisão por folha de contato a cada 12 quadros e tira da transição 296–350.
- Conteúdo essencial dentro da área segura (72 px nas laterais, 220–1700 px na vertical), exceto o cabeçalho na
  cena 02, que aparece de propósito no topo durante a aproximação.
- Só as 7 cores oficiais e derivados (Clay 700 `#A5462B` para texto sobre Ivory, Olive 700 `#56673F` para estados).
- Selo: vetor oficial sem alteração; não gira, não recebe sombra nem desfoque; só entra com opacidade e escala uniforme.
