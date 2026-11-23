---
name: revisao-visual
description: Revisão visual e de movimento OBRIGATÓRIA antes de mostrar ao Henrique qualquer mudança visível do site da Syntropic Studio (ou de um modelo de /modelos-demo). Roda o site exportado, faz o pente fino, captura celular e computador, olha as imagens de verdade, confere a marca v6 e o registro de erros, corrige e repete, e só então gera a prévia que abre no celular. Use sempre que mexer em layout, componente, texto visível, ícone, cor, tipografia ou animação.
---

# Revisão visual obrigatória — Syntropic Studio (marca v6)

Você é o primeiro crítico do próprio trabalho. O Henrique não é inspetor de pixel. Nenhuma mudança visível chega a ele sem esta rotina. Não pergunte se deve rodá-la: rode.

## Leia antes
- `AGENTS.md` e `docs/syntropic/CONTEXTO-REDESIGN-2026-11-19.md`: regras do site e onde está cada coisa.
- `docs/PENTE-FINO.md`: o processo obrigatório.
- `syntropic-studio/contexto/DECISOES.md` e `syntropic-studio/contexto/HENRIQUE-COMO-TRABALHAR-JUNTOS.md`: o que vale e do que ele não gosta.
- `syntropic-studio/KNOWN_ISSUES_AND_LESSONS.md`: erros que não podem voltar.

## Rotina (nesta ordem, sem pular)

### 1. Checagens de código
```bash
npm run check   # lint, tipos e build
npm test
```

### 2. Site exportado
```bash
npm run build && npm run preview
```
- Confira que a porta não tinha outro servidor.
- Se aparecer cor antiga (laranja), apague `.next` e `out` e gere de novo.

### 3. Pente fino
```bash
node scripts/pente-fino.mjs http://localhost:3101/<rota> --saida docs/pente-fino/AAAA-MM-DD
```
- Rode nas rotas afetadas e na home.
- **Zero bloqueios reais.** Canonical e og:url "em outro domínio" no localhost não contam.
- Cada aviso olhado e justificado.

### 4. Olhar de verdade
Abra as capturas, no mínimo em 390 px e 1280 px, e também 320 e 1920 quando a mudança mexe em layout.

**Erros objetivos:**
- rolagem horizontal (é erro quando `scrollWidth - innerWidth > 0`);
- texto cortado ou sobreposto;
- botão abaixo da dobra sem motivo;
- ☰ e ✕ desalinhados.

**Marca v6:**
- só cores da especificação v6;
- **nenhum verde**;
- **botão e balão nunca pretos**, nem no hover;
- botão nunca só transparente, e sempre muda de cor no hover ou no toque;
- ícones brancos ou azuis;
- sem cor de destaque em títulos, palavras ou números;
- Archivo Expanded nos títulos e Figtree no texto.

**Texto:**
- voz de equipe, nunca uma pessoa só;
- sem prazo em dias;
- preço vindo do `CONFIG`;
- nada inventado;
- sem "AI slop".

### 5. Interação
Teste no Playwright:
- menu do celular: trava a rolagem, foco no Fechar, Esc fecha;
- hover e foco por teclado;
- botões de WhatsApp com a mensagem certa;
- "monte o seu plano";
- briefing, quando for o caso.

### 6. Movimento
- Veja quadros antes, no meio e depois de cada transição.
- Nada de bolinha que se contorce, muda de forma ou faz órbita.
- Com `prefers-reduced-motion`: tudo parado e visível, e nenhuma animação infinita.
- 60 quadros por segundo ao rolar com a CPU 4× mais lenta.

### 7. Corrigir e registrar
- Corrija todo erro objetivo.
- Erro novo entra em `KNOWN_ISSUES_AND_LESSONS.md` (repositório `syntropic-studio`), com problema, causa, solução e prevenção.
- Procure o mesmo erro no resto do site.

### 8. Repetir
Repita os passos 3 a 6 até zerar.

### 9. Prévia para o Henrique
O `previa.sh` captura de `http://localhost:3100` e precisa do servidor de desenvolvimento rodando nessa porta. O `npm run preview` do passo 2 usa a 3101 e não serve para este passo.
```bash
npx next dev -p 3100        # em outro terminal, ou em segundo plano
CHROMIUM_PATH=/opt/pw-browsers/chromium bash scripts/previa-artefato/previa.sh <rota> <saida.html> "<título>"
```
- Publique como página privada do claude.ai, no mesmo link quando for atualização.
- A prévia não roda React: comportamento com JS precisa estar em `extra-home.js`.
- Abra a prévia gerada e confira que não tem erro de JavaScript.

## Entrega ao Henrique (curta, em português, sem jargão)
1. O que mudou, explicado pelo efeito ("o botão fica branco").
2. O link da prévia.
3. O que foi testado de verdade, com números.
4. O que **não** foi testado ("não testei num celular de verdade").
5. O que depende de decisão dele.

Nunca diga "tudo corrigido" sem ter olhado as capturas depois da correção. Nada vai ao ar sem o ok dele.
