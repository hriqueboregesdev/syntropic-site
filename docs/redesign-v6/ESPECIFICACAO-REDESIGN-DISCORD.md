# CLAUDE.md — Master Redesign Specification: Syntropic Studio (`syntropicstudio.com.br`)
**Design Reference & UI Architecture:** Discord Web Experience (`https://discord.com/`)

---

## 1. Visão Geral e Diretriz para o Agente (Claude Code / Antigravity)
Você é um Staff Frontend Engineer e Principal UI/UX Designer encarregado de refatorar completamente o site da **Syntropic Studio** (`syntropicstudio.com.br`). O objetivo é manter a essência, proposta de valor e conversão da Syntropic Studio, mas **reconstruir 100% da interface, arquitetura de componentes, tipografia, paleta de cores, iluminação e animações baseando-se no Design System atual do Discord (2025/2026)**.

### Regras de Ouro da Execução:
1. **Zero Layouts Genéricos:** Proibido usar templates padrão de agências. O site deve parecer um produto digital vivo, imersivo, com estética *dark-first* de alto contraste, acentos em *Blurple* (ou cor primária adaptada da Syntropic), *glassmorphism* de precisão e containers em formato **Bento Grid** e **Alternating Feature Showcases** (idênticos à home do Discord).
2. **Preservação de Conteúdo:** Antes de deletar os componentes antigos do repositório, extraia todos os textos originais, links de CTA (WhatsApp, formulário, portfólio), imagens/assets e metadados de SEO do código-fonte atual da Syntropic Studio e mapeie-os para a nova estrutura abaixo.
3. **Performance & Animação:** Use animações baseadas em física (`framer-motion` ou GSAP) com *scroll-telling* suave, cards flutuantes em múltiplas camadas (efeito 2.5D que o Discord usa mostrando interfaces sobrepostas a cenários) e respeite `prefers-reduced-motion`.

---

## 2. Stack Tecnológica Recomendada
*(Nota para o Agente: Verifique o `package.json` atual do repositório. Se já for Next.js/React/Vite, mantenha a base e instale/atualize as dependências de UI abaixo).*

- **Framework:** Next.js (App Router) ou React + Vite (TypeScript estrito).
- **Estilização:** Tailwind CSS + variáveis CSS nativas para Design Tokens.
- **Animações:** `framer-motion` (transições de entrada, parallax de camadas de UI, hover elástico) + `lenis` (smooth scrolling opcional).
- **Ícones:** `lucide-react` + SVGs customizados com traços grossos e cantos arredondados (estilo ícones do Discord).
- **Componentes Interativos:** Radix UI Primitives (para modais, tooltips, menus dropdown com transição fluida).

---

## 3. Design System & Tokens (DNA Visual do Discord aplicado à Syntropic)

### 3.1. Paleta de Cores (Dark-First + High-Energy Accents)
Adicione estas variáveis ao seu `globals.css` e configure no `tailwind.config.ts`:

```css
:root {
  /* Backgrounds (Camadas de Profundidade Discord) */
  --bg-canvas: #0c0d14;           /* Fundo ultra-escuro principal (Deep Space) */
  --bg-surface-1: #161824;        /* Cards secundários e seções alternadas */
  --bg-surface-2: #1e2030;        /* Bento cards, modais e containers interativos */
  --bg-glass: rgba(30, 32, 48, 0.65); /* Navbar flutuante e overlays com backdrop-blur-xl */

  /* Brand & Accents (Inspirado no Discord Blurple + Syntropic Energy) */
  --brand-primary: #5865F2;       /* Discord Blurple (Ajustável para o tom primário da Syntropic) */
  --brand-primary-hover: #4752C4; /* Hover state sólido */
  --brand-glow: rgba(88, 101, 242, 0.45); /* Sombra luminosa e radial gradients */
  
  /* Acentos Secundários (Para Tags, Badges e Micro-interações) */
  --accent-mint: #23A55A;         /* Status "Online" / Sucesso / Crescimento Sintrópico */
  --accent-cyber-pink: #EB459E;   /* Destaques criativos / Design */
  --accent-amber: #F0B232;        /* Badges de destaque / Performance */

  /* Tipografia & Contraste */
  --text-primary: #FFFFFF;        /* Títulos e chamadas principais */
  --text-secondary: #B5BAC1;      /* Subtítulos e corpo de texto (Muted Silver) */
  --text-muted: #80848E;          /* Labels técnicos, rodapé e metadados */

  /* Bordas e Divisores */
  --border-subtle: rgba(255, 255, 255, 0.08);
  --border-highlight: rgba(88, 101, 242, 0.5);
}
```

### 3.2. Tipografia (Impacto Geométrico + Leitura Limpa)
O Discord utiliza a família *gg sans* combinada com uma fonte *Display* ultra-pesada e larga (*ABC Ginto Nord*) para os títulos das seções.
- **Font Display (Headings H1, H2):** Use `Syne` (800 ExtraBold), `Cabinet Grotesk` (900 Black) ou `Plus Jakarta Sans` (800) com `letter-spacing: -0.03em` e `line-height: 0.98`. Títulos principais devem causar impacto imediato, muitas vezes em caixa alta ou com palavras-chave destacadas por gradientes/badges.
- **Font Sans (Body & UI):** `Inter` ou `Plus Jakarta Sans` (400, 500, 600) com excelente legibilidade sobre fundo escuro.
- **Font Mono (Detalhes Técnicos / Sintropia / Código):** `JetBrains Mono` para tags de serviços, números de índice (`01`, `02`) e métricas.

### 3.3. Geometria, Bordas e Sombras (O "Toque Discord")
- **Border Radius Generoso:**
  - Containers de seção / Bento Cards grandes: `rounded-[32px]` ou `rounded-[40px]`.
  - Cards internos e janelas de demonstração de UI: `rounded-2xl` (`16px` a `24px`).
  - Botões principais e Navbar: `rounded-full` (formato pílula / pill-shaped).
- **Efeito de Borda Interna (Inner Specular Highlight):**
  - Todo card escuro (`--bg-surface-2`) deve ter `border: 1px solid rgba(255, 255, 255, 0.08)` e um leve `box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.12)` para simular iluminação superior de estúdio.
- **Backgrounds Atmosféricos:**
  - Use *Radial Gradients* suaves atrás dos cards principais (`bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/30 via-[#0c0d14] to-[#0c0d14]`) e uma textura de ruído (noise SVG sutil com `opacity-[0.03]`) sobre toda a página.

---

## 4. Arquitetura de Seções e Layout (Mapeamento Discord -> Syntropic Studio)

### 4.1. Floating Pill Navbar (Inspirada no Header do Discord)
- **Estrutura:** Fixa no topo (`fixed top-6 inset-x-0 mx-auto max-w-6xl z-50`), contida dentro de uma pílula translúcida (`bg-[#161824]/75 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3.5`).
- **Elementos:**
  - **Esquerda:** Logo da Syntropic Studio (com micro-animação no hover: leve rotação ou brilho).
  - **Centro:** Links de navegação com fundo pílula sutil no hover (`Serviços`, `Ecossistema`, `Cases`, `Processo`, `FAQ`).
  - **Direita:** Botão CTA de alto contraste em formato pílula (`Iniciar Projeto` ou `Falar com Especialista`) com fundo branco e texto escuro (ou fundo Blurple com brilho no hover).

### 4.2. Hero Section ("Immersive World Stage")
No Discord, a Hero Section combina uma tipografia colossal centralizada com uma composição visual rica de interfaces flutuantes em camadas 2.5D e elementos gráficos orbitando.
- **Topo:** Badge interativa em formato pílula com indicador pulsante verde (`#23A55A`): *"● Syntropic Studio — Design, Tecnologia & Sistemas Sintrópicos"*.
- **Headline Principal (H1):** Centralizada, colossal (`text-5xl md:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto`).
- **Subheadline:** Explicação clara e magnética do que a Syntropic faz (`text-lg md:text-xl text-[#B5BAC1] max-w-2xl mx-auto mt-6`).
- **Dupla de CTAs (Estilo Discord Download / Open in Browser):**
  - **CTA Primário (Pill Grande):** Fundo `--brand-primary` (`#5865F2`), ícone à esquerda, sombra luminosa no hover (`hover:shadow-[0_8px_30px_rgb(88,101,242,0.5)] hover:-translate-y-0.5 transition-all`).
  - **CTA Secundário (Pill Grande):** Fundo `#23272A` ou `white/10`, borda sutil, texto branco (`Ver Portfólio / Cases`).
- **Visual Showcase (Palco 2.5D abaixo dos botões):**
  - Um container panorâmico (`rounded-[36px] border border-white/10 bg-gradient-to-b from-[#1e2030] to-[#0c0d14] p-4 md:p-8 shadow-2xl relative overflow-hidden`).
  - Dentro dele, exiba os projetos/sistemas da Syntropic como "janelas vivas" sobrepostas (cards flutuantes com parallax leve ao mover o mouse, widgets de status, preview de interfaces criadas pelo estúdio).

### 4.3. Seções de Serviços em "Feature Showcases Alternados" (O Clássico Discord)
A página principal do Discord apresenta 4 grandes blocos alternados (Texto na esquerda + Mockup animado na direita, depois invertido), onde cada bloco está dentro de um enorme container arredondado (`rounded-[40px]`) com um gradiente atmosférico próprio.
- **Como implementar para a Syntropic Studio:**
  - Transforme cada pilar de serviço da Syntropic em um **Mega Card de Feature** (`max-w-7xl mx-auto my-12 rounded-[40px] p-8 md:p-16 border border-white/10 bg-[#161824] relative overflow-hidden`).
  - **Coluna de Texto (45%):** Tag de categoria em cor vibrante + Título forte (`text-3xl md:text-5xl font-bold`) + Descrição objetiva + Lista de entregáveis em formato de *chips* (como os cargos/roles do Discord, com bolinha colorida ao lado de cada item!).
  - **Coluna Visual (55%):** Uma janela interativa mostrando o serviço em ação (ex: um protótipo navegável, uma animação de código/arquitetura, ou um case real em vídeo/Lottie/componentes React vivos).

### 4.4. Bento Grid de Diferenciais ("Por que a Syntropic?")
- Crie uma seção em **Bento Grid Assimétrico** (3 colunas no desktop, `gap-6`) inspirada na página do *Discord Nitro*.
- **Card 1 (Span 2 colunas):** Foco em Velocidade, Arquitetura Escalável ou Metodologia Sintrópica (com gráfico interativo em CSS/Framer Motion).
- **Card 2 (Span 1 coluna):** Efeito de "Status Card" ou "Voice Channel Card" mostrando comunicação direta com o time da Syntropic (avatares com anel verde piscando quando fala — uma referência direta e genial ao UI do Discord para mostrar proximidade com o cliente).
- **Card 3 (Span 1 coluna):** Stack tecnológica (ícones flutuando em grid com glow individual ao passar o mouse).
- **Card 4 (Span 2 colunas):** Resultados e Métricas de Conversão/Impacto.

### 4.5. Portfólio / Cases Interativos ("Server Discovery Style")
- Inspire-se na aba **Descobrir (Server Discovery)** do Discord:
  - Filtros horizontais em formato pílula no topo (`Todos`, `Web Apps`, `Branding`, `Sistemas & IA`, `Landing Pages`).
  - Cards de projetos com imagem de capa panorâmica, logo/ícone do projeto sobreposto na borda inferior do banner (exatamente como os cards de servidores verificados do Discord!), selo de "Projeto Verificado", breve descrição e tags das tecnologias usadas em formato de *Discord Roles*.

### 4.6. Final CTA Section ("Ready to start your journey?")
- O famoso fechamento do Discord:
  - Um fundo com brilho estrelado ou gradiente radial intenso (`from-[#5865F2]/30 via-[#161824] to-[#0c0d14]`).
  - Título magnético convidando o cliente a construir o próximo grande projeto com a Syntropic Studio.
  - Botão de CTA extra-grande (`px-10 py-5 text-lg font-bold rounded-full`) com efeito de *magnetic hover*.

### 4.7. Footer Estruturado (Discord Multi-Column Footer)
- Fundo `#08090E`, divisor superior com gradiente sutil.
- Coluna esquerda com marca Syntropic Studio, seletor de idioma (se aplicável) e botões de redes sociais.
- Colunas de navegação organizadas (`Serviços`, `Estúdio`, `Recursos`, `Legal`).
- Na base do rodapé, uma tipografia gigante semi-transparente (`SYNTROPIC`) cortada na base da tela, tendência forte nas páginas recentes do Discord.

---

## 5. Micro-interações Obrigatórias (Detalhes que criam Excelência)
Para que o site tenha o verdadeiro nível de polimento do Discord, implemente estes 4 componentes visuais:

1. **Discord Role Badges para Tags:** Em vez de badges comuns, use o estilo de *Roles* do Discord: `bg-[#2B2D31] border border-white/10 rounded-md px-2.5 py-1 text-xs font-medium flex items-center gap-2`, contendo um círculo colorido (`w-2.5 h-2.5 rounded-full`) na esquerda representando a área (ex: Azul = Engenharia, Rosa = UI/UX, Verde = Estratégia).
2. **Voice Activity / Live Collaboration Widget:** Em uma das seções de "Como Trabalhamos", crie um widget visual que simula um canal de colaboração ao vivo da Syntropic com o cliente, com ondas sonoras animadas ou cursores múltiplos na tela.
3. **Interactive Card Spotlight:** Adicione um efeito de *mouse-tracking radial gradient* nas bordas dos Bento Cards (`onMouseMove` atualizando `--mouse-x` e `--mouse-y`) para que a borda acenda sutilmente em `--brand-primary` onde o cursor passar.
4. **Spring Physics:** Todas as animações de hover e entrada em viewport (`whileInView`) devem usar `type: "spring", stiffness: 260, damping: 20`.

---

## 6. Plano de Execução Passo a Passo (Para o Claude Code / Antigravity)

Quando este arquivo for lido pelo agente no terminal/IDE, execute exatamente nesta ordem:

- [ ] **Passo 1 (Auditoria e Extração):** Leia todos os arquivos dentro de `src/` (ou `app/`, `pages/`, `components/`) do repositório atual da Syntropic Studio. Crie um inventário temporário com todos os textos reais, títulos, serviços, links de contato, imagens e clientes atuais para que **nenhuma informação real de negócio seja perdida**.
- [ ] **Passo 2 (Setup de Tokens e Tipografia):** Atualize o `tailwind.config` e o CSS global com as cores, fontes, sombras e animações especificadas na Seção 3 deste documento.
- [ ] **Passo 3 (Componentização Base):** Crie os componentes de fundação em `src/components/ui/`:
  - `FloatingNavbar.tsx`
  - `DiscordButton.tsx` (variantes: `blurple`, `dark`, `white`, `glass`)
  - `RoleBadge.tsx` (tags estilo cargos do Discord)
  - `BentoCard.tsx` (com spotlight de mouse e borda especular)
  - `FeatureShowcase.tsx` (containers alternados de `rounded-[40px]`)
- [ ] **Passo 4 (Montagem das Seções):** Construa as seções da página principal (`Hero`, `Features/Serviços`, `Bento Diferenciais`, `Cases/Discovery`, `Processo/Colaboração`, `CTA Final`, `Footer`) populando-as com o copy real da Syntropic Studio extraído no Passo 1.
- [ ] **Passo 5 (Responsividade e QA):** Garanta que em telas mobile (`< 768px`) os containers de `rounded-[40px]` ajustem para `rounded-[28px]`, o menu flutuante tenha um *drawer* suave e nenhuma camada 2.5D cause overflow horizontal (`overflow-x-hidden`).
- [ ] **Passo 6 (Validação de Build):** Rode `npm run build` (ou equivalente) e corrija imediatamente quaisquer erros de TypeScript ou linter antes de finalizar a tarefa.