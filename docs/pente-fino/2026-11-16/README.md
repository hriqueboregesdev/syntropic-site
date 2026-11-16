# Pente fino de 16/11/2026: todos os modelos e o site

Rodado com `node scripts/pente-fino.mjs` na **produção** (syntropicstudio.com.br), pelo Claude 03.
- Modelos: rodada completa, 7 aparelhos (320 a 1920px).
- Páginas do site: rodada `--rapido`, 3 aparelhos (iPhone 13, Pixel 7, desktop 1366).

Processo e regras em [../../PENTE-FINO.md](../../PENTE-FINO.md). Cada página tem o seu `.md` com o detalhe e o `.json` com os dados brutos; as capturas ficam fora do Git.

**Leitura:** bloqueio = corrigir antes de mandar a cliente. Aviso = olhar e decidir (deixar como está é válido, mas com o motivo escrito).
**Regra deste relatório:** só correções. Texto, layout e dados fictícios dos modelos (distâncias, telefones, endereços) não mudam sem pedido do Henrique.

## Resumo

| Página | Bloqueios | Avisos | Situação |
|---|---|---|---|
| [Terral Agropecuária](modelos-demo_terral-agro.md) | 0 | 1 | ✅ Pronto para cliente (PR #23) |
| [Vértice Odontologia](modelos-demo_vertice-odonto.md) | 4 | 9 | ✗ Domínio errado + sem foto no link |
| [Arantes Leme Advocacia](modelos-demo_arantes-leme.md) | 4 | 2 | ✗ Domínio errado + sem foto no link |
| [Ateliê Vira Folha](modelos-demo_vira-folha.md) | 3 | 7 | ✗ Sem foto no link (os 2 itens de vídeo são intencionais, ver abaixo) |
| [Caixa Quente Smash](modelos-demo_caixa-quente.md) | 1 | 3 | ✗ Sem foto no link |
| [Acervo Leon Vasari](modelos-demo_acervo-vhs.md) | 1 | 5 | ✗ Sem foto no link |
| [Casa Vell](modelos-demo_casa-vell.md) | 1 | 4 | ✗ Sem foto no link |
| [Início](home.md) | 1 | 4 | ✗ Página pula ao carregar no desktop (CLS 0,328) |
| [Briefing](briefing.md) | 1 | 4 | ✗ Sem foto no link (é o link que vai ao cliente) |
| [Modelos](modelos.md), [Serviços](servicos.md), [Sobre](sobre.md), [Contato](contato.md), [Como trabalhamos](como-trabalhamos.md), [Negócios locais](negocios-locais.md), [Diagnóstico](diagnostico.md) | 0 | 4 cada | ✓ Só avisos comuns ao site |

Tudo o que não aparece como problema foi conferido e passou: nenhum erro de JavaScript, nenhum arquivo com erro 404, nenhuma página mais larga que a tela, nenhum conteúdo travado invisível depois de rolar e nenhum cabeçalho cobrindo título ao navegar. Os vídeos do Terral tocam em todas as situações, e o servidor responde Range com 206 em todos os modelos.

## O que falta fazer, por prioridade

### 1. Bloqueios (antes de mandar qualquer um desses links a cliente)
- [ ] **Vértice e Arantes Leme:** `canonical`, `og:url` e o JSON-LD apontam para `vertice-odontologia.pages.dev`. O certo é `https://syntropicstudio.com.br/modelos-demo/<modelo>/`. É o mesmo erro que o Terral tinha (PF05).
- [ ] **Sem `og:image` (link chega sem foto no WhatsApp):** Vértice, Arantes Leme, Vira Folha, Caixa Quente, Acervo, Casa Vell e `/briefing`. Gerar um JPG de 1200×630 a partir da abertura de cada modelo, com URL absoluta, mais `twitter:card`.
- [ ] **Início, desktop:** CLS 0,328 (acima de 0,25 o Google classifica como "ruim"). O título da abertura (`h1.s-hero-scroll`, em `src/components/sites/syntropic/hero-heading.tsx` e `src/app/globals.css`) muda de 331 para 414px de altura cerca de 0,5 s depois de carregar e empurra a página. Provável troca de fonte ou montagem do texto animado: reservar a altura final ou usar `size-adjust` e `font-display` na fonte do título. Foi confirmado em 3 medições seguidas. No celular não acontece.

### 2. Avisos para resolver junto (sem mudar visual)
- [ ] **Sem `og:title` e `og:description`:** Vira Folha, Caixa Quente, Acervo, Casa Vell.
- [ ] **Sem `apple-touch-icon`:** todos os modelos menos o Terral.
- [ ] **Sem `theme-color`:** Acervo, Casa Vell e as páginas do site.
- [ ] **Telefone sem +55:** Arantes Leme (`tel:3535000000`).
- [ ] **Vértice, iPhone SE (320px):** o cabeçalho passa 44px da tela, escondido pelo `overflow`. Não chega a fazer a página "dançar", mas o botão Menu fica encostado ou cortado na borda. Ver a captura e ajustar como no Terral.
- [ ] **Vértice, celular:** os botões "Agendar avaliação" e "Atendimento de urgência" ficam abaixo da primeira tela no iPhone SE e no iPhone 13. Avaliar se a abertura deve caber (no Terral cabia depois do ajuste).

### 3. Olhar e decidir
- [ ] **Links vazios (`href="#"`)** que não levam a lugar nenhum: Casa Vell (17, incluindo o menu Passarela / A Casa / Lookbook) e Acervo (Filmes, Biografia, Contato). Em modelo, vale levar para a seção certa ou para o WhatsApp de demonstração, para o cliente não clicar e "nada acontecer".
- [ ] **Alvos de toque pequenos no celular** (o padrão do projeto é ≥ 44px em botões):
  - Vértice: horários da agenda com 30px de altura.
  - Vira Folha: números da coleção 01–05, com 22–31px de largura, e o selo "Modelo por Syntropic Studio", com 12px de altura.
  - Caixa Quente: menu com 24px de altura com o celular deitado.
  - Acervo: menu com 19px no tablet.
  - Site: logo "SYNTROPIC" com 24px de altura.
  - Terral: logo com 30px no iPhone SE.
- [ ] **Site, menu do desktop:** `aria-controls` aponta para `nav-panel-*`, que só existe com o painel aberto. Leitores de tela podem anunciar um controle sem alvo. Renderizar o painel escondido, ou trocar por `aria-expanded` sozinho.
- [ ] **Vira Folha:** os vídeos em loop das coleções não tentam tocar de novo depois do 1º toque no Modo de Pouca Energia. O filme de abertura **não** toca com Reduzir movimento nem com autoplay bloqueado, mas isso é **intencional**: ele é pulado e o botão "Rever filme" deixa assistir. Por isso esses dois "bloqueios" do relatório do Vira Folha não contam.

### 4. Não verificado nesta rodada (precisa de alguém com o aparelho)
- [ ] iPhone real (Safari) e Android real em todos os modelos. Até agora, só emulação no Chromium.
- [ ] Lista manual de `PENTE-FINO.md` §3 nos modelos que não são o Terral: menu, toques sobrepostos, texto, WhatsApp e prévia do link.
- [ ] Lighthouse no celular.
- [ ] Repositório `syntropic-templates`: está vazio (só o commit inicial), mas o `LEIA-ME-PRIMEIRO` diz que Terral, Vértice e Arantes Leme vêm dele. Hoje a fonte real dos modelos é `public/modelos-demo/` neste repositório. Decidir qual é a fonte e atualizar o documento.

## Falsos positivos encontrados e já tratados no script
- Abas inativas (antes e depois da Vértice): escondidas de propósito.
- Texto da abertura que some ao rolar (Terral, Arantes): confirmado visível no topo.
- Rotas `#/...` do Vira Folha: não são âncoras.
- Link "Pular para o conteúdo" e caixas de seleção personalizadas (1×1px).
